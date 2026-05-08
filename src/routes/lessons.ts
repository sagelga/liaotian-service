import { Hono } from 'hono'
import { getCurrentUser } from '../middleware/auth'

const lessons = new Hono()

lessons.get('/:id', (c) => {
  getCurrentUser(c)
  const lessonId = c.req.param('id')
  return c.json({
    id: lessonId,
    topic_name: 'Stub Lesson',
    world_level: 'A',
    order_index: 1,
    audio_url: null,
    questions: [],
    reference_summary: null
  })
})

lessons.post('/:id/submit', (c) => {
  getCurrentUser(c)
  const lessonId = c.req.param('id')
  return c.json({
    lesson_id: lessonId,
    mc_score: 0,
    summary_score: 0,
    xp_earned: 0,
    ai_feedback: 'Stub submission'
  })
})

export default lessons