import { Hono } from 'hono'
import { getCurrentUser } from '../middleware/auth'
import { db, getLessons, getUserProgress } from '../services/d1'
import { resetDailyTasksIfNeeded } from '../services/currency'

const XP_THRESHOLDS = {
  A: 500,
  B: 1500,
  C: Infinity
}

const user = new Hono()

user.get('/me', async (c) => {
  const currentUser = getCurrentUser(c)
  const d1 = db(c)
  const today = new Date().toISOString().split('T')[0]

  await resetDailyTasksIfNeeded(d1, currentUser.id, today)

  const now = Math.floor(Date.now() / 1000)
  const vipExpiresAt = (currentUser as any).vip_expires_at ?? null
  const isVipActive = (currentUser as any).is_vip === 1 && (vipExpiresAt === null || vipExpiresAt > now)
  return c.json({
    id: currentUser.id,
    email: currentUser.email,
    display_name: currentUser.display_name,
    avatar_url: currentUser.avatar_url,
    world_level: currentUser.world_level,
    xp_total: currentUser.xp_total,
    assessment_taken_at: currentUser.assessment_taken_at,
    created_at: currentUser.created_at,
    is_vip: isVipActive ? 1 : 0,
    vip_expires_at: vipExpiresAt,
    vip_tier: (currentUser as any).vip_tier ?? null,
    energy_balance: (currentUser as any).energy_balance ?? 100,
    points_balance: (currentUser as any).points_balance ?? 0,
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

user.get('/leaderboard', async (c) => {
  const currentUser = getCurrentUser(c)
  const d1 = db(c)

  const top50 = await d1.prepare(`
    WITH ranked AS (
      SELECT 
        display_name,
        avatar_url,
        world_level,
        xp_total,
        ROW_NUMBER() OVER (ORDER BY xp_total DESC) as rank
      FROM users
      WHERE xp_total > 0
    )
    SELECT rank, display_name, avatar_url, world_level, xp_total
    FROM ranked
    LIMIT 50
  `).all()

  const entries = (top50.results as any[]).map(row => ({
    rank: row.rank,
    displayName: row.display_name,
    avatarUrl: row.avatar_url,
    worldLevel: row.world_level,
    xpTotal: row.xp_total
  }))

  const userRankResult = await d1.prepare(`
    SELECT COUNT(*) + 1 as rank
    FROM users
    WHERE xp_total > ?
  `).bind(currentUser.xp_total).all()

  const userRank = (userRankResult.results as any[])[0].rank

  let userRankInfo: { rank: number; xpTotal: number } | undefined

  if (userRank > 50 && currentUser.xp_total > 0) {
    userRankInfo = {
      rank: userRank,
      xpTotal: currentUser.xp_total
    }
  }

  return c.json({ entries, userRank: userRankInfo })
})

export default user