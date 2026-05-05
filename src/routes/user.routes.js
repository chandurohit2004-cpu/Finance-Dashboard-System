import { Router } from 'express';
import * as userController from '../controllers/user.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';
import { requireRole } from '../middlewares/rbac.middleware.js';
import { validate } from '../middlewares/validate.middleware.js';
import { UserSchema, UserStatusSchema } from '../schemas/user.schema.js';

const router = Router();

// Only ADMIN can manage users
router.use(authMiddleware);
router.use(requireRole(['ADMIN']));

router.get('/', userController.getAllUsers);
router.get('/:id', userController.getUserById);
router.post('/', validate(UserSchema), userController.createUser);
router.put('/:id/status', validate(UserStatusSchema), userController.updateUserStatus);

export default router;
