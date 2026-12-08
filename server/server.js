import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { env } from './config/env.js';
import { verifyMailer } from './config/mailer.js';
import contactRoutes from './routes/contact.js';
import healthRoutes from './routes/health.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();

app.set('trust proxy', 1); // correct client IPs behind Render/Railway/Nginx for rate limiting
app.disable('x-powered-by');

app.use(
  helmet({
    contentSecurityPolicy: {
      useDefaults: true,
      directives: {
        'img-src': ["'self'", 'data:'],
        'style-src': ["'self'", "'unsafe-inline'"],
        'script-src': ["'self'", "'unsafe-inline'"],
      },
    },
    crossOriginEmbedderPolicy: false,
  }),
);
// CORS only guards the API. Same-origin requests (site and API served together),
// requests without an Origin header (curl, health checks) and whitelisted origins are allowed.
const corsForApi = cors((req, cb) => {
  const origin = req.get('origin');
  const self = `${req.protocol}://${req.get('host')}`;
  const allowed = !origin || origin === self || env.corsOrigins.includes(origin);
  if (!allowed) return cb(Object.assign(new Error('Origin not allowed by CORS'), { status: 403 }));
  cb(null, { origin: true, methods: ['GET', 'POST'] });
});
app.use('/api', corsForApi);
app.use(express.json({ limit: '20kb' }));

app.use('/api/health', healthRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api', notFound);

// Serve the built React app in production (single deployable)
const clientDist = path.resolve(__dirname, '../client/dist');
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist, { maxAge: '7d', index: false, setHeaders(res, p) {
    if (p.endsWith('.html')) res.setHeader('Cache-Control', 'no-cache');
  } }));
  app.get(/^(?!\/api).*/, (req, res) => res.sendFile(path.join(clientDist, 'index.html')));
}

app.use(errorHandler);

const server = app.listen(env.port, (err) => {
  if (err) return; // handled by the 'error' listener below
  console.log(`[server] OBSIDIAN OPS API listening on http://localhost:${env.port} (${env.nodeEnv})`);
  verifyMailer();
});
server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`[server] Port ${env.port} is already in use. Set a different PORT in server/.env.`);
  } else {
    console.error('[server] Failed to start:', err);
  }
  process.exit(1);
});
