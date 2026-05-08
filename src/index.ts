import { Hono } from 'hono'
import { cors } from 'hono/cors'

import { authMiddleware } from './middleware/auth'
import auth from './routes/auth'
import user from './routes/user'
import assessment from './routes/assessment'
import lessons from './routes/lessons'

const app = new Hono()
app.use('/*', cors())

app.get('/', (c) => c.json({ message: 'Chinese Listening Lab API' }))

app.route('/auth', auth)
app.use('/api/*', authMiddleware)
app.route('/api/user', user)
app.route('/api/assessment', assessment)
app.route('/api/lessons', lessons)

export default app