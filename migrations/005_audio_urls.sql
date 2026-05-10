-- Migration 005: Convert audio_url (single string) to audio_urls (JSON array of per-line clips)
ALTER TABLE lessons RENAME COLUMN audio_url TO audio_urls;
UPDATE lessons SET audio_urls = json_array(audio_urls) WHERE audio_urls IS NOT NULL;
