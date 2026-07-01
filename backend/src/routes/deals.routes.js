import { db } from '../db.js';
import { requireAuth } from '../middleware/auth.js';
import { ApiError, isNonEmptyString } from '../utils/http.js';

const listStmt = db.prepare('SELECT * FROM deals WHERE user_id = ? ORDER BY created_at DESC');
const getStmt = db.prepare('SELECT * FROM deals WHERE id = ? AND user_id = ?');
const insertStmt = db.prepare(`
  INSERT INTO deals (user_id, title, company, contact, stage, value, owner, probability, expected_close_date, close_date)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
`);
const updateStmt = db.prepare(`
  UPDATE deals SET title=?, company=?, contact=?, stage=?, value=?, owner=?, probability=?, expected_close_date=?, close_date=?, updated_at=datetime('now')
  WHERE id = ? AND user_id = ?
`);
const deleteStmt = db.prepare('DELETE FROM deals WHERE id = ? AND user_id = ?');

function toDeal(row) {
  return {
    id: row.id,
    title: row.title,
    company: row.company || '',
    contact: row.contact || '',
    stage: row.stage,
    value: row.value || 0,
    owner: row.owner || '',
    probability: row.probability ?? null,
    expectedCloseDate: row.expected_close_date || '',
    closeDate: row.close_date || '',
    createdAt: row.created_at,
  };
}

export function registerDealRoutes(router) {
  router.get('/api/deals', async (req) => {
    const user = requireAuth(req);
    const rows = listStmt.all(user.id);
    return { status: 200, body: { deals: rows.map(toDeal) } };
  });

  router.post('/api/deals', async (req) => {
    const user = requireAuth(req);
    const b = req.body || {};
    if (!isNonEmptyString(b.title)) throw new ApiError(400, 'Deal title is required');

    const result = insertStmt.run(
      user.id,
      b.title.trim(),
      b.company || '',
      b.contact || '',
      b.stage || 'Lead',
      Number(b.value) || 0,
      b.owner || user.name,
      b.probability ?? null,
      b.expectedCloseDate || '',
      b.stage === 'Close' ? (b.closeDate || new Date().toISOString().split('T')[0]) : (b.closeDate || '')
    );
    const row = getStmt.get(result.lastInsertRowid, user.id);
    return { status: 201, body: { deal: toDeal(row) } };
  });

  router.put('/api/deals/:id', async (req, params) => {
    const user = requireAuth(req);
    const existing = getStmt.get(params.id, user.id);
    if (!existing) throw new ApiError(404, 'Deal not found');

    const b = req.body || {};
    const merged = { ...existing, ...b };
    // If a deal is being moved into "Close" for the first time, stamp a real close date.
    const closeDate =
      b.stage === 'Close' && existing.stage !== 'Close'
        ? new Date().toISOString().split('T')[0]
        : (b.closeDate ?? existing.close_date);

    updateStmt.run(
      merged.title,
      merged.company,
      merged.contact,
      merged.stage,
      Number(merged.value) || 0,
      merged.owner,
      merged.probability ?? existing.probability,
      merged.expectedCloseDate ?? existing.expected_close_date,
      closeDate,
      params.id,
      user.id
    );
    const row = getStmt.get(params.id, user.id);
    return { status: 200, body: { deal: toDeal(row) } };
  });

  router.delete('/api/deals/:id', async (req, params) => {
    const user = requireAuth(req);
    const existing = getStmt.get(params.id, user.id);
    if (!existing) throw new ApiError(404, 'Deal not found');
    deleteStmt.run(params.id, user.id);
    return { status: 200, body: { success: true } };
  });
}
