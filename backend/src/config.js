import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');

// Load backend/.env if present (process.loadEnvFile is a Node built-in,
// available since Node 20.6 — no "dotenv" package required).
const envPath = path.join(root, '.env');
if (existsSync(envPath)) {
  try {
    process.loadEnvFile(envPath);
  } catch {
    // ignore malformed .env, fall back to defaults/process.env below
  }
}

function required(name, fallback) {
  return process.env[name] ?? fallback;
}

export const config = {
  port: Number(required('PORT', 5000)),
  jwtSecret: required('JWT_SECRET', 'dev-only-insecure-secret-change-me'),
  jwtExpiresIn: Number(required('JWT_EXPIRES_IN_SECONDS', 604800)), // 7 days
  corsOrigin: required('CORS_ORIGIN', '*'),
  dbPath: path.isAbsolute(required('DB_PATH', './data/procrm.db'))
    ? required('DB_PATH', './data/procrm.db')
    : path.join(root, required('DB_PATH', './data/procrm.db')),
};

if (config.jwtSecret === 'dev-only-insecure-secret-change-me') {
  console.warn(
    '[procrm-backend] WARNING: using the default JWT_SECRET. Set a real secret in backend/.env before deploying.'
  );
}
