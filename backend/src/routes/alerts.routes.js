import { optionalAuth } from '../middleware/optionalAuth.js';
import { requireAuth } from '../middleware/requireAuth.js';
import { Router } from 'express';

import {
  createAlert,
  deleteAlert,
  getAlerts,
  getAlertById,
  updateAlert,
} from '../controllers/alerts.controller.js';

const router = Router();

router.get('/', optionalAuth, getAlerts);
router.post('/', requireAuth, createAlert);
router.get('/:id', optionalAuth, getAlertById);
router.put('/:id', requireAuth, updateAlert);
router.delete('/:id', requireAuth, deleteAlert);

export default router;