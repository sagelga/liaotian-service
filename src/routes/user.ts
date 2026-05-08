import { Hono } from 'hono'
import { getCurrentUser } from '../middleware/auth'
import { db, getLessons, getUserProgress } from '../services/d1'

const XP_THRESHOLDS = {
  A: 500,
  B: 1500,
  C: Infinity
}

const user = new Hono()

user.get('/me', (c) => {
  const currentUser = getCurrentUser(c)
  return c.json({
    id: currentUser.id,
    email: currentUser.email,
    display_name: currentUser.display_name,
    avatar_url: currentUser.avatar_url,
    world_level: currentUser.world_level,
    xp_total: currentUser.xp_total,
    assessment_taken_at: currentUser.assessment_taken_at,
    created_at: currentUser.created_at
  })
})

user.get('/path', async (c) => {
  const currentUser = getCurrentUser(c)
  const d1 = db(c)

  const lessons = await getLessons(d1, currentUser.world_level)
  const progress = await getUserProgress(d1, currentUser.id)

  const progressMap = new Map(progress.map(p => [p.lesson_id, p]))

  const completedLessonIds = new Set(
    progress.filter(p => p.is_completed === 1).map(p => p.lesson_id)
  )

  const lessonPathItems = lessons.map((lesson, index) => {
    const isCompleted = completedLessonIds.has(lesson.id)

    const isUnlocked = index === 0 || completedLessonIds.has(lessons[index - 1].id)

    return {
      id: lesson.id,
      topic_name: lesson.topic_name,
      order_index: lesson.order_index,
      is_completed: isCompleted,
      is_unlocked: isUnlocked,
      world_level: lesson.world_level
    }
  })

  const currentThreshold = XP_THRESHOLDS[currentUser.world_level as keyof typeof XP_THRESHOLDS]
  const xpForNextWorld = currentThreshold === Infinity ? null : currentThreshold - currentUser.xp_total

  return c.json({
    lessons: lessonPathItems,
    current_world: currentUser.world_level,
    xp_total: currentUser.xp_total,
    xp_for_next_world: xpForNextWorld
  })
})

export default user