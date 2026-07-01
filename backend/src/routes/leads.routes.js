import { db } from '../db.js';
import { requireAuth } from '../middleware/auth.js';
import { ApiError, isNonEmptyString } from '../utils/http.js';

const listStmt = db.prepare('SELECT * FROM leads WHERE user_id = ? ORDER BY created_at DESC');
const getStmt = db.prepare('SELECT * FROM leads WHERE id = ? AND user_id = ?');
const insertStmt = db.prepare(`
  INSERT INTO leads (user_id, name, email, phone, company, status, priority, owner, source, value, tags, notes, created_at, last_contact)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
`);
const updateStmt = db.prepare(`
  UPDATE leads SET name=?, email=?, phone=?, company=?, status=?, priority=?, owner=?, source=?, value=?, tags=?, notes=?, last_contact=?, updated_at=datetime('now')
  WHERE id = ? AND user_id = ?
`);
const deleteStmt = db.prepare('DELETE FROM leads WHERE id = ? AND user_id = ?');

function toLead(row) {
  return {
    id: row.id,
    name: row.name,
    email: row.email || '',
    phone: row.phone || '',
    company: row.company || '',
    status: row.status,
    priority: row.priority,
    owner: row.owner || '',
    source: row.source || '',
    value: row.value || 0,
    tags: (() => { try { return JSON.parse(row.tags || '[]'); } catch { return []; } })(),
    notes: row.notes || '',
    createdAt: row.created_at,
    lastContact: row.last_contact,
  };
}

export function registerLeadRoutes(router) {
  router.get('/api/leads', async (req) => {
    const user = requireAuth(req);
    const rows = listStmt.all(user.id);
    return { status: 200, body: { leads: rows.map(toLead) } };
  });

  router.post('/api/leads', async (req) => {
    const user = requireAuth(req);
    const b = req.body || {};
    if (!isNonEmptyString(b.name)) throw new ApiError(400, 'Lead name is required');

    const today = new Date().toISOString().split('T')[0];
    const result = insertStmt.run(
      user.id,
      b.name.trim(),
      b.email || '',
      b.phone || '',
      b.company || '',
      b.status || 'New',
      b.priority || 'Medium',
      b.owner || user.name,
      b.source || '',
      Number(b.value) || 0,
      JSON.stringify(b.tags || []),
      b.notes || '',
      today,
      today
    );
    const row = getStmt.get(result.lastInsertRowid, user.id);
    return { status: 201, body: { lead: toLead(row) } };
  });

  router.put('/api/leads/:id', async (req, params) => {
    const user = requireAuth(req);
    const existing = getStmt.get(params.id, user.id);
    if (!existing) throw new ApiError(404, 'Lead not found');

    const b = req.body || {};
    const merged = { ...existing, ...b };
    updateStmt.run(
      merged.name,
      merged.email,
      merged.phone,
      merged.company,
      merged.status,
      merged.priority,
      merged.owner,
      merged.source,
      Number(merged.value) || 0,
      JSON.stringify(b.tags ?? JSON.parse(existing.tags || '[]')),
      merged.notes,
      b.lastContact || existing.last_contact,
      params.id,
      user.id
    );
    const row = getStmt.get(params.id, user.id);
    return { status: 200, body: { lead: toLead(row) } };
  });

  router.delete('/api/leads/:id', async (req, params) => {
    const user = requireAuth(req);
    const existing = getStmt.get(params.id, user.id);
    if (!existing) throw new ApiError(404, 'Lead not found');
    deleteStmt.run(params.id, user.id);
    return { status: 200, body: { success: true } };
  });

  // Bulk delete — mirrors the frontend's deleteLeads(ids) call.
  router.post('/api/leads/bulk-delete', async (req) => {
    const user = requireAuth(req);
    const ids = Array.isArray(req.body?.ids) ? req.body.ids : [];
    const tx = db.prepare('DELETE FROM leads WHERE id = ? AND user_id = ?');
    for (const id of ids) tx.run(id, user.id);
    return { status: 200, body: { success: true, deleted: ids.length } };
  });
}
