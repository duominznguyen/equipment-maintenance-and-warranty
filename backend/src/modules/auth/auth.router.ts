import { Router } from 'express'
import * as AuthController from './auth.controller.js'
import { authMiddleware } from '../../middlewares/auth.middleware.js'

const router = Router()

router.post('/login', AuthController.login)
router.get('/me', authMiddleware, AuthController.getMe)

export default router