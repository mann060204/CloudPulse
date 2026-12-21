import express from 'express'
import cors from 'cors'
import healthRoutes from './routes/health.routes.js'
import { errorHandler } from './middleware/error-handler.js'
import { notFound } from './middleware/not-found.js'

const app = express()

app.use(cors({ origin: process.env.CORS_ORIGIN || false }))
app.use(express.json())
app.use('/api/health', healthRoutes)
app.use(notFound)
app.use(errorHandler)

export default app
