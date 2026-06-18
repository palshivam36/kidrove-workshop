import { Router } from 'express'
import { validateEnquiry } from '../middleware/validateEnquiry'
import { createEnquiry } from '../controllers/enquiry.controller'

const router = Router()

// POST /api/enquiry
router.post('/enquiry', validateEnquiry, createEnquiry)

export default router
