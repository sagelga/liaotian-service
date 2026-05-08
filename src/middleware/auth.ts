import { Context, Next } from 'hono'
import { getSession } from '../routes/auth'
import { db, getUserById } from '../services/d1'

export interface AuthUser {
  id: string
  email: string
  display_name: string
  avatar_url: string
  world_level: 'A' | 'B' | 'C'
  xp_total: number
  assessment_taken_at: number | null
  created_at: number
}

export async function authMiddleware(c: Context, next: Next) {
  const session = await getSession(c)

  if (!session) {
    return c.json({
      error: 'Unauthorized',
      message: 'You must be logged in to access this resource'
    }, 401)
  }

  const d1 = db(c)
  const user = await getUserById(d1, session.userId)

  if (!user) {
    return c.json({
      error: 'User not found',
      message: 'The user associated with this session no longer exists'
    }, 401)
  }

  c.set('user', user)
  await next()
}