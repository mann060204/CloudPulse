import mongoose from 'mongoose'

const connectionStates = ['disconnected', 'connected', 'connecting', 'disconnecting']

export function getHealth(_request, response) {
  const database = {
    state: connectionStates[mongoose.connection.readyState] ?? 'unknown',
  }

  response.json({
    success: true,
    status: 'ok',
    timestamp: new Date().toISOString(),
    database,
  })
}
