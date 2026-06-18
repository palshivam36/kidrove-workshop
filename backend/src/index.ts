import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { connectDB } from './config/db'
import enquiryRoutes from './routes/enquiry.routes'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || 'http://localhost:5173'

app.use(cors({ origin: CLIENT_ORIGIN }))
app.use(express.json())

app.get('/api/health', (_req, res) => {
  res.json({ success: true, message: 'API is running.' })
})

app.use('/api', enquiryRoutes)

// Fallback for unmatched routes
app.use((_req, res) => {
  res.status(404).json({ success: false, message: 'Route not found.' })
})

async function start() {
  await connectDB()
  app.listen(PORT, () => {
    console.log(`[server] Listening on http://localhost:${PORT}`)
  })
}

start()
