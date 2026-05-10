import { Hono } from 'hono'
import { getCurrentUser } from '../middleware/auth'
import { db, updateUserDailyTasksReset, updateUserEnergyAndPoints, insertCurrencyTransaction, getDailyTasksForUser, upsertDailyTask } from '../services/d1'
import { resetDailyTasksIfNeeded, getTodayString, getDailyTaskSlots, getPointsCap } from '../services/currency'
import { applyPointsDelta } from '../services/currency'

const tasks = new Hono()

const DAILY_TASKS = [
  { type: 'first_lesson', title: 'Complete Your First Lesson', description: 'Complete any lesson for the first time', points: 25 },
  { type: 'review_lesson', title: 'Review a Lesson', description: 'Replay a completed lesson', points: 20 },
  { type: 'perfect_score', title: 'Perfect Score', description: 'Get all MC questions correct in a lesson', points: 30 },
  { type: 'page_visit', title: 'Daily Visit', description: 'Visit the app once today', points: 10 }
]

tasks.get('/daily', async (c) => {
  const user = getCurrentUser(c)
  const database = db(c)
  const today = await getTodayString()
  
  await resetDailyTasksIfNeeded(database, user.id, today)
  
  const now = Math.floor(Date.now() / 1000)
  const vipExpiresAt = (user as any).vip_expires_at ?? null
  const isVipActive = (user as any).is_vip === 1 && (vipExpiresAt === null || vipExpiresAt > now)
  const isVip = isVipActive
  
  const dailyTasksCompleted = (user as any).daily_tasks_completed ?? 0
  const slotsTotal = getDailyTaskSlots(isVip)
  
  const completedTasks = await getDailyTasksForUser(database, user.id, today)
  const completedTypes = new Set(completedTasks.map(t => t.task_type))
  
  const tasks = DAILY_TASKS.map(task => ({
    type: task.type,
    title: task.title,
    description: task.description,
    pointsReward: task.points,
    completed: completedTypes.has(task.type),
    completedAt: completedTasks.find(t => t.task_type === task.type)?.completed_at ?? null
  }))
  
  return c.json({ tasks, slotsUsed: dailyTasksCompleted, slotsTotal })
})

tasks.post('/complete/:taskType', async (c) => {
  const user = getCurrentUser(c)
  const database = db(c)
  const taskType = c.req.param('taskType')
  const today = await getTodayString()
  
  const now = Math.floor(Date.now() / 1000)
  const vipExpiresAt = (user as any).vip_expires_at ?? null
  const isVipActive = (user as any).is_vip === 1 && (vipExpiresAt === null || vipExpiresAt > now)
  const isVip = isVipActive
  
  await resetDailyTasksIfNeeded(database, user.id, today)
  
  const slotsTotal = getDailyTaskSlots(isVip)
  const dailyTasksCompleted = (user as any).daily_tasks_completed ?? 0
  
  if (dailyTasksCompleted >= slotsTotal) {
    return c.json({ error: 'TASK_SLOTS_EXHAUSTED', message: 'Daily task slots exhausted' }, 400)
  }
  
  const task = DAILY_TASKS.find(t => t.type === taskType)
  if (!task) {
    return c.json({ error: 'TASK_NOT_FOUND', message: 'Task not found' }, 404)
  }
  
  const pointsCap = getPointsCap(isVip)
  const result = await applyPointsDelta(database, user.id, task.points, 'task_complete', pointsCap)
  
  await updateUserDailyTasksReset(database, user.id, dailyTasksCompleted + 1, today)
  await upsertDailyTask(database, user.id, taskType, today, task.points)
  
  return c.json({
    pointsGained: task.points,
    newPointsBalance: result.newPoints,
    energyConverted: result.energyConverted,
    newEnergyBalance: result.newEnergy
  })
})

export default tasks
