import { Context, Next } from 'hono'
import { getSession, type AuthUser } from '../routes/auth'
import { db, getUserById } from '../services/d1'

export type { AuthUser }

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

export function getCurrentUser(c: Context): AuthUser {
  const user = c.get('user')
  if (!user) {
    throw new Error('User not found in context. Make sure authMiddleware is used.')
  }
  return user as AuthUser
}