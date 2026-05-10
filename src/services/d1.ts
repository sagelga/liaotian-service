import { Context } from 'hono'
import type { D1Database, D1Result } from '@cloudflare/workers-types'

export interface User {
  id: string
  google_id: string | null
  email: string
  display_name: string
  avatar_url: string | null
  world_level: 'A' | 'B' | 'C'
  xp_total: number
  assessment_taken_at: number | null
  created_at: number
}

export interface Lesson {
  id: string
  world_level: 'A' | 'B' | 'C'
  order_index: number
  topic_name: string
  scenario_prompt: string
  conversation_script: string | null
  audio_urls: string | null
  questions: string
  reference_summary: string | null
  created_at: number
}

export interface VocabularyQuestion {
  id: string
  chinese_word: string
  english_meaning: string
  wrong_answer_1: string
  wrong_answer_2: string
  wrong_answer_3: string
  difficulty: number
}

export interface UserProgress {
  id: string
  user_id: string
  lesson_id: string
  is_completed: number
  mc_score: number
  summary_score: number
  xp_earned: number
  summary_text: string | null
  ai_feedback: string | null
  completed_at: number | null
}

export interface AssessmentSession {
  id: string
  user_id: string
  current_difficulty: number
  question_indices: string
  answers: string
  completed: number
  created_at: number
}

export function db(c: Context): D1Database {
  return c.env.DB as D1Database
}

export async function getUser(db: D1Database, userId: string): Promise<User | null> {
  const result: D1Result<User> = await db
    .prepare('SELECT * FROM users WHERE id = ?')
    .bind(userId)
    .first<User>()
  return result ? result : null
}

export async function getUserByEmail(db: D1Database, email: string): Promise<User | null> {
  const result: D1Result<User> = await db
    .prepare('SELECT * FROM users WHERE email = ?')
    .bind(email)
    .first<User>()
  return result ? result : null
}

export async function getLessons(db: D1Database, worldLevel?: 'A' | 'B' | 'C'): Promise<Lesson[]> {
  let query = 'SELECT * FROM lessons'
  if (worldLevel) {
    query += ' WHERE world_level = ? ORDER BY order_index'
    const result: D1Result<Lesson> = await db
      .prepare(query)
      .bind(worldLevel)
      .all<Lesson>()
    return result.results
  }
  query += ' ORDER BY world_level, order_index'
  const result: D1Result<Lesson> = await db.prepare(query).all<Lesson>()
  return result.results
}

export async function getLesson(db: D1Database, lessonId: string): Promise<Lesson | null> {
  const result: D1Result<Lesson> = await db
    .prepare('SELECT * FROM lessons WHERE id = ?')
    .bind(lessonId)
    .first<Lesson>()
  return result ? result : null
}

export async function getVocabularyQuestions(
  db: D1Database,
  limit: number = 200
): Promise<VocabularyQuestion[]> {
  const result: D1Result<VocabularyQuestion> = await db
    .prepare('SELECT * FROM vocabulary_questions ORDER BY difficulty LIMIT ?')
    .bind(limit)
    .all<VocabularyQuestion>()
  return result.results
}

export async function getUserProgress(
  db: D1Database,
  userId: string,
  lessonId?: string
): Promise<UserProgress[]> {
  if (lessonId) {
    const result: D1Result<UserProgress> = await db
      .prepare('SELECT * FROM user_progress WHERE user_id = ? AND lesson_id = ?')
      .bind(userId, lessonId)
      .first<UserProgress>()
    return result ? [result] : []
  }
  const result: D1Result<UserProgress> = await db
    .prepare('SELECT * FROM user_progress WHERE user_id = ?')
    .bind(userId)
    .all<UserProgress>()
  return result.results
}

export async function upsertUserProgress(
  db: D1Database,
  progress: Omit<UserProgress, 'id'>
): Promise<void> {
  await db
    .prepare(`
      INSERT INTO user_progress (user_id, lesson_id, is_completed, mc_score, summary_score, xp_earned, summary_text, ai_feedback, completed_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(user_id, lesson_id) DO UPDATE SET
        is_completed = excluded.is_completed,
        mc_score = excluded.mc_score,
        summary_score = excluded.summary_score,
        xp_earned = excluded.xp_earned,
        summary_text = excluded.summary_text,
        ai_feedback = excluded.ai_feedback,
        completed_at = excluded.completed_at
    `)
    .bind(
      progress.user_id,
      progress.lesson_id,
      progress.is_completed,
      progress.mc_score,
      progress.summary_score,
      progress.xp_earned,
      progress.summary_text,
      progress.ai_feedback,
      progress.completed_at
    )
    .run()
}

export async function getActiveAssessmentSession(
  db: D1Database,
  userId: string
): Promise<{ id: string; current_difficulty: number; answers: string; question_indices: string; created_at: number } | null> {
  const now = Math.floor(Date.now() / 1000)
  const twentyFourHoursAgo = now - 86400

  const result: D1Result<AssessmentSession> = await db
    .prepare('SELECT * FROM assessment_sessions WHERE user_id = ? AND completed = 0 ORDER BY created_at DESC LIMIT 1')
    .bind(userId)
    .first<AssessmentSession>()

  if (!result) {
    return null
  }

  if (result.created_at < twentyFourHoursAgo) {
    return null
  }

  return {
    id: result.id,
    current_difficulty: result.current_difficulty,
    answers: result.answers,
    question_indices: result.question_indices,
    created_at: result.created_at
  }
}

export async function updateAssessmentSessionCheckpoint(
  db: D1Database,
  sessionId: string,
  currentDifficulty: number,
  answers: string,
  questionIndices: string
): Promise<void> {
  await db
    .prepare(`
      UPDATE assessment_sessions
      SET current_difficulty = ?, answers = ?, question_indices = ?
      WHERE id = ?
    `)
    .bind(currentDifficulty, answers, questionIndices, sessionId)
    .run()
}

export async function completeAssessmentSession(
  db: D1Database,
  sessionId: string,
  answers: string,
  questionIndices: string
): Promise<void> {
  await db
    .prepare(`
      UPDATE assessment_sessions
      SET completed = 1, answers = ?, question_indices = ?
      WHERE id = ?
    `)
    .bind(answers, questionIndices, sessionId)
    .run()
}

export async function getVocabularyQuestionAtDifficulty(
  db: D1Database,
  difficulty: number,
  excludeIds: string[]
): Promise<{ id: string; chinese_word: string; english_meaning: string; wrong_answer_1: string; wrong_answer_2: string; wrong_answer_3: string } | null> {
  if (excludeIds.length === 0) {
    const result: D1Result<VocabularyQuestion> = await db
      .prepare('SELECT * FROM vocabulary_questions WHERE difficulty = ? ORDER BY RANDOM() LIMIT 1')
      .bind(difficulty)
      .first<VocabularyQuestion>()
    return result ? {
      id: result.id,
      chinese_word: result.chinese_word,
      english_meaning: result.english_meaning,
      wrong_answer_1: result.wrong_answer_1,
      wrong_answer_2: result.wrong_answer_2,
      wrong_answer_3: result.wrong_answer_3
    } : null
  }

  const placeholders = excludeIds.map(() => '?').join(', ')
  const result: D1Result<VocabularyQuestion> = await db
    .prepare(`SELECT * FROM vocabulary_questions WHERE difficulty = ? AND id NOT IN (${placeholders}) ORDER BY RANDOM() LIMIT 1`)
    .bind(difficulty, ...excludeIds)
    .first<VocabularyQuestion>()

  return result ? {
    id: result.id,
    chinese_word: result.chinese_word,
    english_meaning: result.english_meaning,
    wrong_answer_1: result.wrong_answer_1,
    wrong_answer_2: result.wrong_answer_2,
    wrong_answer_3: result.wrong_answer_3
  } : null
}

export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

export async function updateLessonScript(
  db: D1Database,
  lessonId: string,
  script: string
): Promise<void> {
  await db
    .prepare('UPDATE lessons SET conversation_script = ? WHERE id = ?')
    .bind(script, lessonId)
    .run()
}

export async function updateLessonAudioUrls(
  db: D1Database,
  lessonId: string,
  audioUrlsJson: string
): Promise<void> {
  await db
    .prepare('UPDATE lessons SET audio_urls = ? WHERE id = ?')
    .bind(audioUrlsJson, lessonId)
    .run()
}

export async function updateUserXp(
  db: D1Database,
  userId: string,
  newXpTotal: number,
  newWorldLevel?: 'A' | 'B' | 'C'
): Promise<void> {
  let query = 'UPDATE users SET xp_total = ?'
  const bindings: (string | number)[] = [newXpTotal]

  if (newWorldLevel) {
    query += ', world_level = ?'
    bindings.push(newWorldLevel)
  }

  query += ' WHERE id = ?'
  bindings.push(userId)

  await db.prepare(query).bind(...bindings).run()
}

export async function getUserById(db: D1Database, userId: string): Promise<User | null> {
  return getUser(db, userId)
}

export async function getUserByGoogleId(db: D1Database, googleId: string): Promise<User | null> {
  const result: D1Result<User> = await db
    .prepare('SELECT * FROM users WHERE google_id = ?')
    .bind(googleId)
    .first<User>()
  return result ? result : null
}

export async function createUser(
  db: D1Database,
  user: {
    id: string
    googleId: string
    email: string
    displayName: string
    avatarUrl: string | null
  }
): Promise<void> {
  await db
    .prepare(`
      INSERT INTO users (id, google_id, email, display_name, avatar_url, world_level, xp_total, assessment_taken_at, created_at)
      VALUES (?, ?, ?, ?, ?, 'A', 0, NULL, ?)
    `)
    .bind(
      user.id,
      user.googleId,
      user.email,
      user.displayName,
      user.avatarUrl,
      Math.floor(Date.now() / 1000)
    )
    .run()
}

export async function updateUserFromGoogle(
  db: D1Database,
  userId: string,
  updates: {
    email: string
    displayName: string
    avatarUrl: string | null
  }
): Promise<void> {
  await db
    .prepare(`
      UPDATE users
      SET email = ?, display_name = ?, avatar_url = ?
      WHERE id = ?
    `)
    .bind(updates.email, updates.displayName, updates.avatarUrl, userId)
    .run()
}

export async function updateUserAssessmentTaken(
  db: D1Database,
  userId: string,
  worldLevel: 'A' | 'B' | 'C'
): Promise<void> {
  await db
    .prepare(`
      UPDATE users
      SET assessment_taken_at = ?, world_level = ?
      WHERE id = ?
    `)
    .bind(Math.floor(Date.now() / 1000), worldLevel, userId)
    .run()
}

// Currency helpers
export async function updateUserEnergyBalance(
  db: D1Database,
  userId: string,
  newBalance: number
): Promise<void> {
  await db
    .prepare('UPDATE users SET energy_balance = ? WHERE id = ?')
    .bind(newBalance, userId)
    .run()
}

export async function updateUserPointsBalance(
  db: D1Database,
  userId: string,
  newBalance: number
): Promise<void> {
  await db
    .prepare('UPDATE users SET points_balance = ? WHERE id = ?')
    .bind(newBalance, userId)
    .run()
}

export async function updateUserEnergyAndPoints(
  db: D1Database,
  userId: string,
  newEnergy: number,
  newPoints: number
): Promise<void> {
  await db
    .prepare('UPDATE users SET energy_balance = ?, points_balance = ? WHERE id = ?')
    .bind(newEnergy, newPoints, userId)
    .run()
}

export async function updateUserLoginReward(
  db: D1Database,
  userId: string,
  newEnergy: number,
  rewardTimestamp: number
): Promise<void> {
  await db
    .prepare('UPDATE users SET energy_balance = ?, last_login_reward_at = ? WHERE id = ?')
    .bind(newEnergy, rewardTimestamp, userId)
    .run()
}

export async function updateUserDailyTasksReset(
  db: D1Database,
  userId: string,
  newCount: number,
  resetDate: string
): Promise<void> {
  await db
    .prepare('UPDATE users SET daily_tasks_completed = ?, daily_tasks_reset_date = ? WHERE id = ?')
    .bind(newCount, resetDate, userId)
    .run()
}

export async function insertCurrencyTransaction(
  db: D1Database,
  userId: string,
  currency: 'energy' | 'points',
  amount: number,
  reason: string
): Promise<void> {
  const id = crypto.randomUUID()
  const now = Math.floor(Date.now() / 1000)
  await db
    .prepare(`
      INSERT INTO currency_transactions (id, user_id, currency, amount, reason, created_at)
      VALUES (?, ?, ?, ?, ?, ?)
    `)
    .bind(id, userId, currency, amount, reason, now)
    .run()
}

export interface DailyTaskRecord {
  id: string
  user_id: string
  task_type: string
  task_date: string
  points_awarded: number
  completed_at: number
}

export async function getDailyTasksForUser(
  db: D1Database,
  userId: string,
  date: string
): Promise<DailyTaskRecord[]> {
  const result = await db
    .prepare('SELECT * FROM user_daily_tasks WHERE user_id = ? AND task_date = ?')
    .bind(userId, date)
    .all<DailyTaskRecord>()
  return result.results
}

export async function upsertDailyTask(
  db: D1Database,
  userId: string,
  taskType: string,
  date: string,
  pointsAwarded: number
): Promise<void> {
  const id = crypto.randomUUID()
  const now = Math.floor(Date.now() / 1000)
  await db
    .prepare(`
      INSERT INTO user_daily_tasks (id, user_id, task_type, task_date, points_awarded, completed_at)
      VALUES (?, ?, ?, ?, ?, ?)
      ON CONFLICT(user_id, task_type, task_date) DO UPDATE SET
        points_awarded = excluded.points_awarded,
        completed_at = excluded.completed_at
    `)
    .bind(id, userId, taskType, date, pointsAwarded, now)
    .run()
}
