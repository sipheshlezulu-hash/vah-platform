-- Lesedi public chat: count inference attempts per UTC day; no transcripts or visitor identifiers.
CREATE TABLE IF NOT EXISTS vah_site_chat_quota (day TEXT PRIMARY KEY, used INTEGER NOT NULL DEFAULT 0);
