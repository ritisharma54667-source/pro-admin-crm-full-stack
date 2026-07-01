import { db } from '../db.js';
import { requireAuth } from '../middleware/auth.js';
import { ApiError, isNonEmptyString } from '../utils/http.js';

const listStmt = db.prepare('SELECT * FROM tasks WHERE user_id = ? ORDER BY created_at DESC');
const getStmt = db.prepare('SELECT * FROM tasks WHERE id = ? AND user_id = ?');
const insertStmt = db.prepare(`
  INSERT INTO tasks (user_id, title, due_date, priority, owner, status, related_to, notes)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?)
`);
const updateStmt = db.prepare(`
  UPDATE tasks SET title=?, due_date=?, priority=?, owner=?, status=?, related_to=?, notes=?, updated_at=datetime('now')
  WHERE id = ? AND user_id = ?
`);
const deleteStmt = db.prepare('DELETE FROM tasks WHERE id = ? AND user_id = ?');

function toTask(row) {
  return {
    id: row.id,
    title: row.title,
    dueDate: row.due_date || '',
    priority: row.priority,
    owner: row.owner || '',
    status: row.status,
    relatedTo: row.related_to || '',
    notes: row.notes || '',
    createdAt: row.created_at,
  };
}

export function registerTaskRoutes(router) {
  router.get('/api/tasks', async (req) => {
    const user = requireAuth(req);
    const rows = listStmt.all(user.id);
    return { status: 200, body: { tasks: rows.map(toTask) } };
  });

  router.post('/api/tasks', async (req) => {
    const user = requireAuth(req);
    const b = req.body || {};
    if (!isNonEmptyString(b.title)) throw new ApiError(400, 'Task title is required');

    const result = insertStmt.run(
      user.id,
      b.title.trim(),
      b.dueDate || '',
      b.priority || 'Medium',
      b.owner || user.name,
      b.status || 'Pending',
      b.relatedTo || '',
      b.notes || ''
    );
    const row = getStmt.get(result.lastInsertRowid, user.id);
    return { status: 201, body: { task: toTask(row) } };
  });

  router.put('/api/tasks/:id', async (req, params) => {
    const user = requireAuth(req);
    const existing = getStmt.get(params.id, user.id);
    if (!existing) throw new ApiError(404, 'Task not found');

    const b = req.body || {};
    const merged = { ...existing, ...b };
    updateStmt.run(
      merged.title,
      merged.dueDate ?? existing.due_date,
      merged.priority,
      merged.owner,
      merged.status,
      merged.relatedTo ?? existing.related_to,
      merged.notes,
      params.id,
      user.id
    );
    const row = getStmt.get(params.id, user.id);
    return { status: 200, body: { task: toTask(row) } };
  });

  router.delete('/api/tasks/:id', async (req, params) => {
    const user = requireAuth(req);
    const existing = getStmt.get(params.id, user.id);
    if (!existing) throw new ApiError(404, 'Task not found');
    deleteStmt.run(params.id, user.id);
    return { status: 200, body: { success: true } };
  });
}
