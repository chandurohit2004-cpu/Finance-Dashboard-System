import { Router } from 'express';
import * as dashboardController from '../controllers/dashboard.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';
import { requireRole } from '../middlewares/rbac.middleware.js';

const router = Router();

// Dashboard is accessible by ALL roles (VIEWER, ANALYST, ADMIN)
router.use(authMiddleware);
router.use(requireRole(['VIEWER', 'ANALYST', 'ADMIN']));

router.get('/summary', dashboardController.getSummary);
router.get('/category-totals', dashboardController.getCategoryTotals);
router.get('/recent-activity', dashboardController.getRecentActivity);
router.get('/trends', dashboardController.getTrends);

export default router;
