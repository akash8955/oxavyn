import mongoose from "mongoose";

let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

async function connectToDatabase() {
  const MONGODB_URI = process.env.MONGODB_URI;

  if (!MONGODB_URI) {
    throw new Error(
      "Please define the MONGODB_URI environment variable"
    );
  }
  if (cached.conn && mongoose.connection.readyState === 1) {
    return cached.conn;
  }

  const connectOnce = () => {
    const opts = {
      bufferCommands: false,
      maxPoolSize: 5,
      serverSelectionTimeoutMS: 30000,
    };

    return mongoose.connect(MONGODB_URI, opts).then((m) => m);
  };

  if (!cached.promise) {
    cached.promise = connectOnce();
  }

  try {
    cached.conn = await cached.promise;
  } catch (e) {
    cached.promise = null;
    cached.conn = null;
    // Retry once on transient Atlas network resets
    cached.promise = connectOnce();
    try {
      cached.conn = await cached.promise;
    } catch (retryErr) {
      cached.promise = null;
      cached.conn = null;
      throw retryErr;
    }
  }

  return cached.conn;
}

export default connectToDatabase;
