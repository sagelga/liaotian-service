import { Context, Next } from 'hono'

export interface MockUser {
  id: string
  email: string
  display_name: string
  avatar_url: string
  world_level: 'A' | 'B' | 'C'
  xp_total: number
  assessment_taken_at: number | null
  created_at: number
}

const mockUser: MockUser = {
  id: 'mock-user-001',
  email: 'demo@chineselearning.app',
  display_name: 'Demo Learner',
  avatar_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=demo',
  world_level: 'A',
  xp_total: 0,
  assessment_taken_at: null,
  created_at: Math.floor(Date.now() / 1000)
}

export function getCurrentUser(c: Context): MockUser {
  return c.get('user') ?? mockUser
}

export async function authMiddleware(c: Context, next: Next) {
  c.set('user', mockUser)
  await next()
}