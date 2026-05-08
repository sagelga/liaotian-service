import { Hono } from 'hono'
import { getCurrentUser } from '../middleware/auth'

const assessment = new Hono()

assessment.get('/next-question', (c) => {
  getCurrentUser(c)
  return c.json({
    question_id: 'stub-question-001',
    chinese_word: '你好',
    options: ['Hello', 'Goodbye', 'Thank you', 'Sorry'],
    current_index: 0,
    total: 20
  })
})

assessment.post('/submit', (c) => {
  getCurrentUser(c)
  return c.json({
    world_level: 'A',
    message: 'Assessment complete'
  })
})

export default assessment