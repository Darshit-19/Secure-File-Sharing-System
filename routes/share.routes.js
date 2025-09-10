import express from 'express'
import { accessShareLink, createShareLink } from '../controllers/share.controller.js'
import { isAuthenticated } from '../middleware/auth.middleware.js'

const router = express.Router()

router.post('/create/:fileId', isAuthenticated, createShareLink)
router.post('/access/:shareId', accessShareLink)

export default router