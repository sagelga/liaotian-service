import { Hono } from 'hono'

const auth = new Hono()

auth.get('/google', (c) => {
  return c.json({
    message: 'Redirecting to Google OAuth (stubbed)',
    redirect_url: '/auth/google/callback'
  })
})

auth.get('/google/callback', (c) => {
  return c.json({
    message: 'Mock OAuth callback - session created',
    user: {
      id: 'mock-user-001',
      email: 'demo@chineselearning.app',
      display_name: 'Demo Learner'
    },
    session_token: 'mock-session-token-' + Date.now()
  })
})

auth.post('/logout', (c) => {
  return c.json({ message: 'Logged out successfully' })
})

export default auth