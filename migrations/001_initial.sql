-- Migration 001: Initial schema
-- Creates all core tables for Chinese Listening Lab

CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  google_id TEXT UNIQUE,
  email TEXT NOT NULL,
  display_name TEXT NOT NULL,
  avatar_url TEXT,
  world_level TEXT NOT NULL DEFAULT 'A',
  xp_total INTEGER NOT NULL DEFAULT 0,
  assessment_taken_at INTEGER,
  created_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS lessons (
  id TEXT PRIMARY KEY,
  world_level TEXT NOT NULL,
  order_index INTEGER NOT NULL,
  topic_name TEXT NOT NULL,
  scenario_prompt TEXT NOT NULL,
  conversation_script TEXT,
  audio_url TEXT,
  questions TEXT NOT NULL DEFAULT '[]',
  reference_summary TEXT,
  created_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS user_progress (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  lesson_id TEXT NOT NULL,
  is_completed INTEGER NOT NULL DEFAULT 0,
  mc_score INTEGER NOT NULL DEFAULT 0,
  summary_score INTEGER NOT NULL DEFAULT 0,
  xp_earned INTEGER NOT NULL DEFAULT 0,
  summary_text TEXT,
  ai_feedback TEXT,
  completed_at INTEGER,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (lesson_id) REFERENCES lessons(id)
);

CREATE TABLE IF NOT EXISTS vocabulary_questions (
  id TEXT PRIMARY KEY,
  chinese_word TEXT NOT NULL,
  english_meaning TEXT NOT NULL,
  wrong_answer_1 TEXT NOT NULL,
  wrong_answer_2 TEXT NOT NULL,
  wrong_answer_3 TEXT NOT NULL,
  difficulty INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS assessment_sessions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  current_difficulty INTEGER NOT NULL DEFAULT 2,
  question_indices TEXT NOT NULL DEFAULT '[]',
  answers TEXT NOT NULL DEFAULT '[]',
  completed INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE INDEX idx_user_progress_user ON user_progress(user_id);
CREATE INDEX idx_user_progress_lesson ON user_progress(lesson_id);
CREATE INDEX idx_lessons_world ON lessons(world_level, order_index);
CREATE INDEX idx_vocab_difficulty ON vocabulary_questions(difficulty);