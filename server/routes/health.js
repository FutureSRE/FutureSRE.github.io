import { Router } from 'express';
import { smtpConfigured } from '../config/env.js';

const router = Router();

router.get('/', (req, res) => {
  res.json({ status: 'ok', uptime: Math.round(process.uptime()), mail: smtpConfigured ? 'configured' : 'dev-log', time: new Date().toISOString() });
});

export default router;
