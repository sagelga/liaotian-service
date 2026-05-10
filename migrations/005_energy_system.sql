-- Migration 005: Dual-Currency Energy System (Issue #53)
--
-- Two currencies:
--   energy_balance  — spent on lessons; does not expire; carries over across days
--   points_balance  — earned from daily tasks; auto-converts to energy at 25pts→5e;
--                     leftover points expire at UTC midnight via daily-reset logic
--
-- VIP advantage: more daily task slots (5 vs 2) and higher points cap (150 vs 50).
-- Energy cap is 100 for all users.

-- Extend users table
ALTER TABLE users ADD COLUMN energy_balance INTEGER NOT NULL DEFAULT 100;
ALTER TABLE users ADD COLUMN points_balance INTEGER NOT NULL DEFAULT 0;
ALTER TABLE users ADD COLUMN last_login_reward_at INTEGER;    -- Unix timestamp, nullable
ALTER TABLE users ADD COLUMN daily_tasks_completed INTEGER NOT NULL DEFAULT 0;
ALTER TABLE users ADD COLUMN daily_tasks_reset_date TEXT;     -- YYYY-MM-DD UTC of last task counter reset
ALTER TABLE users ADD COLUMN is_vip INTEGER NOT NULL DEFAULT 0;

-- Audit log for all energy and points movements
CREATE TABLE IF NOT EXISTS currency_transactions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  currency TEXT NOT NULL,         -- 'energy' | 'points'
  amount INTEGER NOT NULL,        -- positive = gain, negative = spend/expire
  reason TEXT NOT NULL,           -- 'lesson_new' | 'lesson_review' | 'wrong_answer'
                                  -- | 'daily_login' | 'task_complete'
                                  -- | 'points_conversion' | 'points_expiry'
  created_at INTEGER NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Daily task completions — UNIQUE prevents double-claiming the same task type on the same day
CREATE TABLE IF NOT EXISTS user_daily_tasks (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  task_type TEXT NOT NULL,        -- e.g. 'lesson_review' | 'page_visit' | 'first_correct_answer'
  task_date TEXT NOT NULL,        -- YYYY-MM-DD UTC
  points_awarded INTEGER NOT NULL DEFAULT 0,
  completed_at INTEGER NOT NULL,
  UNIQUE(user_id, task_type, task_date),
  FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE INDEX IF NOT EXISTS idx_currency_tx_user ON currency_transactions(user_id, created_at);
CREATE INDEX IF NOT EXISTS idx_daily_tasks_user_date ON user_daily_tasks(user_id, task_date);
