import { Hono } from 'hono'
import { getCurrentUser } from '../middleware/auth'
import { db, updateUserLoginReward, updateUserDailyTasksReset, updateUserEnergyAndPoints, insertCurrencyTransaction, getDailyTasksForUser, upsertDailyTask } from '../services/d1'
import { canAfford, applyEnergyDelta, applyPointsDelta, claimDailyLogin, resetDailyTasksIfNeeded, getTodayString, getDailyLoginReward, getDailyTaskSlots, getPointsCap, getNewLessonCost, getReviewCost } from '../services/currency'

const energy = new Hono()

energy.get('/', async (c) => {
  const user = getCurrentUser(c)
  const database = db(c)
  const today = await getTodayString()
  
  await resetDailyTasksIfNeeded(database, user.id, today)
  
  const now = Math.floor(Date.now() / 1000)
  const vipExpiresAt = (user as any).vip_expires_at ?? null
  const isVipActive = (user as any).is_vip === 1 && (vipExpiresAt === null || vipExpiresAt > now)
  const isVip = isVipActive
  
  const energyBalance = (user as any).energy_balance ?? 100
  const pointsBalance = (user as any).points_balance ?? 0
  const lastLoginRewardAt = (user as any).last_login_reward_at ?? null
  
  const dailyLoginAvailable = !lastLoginRewardAt || (
    new Date(lastLoginRewardAt * 1000).toISOString().split('T')[0] !== today
  )
  
  const dailyTasksCompleted = (user as any).daily_tasks_completed ?? 0
  const dailyTaskSlots = getDailyTaskSlots(isVip)
  
  return c.json({
    energyBalance,
    pointsBalance,
    energyCap: 100,
    pointsCap: getPointsCap(isVip),
    isVip,
    dailyLoginAvailable,
    lastLoginRewardAt,
    dailyTasksCompleted,
    dailyTaskSlots,
    newLessonCost: getNewLessonCost(),
    reviewCost: getReviewCost()
  })
})

energy.post('/claim-daily-login', async (c) => {
  const user = getCurrentUser(c)
  const database = db(c)
  
  const now = Math.floor(Date.now() / 1000)
  const vipExpiresAt = (user as any).vip_expires_at ?? null
  const isVipActive = (user as any).is_vip === 1 && (vipExpiresAt === null || vipExpiresAt > now)
  const isVip = isVipActive
  
  const result = await claimDailyLogin(database, user.id, isVip)
  return c.json(result)
})

export default energy
