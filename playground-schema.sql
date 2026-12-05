CREATE TABLE IF NOT EXISTS campaign_runs (id INTEGER PRIMARY KEY, day TEXT NOT NULL, visitor TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS campaign_day ON campaign_runs(day, visitor);