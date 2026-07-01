import { DatabaseSync } from 'node:sqlite';
import { existsSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { config } from './config.js';

const dbDir = path.dirname(config.dbPath);
if (!existsSync(dbDir)) mkdirSync(dbDir, { recursive: true });

export const db = new DatabaseSync(config.dbPath);

// Pragmas for sane concurrent read/write behaviour in a small app server.
db.exec('PRAGMA journal_mode = WAL;');
db.exec('PRAGMA foreign_keys = ON;');

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    name          TEXT NOT NULL,
    email         TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    role          TEXT NOT NULL DEFAULT 'Admin',
    phone         TEXT,
    job_title     TEXT,
    timezone      TEXT,
    bio           TEXT,
    created_at    TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at    TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS leads (
    id           INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id      INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name         TEXT NOT NULL,
    email        TEXT,
    phone        TEXT,
    company      TEXT,
    status       TEXT NOT NULL DEFAULT 'New',
    priority     TEXT NOT NULL DEFAULT 'Medium',
    owner        TEXT,
    source       TEXT,
    value        REAL DEFAULT 0,
    tags         TEXT DEFAULT '[]',
    notes        TEXT,
    created_at   TEXT NOT NULL DEFAULT (datetime('now')),
    last_contact TEXT,
    updated_at   TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE INDEX IF NOT EXISTS idx_leads_user ON leads(user_id);

  CREATE TABLE IF NOT EXISTS deals (
    id                  INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id             INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title               TEXT NOT NULL,
    company             TEXT,
    contact             TEXT,
    stage               TEXT NOT NULL DEFAULT 'Lead',
    value               REAL DEFAULT 0,
    owner               TEXT,
    probability         INTEGER,
    expected_close_date TEXT,
    close_date          TEXT,
    created_at          TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at          TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE INDEX IF NOT EXISTS idx_deals_user ON deals(user_id);

  CREATE TABLE IF NOT EXISTS tasks (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id     INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title       TEXT NOT NULL,
    due_date    TEXT,
    priority    TEXT NOT NULL DEFAULT 'Medium',
    owner       TEXT,
    status      TEXT NOT NULL DEFAULT 'Pending',
    related_to  TEXT,
    notes       TEXT,
    created_at  TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at  TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE INDEX IF NOT EXISTS idx_tasks_user ON tasks(user_id);
`);

console.log(`[procrm-backend] SQLite database ready at ${config.dbPath}`);
