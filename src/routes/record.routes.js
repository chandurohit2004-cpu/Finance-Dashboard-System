import { Router } from 'express';
import * as recordController from '../controllers/record.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';
import { requireRole } from '../middlewares/rbac.middleware.js';
import { validate } from '../middlewares/validate.middleware.js';
import { RecordCreateSchema, RecordUpdateSchema } from '../schemas/record.schema.js';

const router = Router();

// All record routes require authentication, but roles vary
router.use(authMiddleware);

// TRASH & RESTORE (Must be above /:id otherwise /deleted is caught as an ID)
router.get('/deleted', requireRole(['ADMIN']), recordController.getDeletedRecords);
router.put('/:id/restore', requireRole(['ADMIN']), recordController.restoreRecord);
router.delete('/:id/permanent', requireRole(['ADMIN']), recordController.permanentlyDeleteRecord);

// ANALYST and ADMIN can read records
router.get('/', requireRole(['ANALYST', 'ADMIN']), recordController.getAllRecords);
router.get('/:id', requireRole(['ANALYST', 'ADMIN']), recordController.getRecordById);

// ADMIN and ANALYST can create and update
router.post('/', requireRole(['ADMIN']), validate(RecordCreateSchema), recordController.createRecord);
router.put('/:id', requireRole(['ADMIN']), validate(RecordUpdateSchema), recordController.updateRecord);

router.delete('/:id', requireRole(['ADMIN']), recordController.deleteRecord);

export default router;
