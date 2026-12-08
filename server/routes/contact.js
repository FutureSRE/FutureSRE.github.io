import { Router } from 'express';
import { sendContact } from '../controllers/contactController.js';
import { validateContact } from '../middleware/validateContact.js';
import { contactLimiter } from '../middleware/rateLimiter.js';

const router = Router();

router.post('/', contactLimiter, validateContact, sendContact);

export default router;
