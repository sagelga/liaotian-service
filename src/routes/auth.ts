import { Hono } from 'hono'
import { getCookie, setCookie, deleteCookie } from 'hono/cookie'
import { Context } from 'hono'
import { config } from '../config'
import { db, getUserByGoogleId, createUser, updateUserFromGoogle, getUserById } from '../services/d1'
import type { D1Database } from '@cloudflare/workers-types'

const SESSION_COOKIE_NAME = 'session_token'
const SESSION_EXPIRY_SECONDS = 60 * 60 * 24 * 30

const DEV_USER_ID = 'dev-user-001'
const DEV_USER_EMAIL = 'dev@localhost'
const DEV_USER_NAME = 'Dev User'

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

interface GoogleTokenResponse {
  access_token: string
  expires_in: number
  token_type: string
  refresh_token?: string
  id_token?: string
}

interface GoogleUserInfo {
  sub: string
  email: string
  name: string
  picture: string
  email_verified: boolean
}

function generateSessionToken(): string {
  const array = new Uint8Array(32)
  crypto.getRandomValues(array)
  return Array.from(array, b => b.toString(16).padStart(2, '0')).join('')
}

async function getGoogleTokens(code: string): Promise<GoogleTokenResponse> {
  const tokenEndpoint = 'https://oauth2.googleapis.com/token'
  const clientId = config.googleClientId
  const clientSecret = config.googleClientSecret
  const redirectUri = config.googleRedirectUri

  const response = await fetch(tokenEndpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      code,
      client_id: clientId,
      client_secret: clientSecret,
      redirect_uri: redirectUri,
      grant_type: 'authorization_code',
    }),
  })

  if (!response.ok) {
    const error = await response.text()
    throw new Error(`Failed to exchange code for tokens: ${error}`)
  }

  return response.json() as Promise<GoogleTokenResponse>
}

async function getGoogleUserInfo(accessToken: string): Promise<GoogleUserInfo> {
  const userInfoEndpoint = 'https://www.googleapis.com/oauth2/v2/userinfo'
  const response = await fetch(userInfoEndpoint, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  })

  if (!response.ok) {
    throw new Error('Failed to get user info from Google')
  }

  return response.json() as Promise<GoogleUserInfo>
}

async function createSession(c: Context, userId: string): Promise<string> {
  const sessionToken = generateSessionToken()
  const sessionData = JSON.stringify({
    userId,
    createdAt: Date.now(),
    expiresAt: Date.now() + SESSION_EXPIRY_SECONDS * 1000
  })

  await c.env.SESSIONS.put(sessionToken, sessionData, {
    expiration: Math.floor(Date.now() / 1000) + SESSION_EXPIRY_SECONDS
  })

  setCookie(c, SESSION_COOKIE_NAME, sessionToken, {
    httpOnly: true,
    secure: true,
    sameSite: 'Lax',
    maxAge: SESSION_EXPIRY_SECONDS,
    path: '/'
  })

  return sessionToken
}

async function getSession(c: Context): Promise<{ userId: string } | null> {
  const sessionToken = getCookie(c, SESSION_COOKIE_NAME)
  if (!sessionToken) return null

  const sessionData = await c.env.SESSIONS.get(sessionToken)
  if (!sessionData) return null

  const session = JSON.parse(sessionData)
  if (session.expiresAt < Date.now()) {
    await c.env.SESSIONS.delete(sessionToken)
    return null
  }

  return { userId: session.userId }
}

async function deleteSession(c: Context): Promise<void> {
  const sessionToken = getCookie(c, SESSION_COOKIE_NAME)
  if (sessionToken) {
    await c.env.SESSIONS.delete(sessionToken)
  }
  deleteCookie(c, SESSION_COOKIE_NAME)
}

const auth = new Hono()

auth.get('/google', (c) => {
  const clientId = config.googleClientId
  const redirectUri = config.googleRedirectUri

  if (!clientId || !redirectUri) {
    return c.json({
      error: 'OAuth not configured',
      message: 'Google OAuth is not configured. Please set GOOGLE_CLIENT_ID and GOOGLE_REDIRECT_URI environment variables.'
    }, 503)
  }

  const scopes = encodeURIComponent('openid email profile')
  const state = encodeURIComponent(c.req.query('state') || '/dashboard')
  const googleAuthUrl = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${clientId}&redirect_uri=${redirectUri}&response_type=code&scope=${scopes}&state=${state}&access_type=offline&prompt=consent`

  return c.redirect(googleAuthUrl)
})

auth.get('/google/callback', async (c) => {
  const code = c.req.query('code')
  const state = c.req.query('state') || '/dashboard'
  const error = c.req.query('error')

  if (error) {
    return c.json({
      error: 'OAuth error',
      message: `Google OAuth error: ${error}`
    }, 400)
  }

  if (!code) {
    return c.json({
      error: 'Missing code',
      message: 'Authorization code not provided'
    }, 400)
  }

  try {
    const tokens = await getGoogleTokens(code)
    const userInfo = await getGoogleUserInfo(tokens.access_token)

    if (!userInfo.email_verified) {
      return c.json({
        error: 'Email not verified',
        message: 'Your Google email must be verified to use this application'
      }, 400)
    }

    const d1 = db(c)

    let user = await getUserByGoogleId(d1, userInfo.sub)

    if (!user) {
      const userId = crypto.randomUUID()
      await createUser(d1, {
        id: userId,
        googleId: userInfo.sub,
        email: userInfo.email,
        displayName: userInfo.name,
        avatarUrl: userInfo.picture || null
      })
      user = await getUserByGoogleId(d1, userInfo.sub)
    } else {
      await updateUserFromGoogle(d1, user.id, {
        email: userInfo.email,
        displayName: userInfo.name,
        avatarUrl: userInfo.picture || null
      })
    }

    if (!user) {
      return c.json({
        error: 'User creation failed',
        message: 'Failed to create or find user'
      }, 500)
    }

    await createSession(c, user.id)

    return c.redirect(state)
  } catch (err) {
    console.error('OAuth callback error:', err)
    return c.json({
      error: 'OAuth failed',
      message: err instanceof Error ? err.message : 'An unknown error occurred during OAuth'
    }, 500)
  }
})

auth.post('/logout', async (c) => {
  await deleteSession(c)
  return c.json({ message: 'Logged out successfully' })
})

auth.get('/session', async (c) => {
  const session = await getSession(c)
  if (!session) {
    return c.json({ authenticated: false })
  }
  return c.json({ authenticated: true, userId: session.userId })
})

auth.get('/dev-login', async (c) => {
  const host = c.req.header('host') || ''
  const isLocalhost = host.includes('localhost') || host.includes('127.0.0.1') || host.includes('::1')
  
  if (!isLocalhost) {
    return c.json({ error: 'Dev login only available on localhost' }, 403)
  }

  const d1 = db(c)
  let user = await getUserById(d1, DEV_USER_ID)

  if (!user) {
    await createUser(d1, {
      id: DEV_USER_ID,
      googleId: 'dev-localhost',
      email: DEV_USER_EMAIL,
      displayName: DEV_USER_NAME,
      avatarUrl: null
    })
    user = await getUserById(d1, DEV_USER_ID)
  }

  if (!user) {
    return c.json({ error: 'Failed to create dev user' }, 500)
  }

  await createSession(c, user.id)

  return c.redirect('/dashboard')
})

export { getSession }
export type { AuthUser }
export default auth