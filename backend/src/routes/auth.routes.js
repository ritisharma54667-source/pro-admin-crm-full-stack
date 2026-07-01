import { db } from '../db.js';
import { hashPassword, verifyPassword } from '../utils/password.js';
import { jwt } from '../utils/jwt.js';
import { ApiError, isNonEmptyString, isValidEmail } from '../utils/http.js';
import { requireAuth, toPublicUser } from '../middleware/auth.js';

const findByEmailStmt = db.prepare('SELECT * FROM users WHERE email = ?');
const findByIdStmt = db.prepare('SELECT * FROM users WHERE id = ?');
const insertUserStmt = db.prepare(
  `INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, 'Admin')`
);
const updateProfileStmt = db.prepare(
  `UPDATE users SET name = ?, email = ?, phone = ?, job_title = ?, timezone = ?, bio = ?, updated_at = datetime('now') WHERE id = ?`
);
const updatePasswordStmt = db.prepare(
  `UPDATE users SET password_hash = ?, updated_at = datetime('now') WHERE id = ?`
);

function issueToken(user) {
  return jwt.sign({ sub: user.id, email: user.email });
}

export function registerAuthRoutes(router) {
  // POST /api/auth/register — creates a REAL user, hashed password stored in SQLite.
  router.post('/api/auth/register', async (req, res) => {
    const { name, email, password } = req.body || {};

    if (!isNonEmptyString(name)) throw new ApiError(400, 'Name is required');
    if (!isValidEmail(email)) throw new ApiError(400, 'A valid email is required');
    if (!isNonEmptyString(password) || password.length < 8) {
      throw new ApiError(400, 'Password must be at least 8 characters');
    }

    const normalizedEmail = email.trim().toLowerCase();
    const existing = findByEmailStmt.get(normalizedEmail);
    if (existing) throw new ApiError(409, 'An account with this email already exists');

    const passwordHash = hashPassword(password);
    const result = insertUserStmt.run(name.trim(), normalizedEmail, passwordHash);
    const user = findByIdStmt.get(result.lastInsertRowid);
    const token = issueToken(user);

    return { status: 201, body: { user: toPublicUser(user), token } };
  });

  // POST /api/auth/login — REAL credential check against the stored hash.
  router.post('/api/auth/login', async (req, res) => {
    const { email, password } = req.body || {};
    if (!isValidEmail(email) || !isNonEmptyString(password)) {
      throw new ApiError(400, 'Email and password are required');
    }

    const normalizedEmail = email.trim().toLowerCase();
    const user = findByEmailStmt.get(normalizedEmail);

    // Same error for "no such user" and "wrong password" — don't leak
    // which one it was, that's a user-enumeration vector.
    if (!user || !verifyPassword(password, user.password_hash)) {
      throw new ApiError(401, 'Invalid email or password');
    }

    const token = issueToken(user);
    return { status: 200, body: { user: toPublicUser(user), token } };
  });

  // GET /api/auth/me — returns the current user for a valid token (used on app load).
  router.get('/api/auth/me', async (req) => {
    const user = requireAuth(req);
    return { status: 200, body: { user } };
  });

  // PUT /api/auth/profile — REAL persisted profile update.
  router.put('/api/auth/profile', async (req) => {
    const user = requireAuth(req);
    const { name, email, phone, jobTitle, timezone, bio } = req.body || {};

    const nextName = isNonEmptyString(name) ? name.trim() : user.name;
    const nextEmail = isValidEmail(email) ? email.trim().toLowerCase() : user.email;

    if (nextEmail !== user.email) {
      const taken = findByEmailStmt.get(nextEmail);
      if (taken && taken.id !== user.id) throw new ApiError(409, 'That email is already in use');
    }

    updateProfileStmt.run(
      nextName,
      nextEmail,
      phone ?? user.phone ?? '',
      jobTitle ?? user.jobTitle ?? '',
      timezone ?? user.timezone ?? '',
      bio ?? user.bio ?? '',
      user.id
    );

    const updated = findByIdStmt.get(user.id);
    return { status: 200, body: { user: toPublicUser(updated) } };
  });

  // POST /api/auth/change-password — REAL re-hash, requires the current password.
  router.post('/api/auth/change-password', async (req) => {
    const user = requireAuth(req);
    const { currentPassword, newPassword } = req.body || {};

    if (!isNonEmptyString(currentPassword) || !isNonEmptyString(newPassword)) {
      throw new ApiError(400, 'Current and new password are required');
    }
    if (newPassword.length < 8) throw new ApiError(400, 'New password must be at least 8 characters');

    const fullUser = findByIdStmt.get(user.id);
    if (!verifyPassword(currentPassword, fullUser.password_hash)) {
      throw new ApiError(401, 'Current password is incorrect');
    }

    updatePasswordStmt.run(hashPassword(newPassword), user.id);
    return { status: 200, body: { success: true } };
  });

  // POST /api/auth/logout — stateless JWTs need no server-side action beyond
  // confirming the request; the client discards its token. Kept for symmetry
  // and so a future move to refresh-token/session revocation is a drop-in.
  router.post('/api/auth/logout', async () => {
    return { status: 200, body: { success: true } };
  });
}
