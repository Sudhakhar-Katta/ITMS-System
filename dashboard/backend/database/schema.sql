CREATE TABLE IF NOT EXISTS safety_events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    event_type TEXT NOT NULL,
    severity TEXT NOT NULL,
    confidence REAL,
    camera TEXT,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
);
