import 'dotenv/config'
import app from './app.js'
import { connectDatabase } from './config/database.js'

const port = Number(process.env.PORT) || 5000

// Database availability must not prevent the API from starting.
void connectDatabase()

app.listen(port, () => {
  console.log(`CloudPulse API listening on port ${port}`)
})
