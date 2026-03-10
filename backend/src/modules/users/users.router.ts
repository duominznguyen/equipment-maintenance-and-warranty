import { Router } from 'express'
import * as UsersController from './users.controller.js'
import { authMiddleware } from '../../middlewares/auth.middleware.js'
import { roleMiddleware } from '../../middlewares/role.middleware.js'

const router = Router()

router.get('/', authMiddleware, roleMiddleware('admin'), UsersController.getAll)
router.get('/:id', authMiddleware, roleMiddleware('admin'), UsersController.getById)
router.post('/', authMiddleware, roleMiddleware('admin'), UsersController.create)
router.put('/:id', authMiddleware, roleMiddleware('admin'), UsersController.update)
router.patch('/:id/toggle-active', authMiddleware, roleMiddleware('admin'), UsersController.toggleActive)

export default router