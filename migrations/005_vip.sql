-- Migration 005: VIP subscription fields
ALTER TABLE users ADD COLUMN is_vip INTEGER NOT NULL DEFAULT 0;
ALTER TABLE users ADD COLUMN vip_expires_at INTEGER;
ALTER TABLE users ADD COLUMN vip_tier TEXT;
