import { jwt } from '../utils/jwt.js';
import { ApiError } from '../utils/http.js';
import { db } from '../db.js';

const getUserStmt = db.prepare(
  'SELECT id, name, email, role, phone, job_title, timezone, bio, created_at FROM users WHERE id = ?'
);

/**
 * Reads the Authorization: Bearer <token> header, verifies it, and
 * returns the fresh user record from the database (so a deleted/changed
 * user can't keep using an old token). Throws ApiError(401) if anything
 * is missing or invalid.
 */
export function requireAuth(req) {
  const header = req.headers['authorization'] || '';
  const [scheme, token] = header.split(' ');

  if (scheme !== 'Bearer' || !token) {
    throw new ApiError(401, 'Missing or invalid Authorization header');
  }

  const payload = jwt.verify(token);
  if (!payload || !payload.sub) {
    throw new ApiError(401, 'Invalid or expired token');
  }

  const user = getUserStmt.get(payload.sub);
  if (!user) {
    throw new ApiError(401, 'User no longer exists');
  }

  return toPublicUser(user);
}

export function toPublicUser(row) {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    role: row.role,
    phone: row.phone || '',
    jobTitle: row.job_title || '',
    timezone: row.timezone || '',
    bio: row.bio || '',
    createdAt: row.created_at,
  };
}
