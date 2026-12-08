import rateLimit from 'express-rate-limit';
import { env } from '../config/env.js';

export const contactLimiter = rateLimit({
  windowMs: env.rateLimit.windowMs,
  limit: env.rateLimit.max,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { success: false, message: 'Too many messages from this address. Please try again in a few minutes.' },
});
