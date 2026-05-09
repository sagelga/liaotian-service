-- Migration 005: Energy System & VIP Tier (Issue #53)
-- Adds energy economy: users spend energy on lessons, earn it back via daily regen and quests.
-- VIP users get higher cap and faster regeneration to incentivize subscription.

-- Extend users table with energy fields
ALTER TABLE users ADD COLUMN energy INTEGER NOT NULL DEFAULT 100;
ALTER TABLE users ADD COLUMN max_energy INTEGER NOT NULL DEFAULT 100;
ALTER TABLE users ADD COLUMN energy_last_regen INTEGER;
ALTER TABLE users ADD COLUMN is_vip INTEGER NOT NULL DEFAULT 0;

-- Audit log for all energy changes (gains and spends)
CREATE TABLE IF NOT EXISTS energy_transactions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  amount INTEGER NOT NULL,      -- positive = gain, negative = spend
  reason TEXT NOT NULL,         -- 'lesson_submit' | 'daily_regen' | 'quest_complete'
  created_at INTEGER NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Daily quest completions — UNIQUE prevents double-claiming the same quest on the same day
CREATE TABLE IF NOT EXISTS user_daily_quests (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  quest_type TEXT NOT NULL,     -- 'daily_visit' | 'lesson_complete' | 'lesson_review' | 'profile_visit'
  quest_date TEXT NOT NULL,     -- YYYY-MM-DD UTC
  completed_at INTEGER,
  energy_awarded INTEGER NOT NULL DEFAULT 0,
  UNIQUE(user_id, quest_type, quest_date),
  FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE INDEX IF NOT EXISTS idx_energy_transactions_user ON energy_transactions(user_id, created_at);
CREATE INDEX IF NOT EXISTS idx_daily_quests_user_date ON user_daily_quests(user_id, quest_date);
