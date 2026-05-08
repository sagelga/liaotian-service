import { Hono } from 'hono'
import { getCurrentUser } from '../middleware/auth'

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

user.get('/path', (c) => {
  const currentUser = getCurrentUser(c)
  return c.json({
    world_level: currentUser.world_level,
    xp_total: currentUser.xp_total,
    lessons: []
  })
})

export default user