import { Hono } from 'hono'
import { getCurrentUser } from '../middleware/auth'
import { db, getLesson, getUser, updateUserXp, updateLessonScript, updateLessonAudioUrls, upsertUserProgress, getUserProgress, Lesson as DBLesson } from '../services/d1'
import { generateConversationScript, gradeSummary } from '../services/claude'
import { applyEnergyDelta } from '../services/currency'
import { generateAudioClip } from '../services/elevenlabs'
import { uploadAudioLine, getAudioBucket } from '../services/r2'
import type { MCQuestion, ConversationScript } from '../../../shared/types'

interface GenerationProgress {
  status: 'generating_script' | 'generating_audio' | 'ready' | 'complete'
  current?: number
  total?: number
  message?: string
}

interface LessonResponse {
  id: string
  topicName: string
  worldLevel: 'A' | 'B' | 'C'
  orderIndex: number
  audioUrls: string[] | null
  conversationScript: ConversationScript | null
  questions: MCQuestion[]
  referenceSummary: string | null
  generationProgress: GenerationProgress
}

const lessons = new Hono()

lessons.get('/:id', async (c) => {
  getCurrentUser(c)
  const lessonId = c.req.param('id')
  const database = db(c)

  const lesson = await getLesson(database, lessonId)

  if (!lesson) {
    return c.json({ error: 'NOT_FOUND', message: 'Lesson not found' }, 404)
  }

  const response = await buildLessonResponse(lesson, database, c)
  return c.json(response)
})

async function buildLessonResponse(lesson: DBLesson, database: any, c: any): Promise<LessonResponse> {
  const parsedQuestions: MCQuestion[] = lesson.questions ? JSON.parse(lesson.questions) : []
  const parsedScript: ConversationScript | null = lesson.conversation_script
    ? JSON.parse(lesson.conversation_script)
    : null
  const parsedAudioUrls: string[] | null = lesson.audio_urls
    ? JSON.parse(lesson.audio_urls)
    : null

  const generationProgress: GenerationProgress = { status: 'ready' }

  if (!lesson.conversation_script) {
    generationProgress.status = 'generating_script'
    generationProgress.message = 'Generating conversation script...'

    try {
      const script = await generateConversationScript(lesson.scenario_prompt)
      await updateLessonScript(database, lesson.id, JSON.stringify(script))

      return {
        id: lesson.id,
        topicName: lesson.topic_name,
        worldLevel: lesson.world_level,
        orderIndex: lesson.order_index,
        audioUrls: null,
        conversationScript: script,
        questions: parsedQuestions,
        referenceSummary: lesson.reference_summary,
        generationProgress: { status: 'generating_audio', current: 0, total: script.lines.length, message: 'Generating audio...' }
      }
    } catch (error) {
      console.error('Failed to generate conversation script:', error)
      return {
        id: lesson.id,
        topicName: lesson.topic_name,
        worldLevel: lesson.world_level,
        orderIndex: lesson.order_index,
        audioUrls: null,
        conversationScript: null,
        questions: parsedQuestions,
        referenceSummary: lesson.reference_summary,
        generationProgress: { status: 'ready', message: 'Failed to generate script' }
      }
    }
  }

  if (!lesson.audio_urls) {
    generationProgress.status = 'generating_audio'
    generationProgress.current = 0
    generationProgress.total = parsedScript!.lines.length
    generationProgress.message = `Generating audio... 0/${parsedScript!.lines.length}`

    try {
      const lines = parsedScript!.lines
      const audioUrls: string[] = []
      const bucket = getAudioBucket(c)

      for (let i = 0; i < lines.length; i++) {
        const line = lines[i]
        generationProgress.current = i + 1
        generationProgress.message = `Generating audio... ${i + 1}/${lines.length}`

        const clip = await generateAudioClip(line.text, line.speaker)
        const url = await uploadAudioLine(bucket, lesson.id, i, clip.audioData)
        audioUrls.push(url)
      }

      await updateLessonAudioUrls(database, lesson.id, JSON.stringify(audioUrls))

      return {
        id: lesson.id,
        topicName: lesson.topic_name,
        worldLevel: lesson.world_level,
        orderIndex: lesson.order_index,
        audioUrls,
        conversationScript: parsedScript,
        questions: parsedQuestions,
        referenceSummary: lesson.reference_summary,
        generationProgress: { status: 'complete' }
      }
    } catch (error) {
      console.error('Failed to generate audio:', error)
      return {
        id: lesson.id,
        topicName: lesson.topic_name,
        worldLevel: lesson.world_level,
        orderIndex: lesson.order_index,
        audioUrls: null,
        conversationScript: parsedScript,
        questions: parsedQuestions,
        referenceSummary: lesson.reference_summary,
        generationProgress: { status: 'ready', message: 'Failed to generate audio' }
      }
    }
  }

  return {
    id: lesson.id,
    topicName: lesson.topic_name,
    worldLevel: lesson.world_level,
    orderIndex: lesson.order_index,
    audioUrls: parsedAudioUrls,
    conversationScript: parsedScript,
    questions: parsedQuestions,
    referenceSummary: lesson.reference_summary,
    generationProgress: { status: 'complete' }
  }
}

lessons.post('/:id/mc-answer', async (c) => {
  getCurrentUser(c)
  const lessonId = c.req.param('id')
  const database = db(c)
  const body = await c.req.json()
  const { questionIndex, selectedAnswer } = body

  const lesson = await getLesson(database, lessonId)
  if (!lesson) {
    return c.json({ error: 'NOT_FOUND', message: 'Lesson not found' }, 404)
  }

  const questions: MCQuestion[] = lesson.questions ? JSON.parse(lesson.questions) : []
  const question = questions[questionIndex]

  if (!question) {
    return c.json({ error: 'INVALID_QUESTION', message: 'Question not found' }, 404)
  }

  const isCorrect = selectedAnswer === question.correctIndex

  if (!isCorrect) {
    const newBalance = await applyEnergyDelta(database, (c as any).user.id, -1, 'wrong_answer')
    return c.json({ isCorrect: false, energyDeducted: 1, newEnergyBalance: newBalance })
  }

  return c.json({ isCorrect: true, energyDeducted: 0, newEnergyBalance: null })
})

lessons.post('/:id/submit', async (c) => {
  getCurrentUser(c)
  const lessonId = c.req.param('id')
  const database = db(c)
  const body = await c.req.json()
  const { answers, summaryText } = body

  const lesson = await getLesson(database, lessonId)
  if (!lesson) {
    return c.json({ error: 'NOT_FOUND', message: 'Lesson not found' }, 404)
  }

  const existingProgress = await getUserProgress(database, (c as any).user.id, lessonId)
  const isReplay = existingProgress?.is_completed === 1
  const energyCost = isReplay ? 3 : 10

  const user = await getUser(database, (c as any).user.id)
  const currentEnergy = (user as any).energy_balance ?? 100

  if (currentEnergy < energyCost) {
    return c.json({ error: 'INSUFFICIENT_ENERGY', message: `Need ${energyCost} energy to start this lesson`, energyCost }, 402)
  }

  await applyEnergyDelta(database, (c as any).user.id, -energyCost, isReplay ? 'lesson_review' : 'lesson_new')

  const questions: MCQuestion[] = lesson.questions ? JSON.parse(lesson.questions) : []

  const XP_BY_TYPE: Record<string, number> = {
    checkpoint: 5,
    factual: 10,
    inference: 15,
    synthesis: 0,
  }

  let mcScore = 0
  for (let i = 0; i < Math.min(answers.length, questions.length); i++) {
    const q = questions[i]
    const correctAnswer = q.correctIndex
    if (correctAnswer !== undefined && answers[i] === correctAnswer) {
      mcScore += XP_BY_TYPE[q.type ?? 'factual'] ?? 10
    }
  }
  mcScore = Math.min(mcScore, 60)

  const truncatedSummary = summaryText ? summaryText.slice(0, 500) : ''

  let summaryScore = 0
  let aiFeedback = ''
  if (truncatedSummary && lesson.conversation_script && lesson.reference_summary) {
    try {
      const conversationScript: ConversationScript = JSON.parse(lesson.conversation_script)
      const gradeResult = await gradeSummary(conversationScript, lesson.reference_summary, truncatedSummary)
      summaryScore = gradeResult.score
      aiFeedback = gradeResult.feedback
    } catch (error) {
      console.error('Failed to grade summary:', error)
      aiFeedback = 'Failed to generate feedback.'
    }
  }

  const totalXp = mcScore + summaryScore
  const xpEarned = isReplay ? 0 : totalXp

  let worldUnlocked: 'B' | 'C' | undefined

  if (user && !isReplay) {
    const newXpTotal = user.xp_total + xpEarned
    let newWorldLevel: 'A' | 'B' | 'C' | undefined

    if (newXpTotal >= 1500 && user.world_level === 'B') {
      newWorldLevel = 'C'
      worldUnlocked = 'C'
    } else if (newXpTotal >= 500 && user.world_level === 'A') {
      newWorldLevel = 'B'
      worldUnlocked = 'B'
    }

    await updateUserXp(database, user.id, newXpTotal, newWorldLevel)
  }

  const now = Math.floor(Date.now() / 1000)
  await upsertUserProgress(database, {
    user_id: (c as any).user.id,
    lesson_id: lessonId,
    is_completed: 1,
    mc_score: mcScore,
    summary_score: summaryScore,
    xp_earned: xpEarned,
    summary_text: truncatedSummary,
    ai_feedback: aiFeedback,
    completed_at: now
  })

  const newEnergyBalance = (user as any).energy_balance - energyCost
  return c.json({
    mcScore,
    summaryScore,
    totalXp,
    xpEarned,
    aiFeedback,
    isCompleted: true,
    isReplay,
    energyCost,
    newEnergyBalance,
    ...(worldUnlocked ? { worldUnlocked } : {})
  })
})

export default lessons
