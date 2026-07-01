import { createServer } from 'node:http';
import { config } from './config.js';
import './db.js'; // ensures schema is created on boot
import { Router } from './router.js';
import { sendJson, sendError, ApiError } from './utils/http.js';
import { registerAuthRoutes } from './routes/auth.routes.js';
import { registerLeadRoutes } from './routes/leads.routes.js';
import { registerDealRoutes } from './routes/deals.routes.js';
import { registerTaskRoutes } from './routes/tasks.routes.js';

const router = new Router();
registerAuthRoutes(router);
registerLeadRoutes(router);
registerDealRoutes(router);
registerTaskRoutes(router);

router.get('/api/health', async () => ({ status: 200, body: { ok: true, time: new Date().toISOString() } }));

const MAX_BODY_BYTES = 2 * 1024 * 1024; // 2MB is plenty for this app's JSON payloads

function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        reject(new ApiError(413, 'Request body too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      if (chunks.length === 0) return resolve(undefined);
      const raw = Buffer.concat(chunks).toString('utf8');
      try {
        resolve(raw ? JSON.parse(raw) : undefined);
      } catch {
        reject(new ApiError(400, 'Invalid JSON body'));
      }
    });
    req.on('error', reject);
  });
}

function applyCors(req, res) {
  const requestOrigin = req.headers.origin;
  if (config.corsOrigin === '*') {
    res.setHeader('Access-Control-Allow-Origin', '*');
  } else {
    const allowed = config.corsOrigin.split(',').map((o) => o.trim());
    if (requestOrigin && allowed.includes(requestOrigin)) {
      res.setHeader('Access-Control-Allow-Origin', requestOrigin);
    }
  }
  res.setHeader('Vary', 'Origin');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.setHeader('Access-Control-Max-Age', '86400');
}

const server = createServer(async (req, res) => {
  applyCors(req, res);

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  const url = new URL(req.url, `http://${req.headers.host}`);
  const match = router.match(req.method, url.pathname);

  if (!match) {
    sendError(res, 404, 'Not found');
    return;
  }

  try {
    req.body = await readBody(req);
    const result = await match.handler(req, match.params);
    sendJson(res, result.status, result.body);
  } catch (err) {
    if (err instanceof ApiError) {
      sendError(res, err.status, err.message, err.details);
    } else {
      console.error('[procrm-backend] Unhandled error:', err);
      sendError(res, 500, 'Internal server error');
    }
  }
});

server.listen(config.port, () => {
  console.log(`[procrm-backend] API listening on http://localhost:${config.port}`);
  console.log(`[procrm-backend] CORS allowed origin: ${config.corsOrigin}`);
});
