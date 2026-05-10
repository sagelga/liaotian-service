import type { D1Database } from '@cloudflare/workers-types'
import {
  updateUserEnergyBalance,
  updateUserPointsBalance,
  updateUserEnergyAndPoints,
  updateUserLoginReward,
  updateUserDailyTasksReset,
  insertCurrencyTransaction,
  getDailyTasksForUser,
  upsertDailyTask
} from './d1'

export const ENERGY_CAP = 100
export const POINTS_CONVERSION_THRESHOLD = 25
export const POINTS_TO_ENERGY_RATE = { points: 25, energy: 5 }
export const NEW_LESSON_COST = 10
export const REVIEW_COST = 3
export const WRONG_ANSWER_PENALTY = 1
export const FREE_DAILY_TASK_SLOTS = 2
export const VIP_DAILY_TASK_SLOTS = 5
export const FREE_POINTS_CAP = 50
export const VIP_POINTS_CAP = 150
export const FREE_DAILY_LOGIN_REWARD = 10
export const VIP_DAILY_LOGIN_REWARD = 20

export function getTodayString(): string {
  return new Date().toISOString().split('T')[0]
}

export function getDailyTaskSlots(isVip: boolean): number {
  return isVip ? VIP_DAILY_TASK_SLOTS : FREE_DAILY_TASK_SLOTS
}

export function getPointsCap(isVip: boolean): number {
  return isVip ? VIP_POINTS_CAP : FREE_POINTS_CAP
}

export function getDailyLoginReward(isVip: boolean): number {
  return isVip ? VIP_DAILY_LOGIN_REWARD : FREE_DAILY_LOGIN_REWARD
}

export function getNewLessonCost(): number {
  return NEW_LESSON_COST
}

export function getReviewCost(): number {
  return REVIEW_COST
}

export function canAfford(energyBalance: number, cost: number): boolean {
  return energyBalance >= cost
}

export async function applyEnergyDelta(
  db: D1Database,
  userId: string,
  amount: number,
  reason: string
): Promise<number> {
  const user = await db
    .prepare('SELECT energy_balance FROM users WHERE id = ?')
    .bind(userId)
    .first<{ energy_balance: number }>()

  if (!user) {
    throw new Error('User not found')
  }

  const currentBalance = user.energy_balance
  const newBalance = Math.max(0, Math.min(ENERGY_CAP, currentBalance + amount))

  await updateUserEnergyBalance(db, userId, newBalance)
  await insertCurrencyTransaction(db, userId, 'energy', amount, reason)

  return newBalance
}

export async function applyPointsDelta(
  db: D1Database,
  userId: string,
  amount: number,
  reason: string,
  pointsCap: number
): Promise<{ newPoints: number; energyConverted: number; newEnergy: number }> {
  const user = await db
    .prepare('SELECT energy_balance, points_balance FROM users WHERE id = ?')
    .bind(userId)
    .first<{ energy_balance: number; points_balance: number }>()

  if (!user) {
    throw new Error('User not found')
  }

  let currentPoints = user.points_balance
  let currentEnergy = user.energy_balance
  let energyConverted = 0

  if (amount > 0) {
    currentPoints = Math.min(pointsCap, currentPoints + amount)
  } else {
    currentPoints = Math.max(0, currentPoints + amount)
  }

  while (currentPoints >= POINTS_CONVERSION_THRESHOLD) {
    currentPoints -= POINTS_TO_ENERGY_RATE.points
    currentEnergy = Math.min(ENERGY_CAP, currentEnergy + POINTS_TO_ENERGY_RATE.energy)
    energyConverted += POINTS_TO_ENERGY_RATE.energy
  }

  await updateUserEnergyAndPoints(db, userId, currentEnergy, currentPoints)
  await insertCurrencyTransaction(db, userId, 'points', amount, reason)

  if (energyConverted > 0) {
    await insertCurrencyTransaction(
      db,
      userId,
      'energy',
      POINTS_TO_ENERGY_RATE.energy,
      'points_conversion'
    )
  }

  return { newPoints: currentPoints, energyConverted, newEnergy: currentEnergy }
}

export async function expirePoints(
  db: D1Database,
  userId: string
): Promise<void> {
  const user = await db
    .prepare('SELECT points_balance FROM users WHERE id = ?')
    .bind(userId)
    .first<{ points_balance: number }>()

  if (!user || user.points_balance <= 0) {
    return
  }

  const expiredAmount = user.points_balance * -1
  await updateUserPointsBalance(db, userId, 0)
  await insertCurrencyTransaction(db, userId, 'points', expiredAmount, 'points_expiry')
}

export async function claimDailyLogin(
  db: D1Database,
  userId: string,
  isVip: boolean
): Promise<{ energyGained: number; newEnergyBalance: number }> {
  const reward = getDailyLoginReward(isVip)
  const now = Math.floor(Date.now() / 1000)

  const user = await db
    .prepare('SELECT energy_balance, last_login_reward_at FROM users WHERE id = ?')
    .bind(userId)
    .first<{ energy_balance: number; last_login_reward_at: number | null }>()

  if (!user) {
    throw new Error('User not found')
  }

  const today = getTodayString()
  const lastRewardDate = user.last_login_reward_at
    ? new Date(user.last_login_reward_at * 1000).toISOString().split('T')[0]
    : null

  if (lastRewardDate === today) {
    return { energyGained: 0, newEnergyBalance: user.energy_balance }
  }

  const newBalance = Math.min(ENERGY_CAP, user.energy_balance + reward)
  await updateUserLoginReward(db, userId, newBalance, now)
  await insertCurrencyTransaction(db, userId, 'energy', reward, 'daily_login')

  return { energyGained: reward, newEnergyBalance: newBalance }
}

export async function resetDailyTasksIfNeeded(
  db: D1Database,
  userId: string,
  today: string
): Promise<void> {
  const user = await db
    .prepare('SELECT daily_tasks_reset_date, points_balance FROM users WHERE id = ?')
    .bind(userId)
    .first<{ daily_tasks_reset_date: string | null; points_balance: number }>()

  if (!user) {
    return
  }

  if (user.daily_tasks_reset_date !== today) {
    if (user.points_balance > 0) {
      await expirePoints(db, userId)
    }
    await updateUserDailyTasksReset(db, userId, 0, today)
  }
}
