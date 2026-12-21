import mongoose from 'mongoose'

export async function connectDatabase() {
  const uri = process.env.MONGODB_URI

  if (!uri) {
    console.warn('MONGODB_URI is not set; starting without a database connection.')
    return
  }

  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 })
    console.log('MongoDB connected.')
  } catch (error) {
    console.error(`MongoDB connection failed: ${error.message}`)
  }
}
