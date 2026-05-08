import { Hono } from 'hono'
import { getCurrentUser } from '../middleware/auth'
import { db, getUser, getActiveAssessmentSession, updateAssessmentSessionCheckpoint, completeAssessmentSession, getVocabularyQuestionAtDifficulty, shuffleArray } from '../services/d1'

interface AnswerRecord {
  questionId: string
  answerIndex: number
  correct: boolean
  difficulty: number
}

interface QuestionPayload {
  id: string
  chineseWord: string
  options: string[]
  difficulty: number
}

const assessment = new Hono()

const inMemoryResponses = new Map<string, Record<string, unknown>>()

function buildQuestionPayload(q: { id: string; chinese_word: string; english_meaning: string; wrong_answer_1: string; wrong_answer_2: string; wrong_answer_3: string }, difficulty: number): QuestionPayload {
  const options = shuffleArray([q.english_meaning, q.wrong_answer_1, q.wrong_answer_2, q.wrong_answer_3])
  return {
    id: q.id,
    chineseWord: q.chinese_word,
    options,
    difficulty
  }
}

assessment.get('/session', async (c) => {
  const user = getCurrentUser(c)
  const database = db(c)

  const existingSession = await getActiveAssessmentSession(database, user.id)
  if (!existingSession) {
    return c.json({
      sessionId: null,
      currentDifficulty: 2,
      totalQuestions: 20,
      currentQuestionIndex: 0,
      answers: [],
      isComplete: false
    })
  }

  const answers: AnswerRecord[] = JSON.parse(existingSession.answers || '[]')
  const questionIndices: string[] = JSON.parse(existingSession.question_indices || '[]')

  if (answers.length >= 20) {
    return c.json({
      sessionId: existingSession.id,
      currentDifficulty: existingSession.current_difficulty,
      totalQuestions: 20,
      currentQuestionIndex: 20,
      answers,
      isComplete: true
    })
  }

  return c.json({
    sessionId: existingSession.id,
    currentDifficulty: existingSession.current_difficulty,
    totalQuestions: 20,
    currentQuestionIndex: answers.length,
    answers,
    isComplete: false
  })
})

assessment.post('/start', async (c) => {
  const user = getCurrentUser(c)
  const database = db(c)

  const recentCompletion = await getUser(database, user.id)
  if (recentCompletion?.assessment_taken_at) {
    const thirtyDaysAgo = Math.floor(Date.now() / 1000) - (30 * 24 * 60 * 60)
    if (recentCompletion.assessment_taken_at > thirtyDaysAgo) {
      const retryAfter = (recentCompletion.assessment_taken_at + (30 * 24 * 60 * 60)) - Math.floor(Date.now() / 1000)
      return c.json({
        code: 'RETRY_BLOCKED',
        message: 'Assessment already completed within 30 days',
        retryAfter
      }, 403)
    }
  }

  const existingSession = await getActiveAssessmentSession(database, user.id)
  if (existingSession) {
    const questionIndices: string[] = JSON.parse(existingSession.question_indices || '[]')
    const answers: AnswerRecord[] = JSON.parse(existingSession.answers || '[]')

    if (answers.length >= 20) {
      return c.json({
        code: 'SESSION_COMPLETE',
        message: 'Assessment session already completed'
      })
    }

    const excludeIds = questionIndices
    const nextQ = await getVocabularyQuestionAtDifficulty(database, existingSession.current_difficulty, excludeIds)
    if (!nextQ) {
      return c.json({ code: 'NO_QUESTION', message: 'Could not fetch next question' }, 400)
    }

    return c.json({
      sessionId: existingSession.id,
      currentDifficulty: existingSession.current_difficulty,
      totalQuestions: 20,
      firstQuestion: buildQuestionPayload(nextQ, existingSession.current_difficulty)
    })
  }

  const sessionId = crypto.randomUUID()
  const now = Math.floor(Date.now() / 1000)
  const initialDifficulty = 2

  await database
    .prepare(`
      INSERT INTO assessment_sessions (id, user_id, current_difficulty, question_indices, answers, completed, created_at)
      VALUES (?, ?, ?, '[]', '[]', 0, ?)
    `)
    .bind(sessionId, user.id, initialDifficulty, now)
    .run()

  const firstQ = await getVocabularyQuestionAtDifficulty(database, initialDifficulty, [])
  if (!firstQ) {
    return c.json({ code: 'NO_QUESTION', message: 'Could not fetch first question' }, 400)
  }

  return c.json({
    sessionId,
    currentDifficulty: initialDifficulty,
    totalQuestions: 20,
    firstQuestion: buildQuestionPayload(firstQ, initialDifficulty)
  })
})

assessment.post('/answer', async (c) => {
  const user = getCurrentUser(c)
  const database = db(c)

  const body = await c.req.json<{ questionId: string; answerIndex: number; idempotencyKey: string }>()
  const { questionId, answerIndex, idempotencyKey } = body

  if (!idempotencyKey || !questionId) {
    return c.json({ code: 'INVALID_REQUEST', message: 'Missing required fields' }, 400)
  }

  const cachedResponse = inMemoryResponses.get(`${user.id}:${idempotencyKey}`)
  if (cachedResponse) {
    return c.json(cachedResponse)
  }

  const session = await getActiveAssessmentSession(database, user.id)
  if (!session) {
    return c.json({ code: 'NO_SESSION', message: 'No active assessment session' }, 400)
  }

  const answers: AnswerRecord[] = JSON.parse(session.answers || '[]')
  const questionIndices: string[] = JSON.parse(session.question_indices || '[]')

  if (answers.length >= 20) {
    return c.json({ code: 'ALREADY_COMPLETE', message: 'Assessment already complete' }, 400)
  }

  const expectedQuestionIndex = answers.length
  const parsedIdempotencyKey = `${session.id}:${expectedQuestionIndex}`
  if (idempotencyKey !== parsedIdempotencyKey) {
    return c.json({ code: 'IDEMPOTENCY_MISMATCH', message: 'Idempotency key does not match expected question index' }, 400)
  }

  const currentQuestion = await getVocabularyQuestionAtDifficulty(database, session.current_difficulty, questionIndices)
  if (!currentQuestion) {
    return c.json({ code: 'QUESTION_NOT_FOUND', message: 'Could not find question' }, 400)
  }

  if (currentQuestion.id !== questionId) {
    return c.json({ code: 'QUESTION_MISMATCH', message: 'Question ID does not match current question' }, 400)
  }

  const options = shuffleArray([currentQuestion.english_meaning, currentQuestion.wrong_answer_1, currentQuestion.wrong_answer_2, currentQuestion.wrong_answer_3])
  const actualCorrectIndex = options.indexOf(currentQuestion.english_meaning)
  const isCorrect = answerIndex === actualCorrectIndex

  const newAnswer: AnswerRecord = {
    questionId,
    answerIndex,
    correct: isCorrect,
    difficulty: session.current_difficulty
  }
  answers.push(newAnswer)
  questionIndices.push(questionId)

  const newDifficulty = isCorrect
    ? Math.min(session.current_difficulty + 1, 6)
    : Math.max(session.current_difficulty - 1, 1)

  const response: Record<string, unknown> = {
    correct: isCorrect,
    correctAnswer: actualCorrectIndex,
    isComplete: false,
    currentDifficulty: newDifficulty
  }

  if (answers.length >= 20) {
    await completeAssessmentSession(database, session.id, JSON.stringify(answers), JSON.stringify(questionIndices))
    response.isComplete = true
    response.totalAnswered = 20
    inMemoryResponses.set(`${user.id}:${idempotencyKey}`, response)
    return c.json(response)
  }

  if (answers.length % 5 === 0) {
    await updateAssessmentSessionCheckpoint(database, session.id, newDifficulty, JSON.stringify(answers), JSON.stringify(questionIndices))
  } else {
    await database
      .prepare(`UPDATE assessment_sessions SET current_difficulty = ?, answers = ?, question_indices = ? WHERE id = ?`)
      .bind(newDifficulty, JSON.stringify(answers), JSON.stringify(questionIndices), session.id)
      .run()
  }

  const excludeIds = questionIndices
  const nextQ = await getVocabularyQuestionAtDifficulty(database, newDifficulty, excludeIds)
  if (!nextQ) {
    return c.json({ code: 'NO_QUESTION', message: 'Could not fetch next question' }, 400)
  }

  response.nextQuestion = buildQuestionPayload(nextQ, newDifficulty)
  response.currentDifficulty = newDifficulty

  inMemoryResponses.set(`${user.id}:${idempotencyKey}`, response)
  return c.json(response)
})

assessment.post('/submit', async (c) => {
  const user = getCurrentUser(c)
  const database = db(c)

  const session = await getActiveAssessmentSession(database, user.id)
  if (!session) {
    const userRecord = await getUser(database, user.id)
    if (userRecord?.assessment_taken_at) {
      return c.json({ code: 'ALREADY_SUBMITTED', message: 'Assessment already submitted' }, 400)
    }
    return c.json({ code: 'NO_SESSION', message: 'No active assessment session' }, 400)
  }

  const answers: AnswerRecord[] = JSON.parse(session.answers || '[]')
  const questionIndices: string[] = JSON.parse(session.question_indices || '[]')

  if (answers.length < 20) {
    return c.json({ code: 'INCOMPLETE', message: `Only ${answers.length}/20 questions answered` }, 400)
  }

  await completeAssessmentSession(database, session.id, JSON.stringify(answers), JSON.stringify(questionIndices))

  const first10 = answers.slice(0, 10)
  const last10 = answers.slice(10, 20)
  const weightedSum = first10.reduce((s, a) => s + a.difficulty, 0) +
                      last10.reduce((s, a) => s + a.difficulty * 2, 0)
  const avgDifficulty = weightedSum / 30

  let worldLevel: 'A' | 'B' | 'C'
  if (avgDifficulty <= 2.5) {
    worldLevel = 'A'
  } else if (avgDifficulty <= 4.0) {
    worldLevel = 'B'
  } else {
    worldLevel = 'C'
  }

  const easy = answers.filter(a => a.difficulty <= 2).length
  const medium = answers.filter(a => a.difficulty >= 3 && a.difficulty <= 4).length
  const hard = answers.filter(a => a.difficulty >= 5).length

  const now = Math.floor(Date.now() / 1000)
  await database
    .prepare('UPDATE users SET world_level = ?, assessment_taken_at = ? WHERE id = ?')
    .bind(worldLevel, now, user.id)
    .run()

  return c.json({
    worldLevel,
    averageDifficulty: avgDifficulty,
    difficultyBreakdown: { easy, medium, hard }
  })
})

export default assessment