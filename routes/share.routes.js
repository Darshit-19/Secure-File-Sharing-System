import express from 'express'
import { accessShareLink, createShareLink } from '../controllers/share.controller.js'
import { isAuthenticated } from '../middleware/auth.middleware.js'

const router = express.Router()

router.post('/:fileId', isAuthenticated, createShareLink)
router.post('/:shareId', accessShareLink)

export default router