import express from 'express'
import cors from 'cors'
import scanRoutes from './routes/scanRoutes'

const app = express()

// Middleware
app.use(cors({
  origin: 'http://localhost:5173'
}))

app.use(express.json())
app.use('/api/scan', scanRoutes)

// Test API endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Fraud Shield AI backend is running!'
  })
})

export default app