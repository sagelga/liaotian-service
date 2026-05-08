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
  audio_url: string | null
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