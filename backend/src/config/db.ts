import mongoose from 'mongoose'

/**
 * MongoDB is optional for this assignment. If MONGODB_URI is not set, or the
 * connection fails, the server logs a warning and keeps running — the
 * /api/enquiry endpoint falls back to logging submissions instead of
 * persisting them. This avoids the whole API going down over a DB outage.
 */
export async function connectDB(): Promise<void> {
  const uri = process.env.MONGODB_URI

  if (!uri) {
    console.warn('[db] MONGODB_URI not set — running without persistence.')
    return
  }

  try {
    await mongoose.connect(uri)
    console.log('[db] Connected to MongoDB.')
  } catch (error) {
    console.warn(
      '[db] Could not connect to MongoDB — running without persistence.',
      error instanceof Error ? error.message : error,
    )
  }
}

export function isDBConnected(): boolean {
  return mongoose.connection.readyState === 1
}
