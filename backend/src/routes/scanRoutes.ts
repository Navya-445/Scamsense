
import { Router } from 'express'
import { scanMessage } from '../controllers/messageScanController'
import { scanEmail } from '../controllers/emailScanController'
import { aiAnalysisController } from '../controllers/aiAnalysisController'

const router = Router()

// Message scanning route
router.post('/message', scanMessage)

// Email scanning route
router.post('/email', scanEmail)

// Gemini AI analysis route
router.post('/analyze', aiAnalysisController)

export default router
