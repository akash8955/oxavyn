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
  if (mongoose.connection.readyState === 1) {
    cached.conn = mongoose;
    return cached.conn;
  }

  if (mongoose.connection.readyState === 2) {
    try {
      await mongoose.connection.asPromise();
      if (mongoose.connection.readyState === 1) {
        cached.conn = mongoose;
        return cached.conn;
      }
    } catch {
      cached.promise = null;
      cached.conn = null;
    }
  }

  // Discard stale resolved promise if the socket disconnected or dropped
  if (mongoose.connection.readyState === 0 || mongoose.connection.readyState === 3) {
    cached.promise = null;
    cached.conn = null;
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
    if (mongoose.connection.readyState !== 1) {
      await mongoose.connection.asPromise();
    }
  } catch (e) {
    cached.promise = null;
    cached.conn = null;
    // Retry once on transient Atlas network resets
    cached.promise = connectOnce();
    try {
      cached.conn = await cached.promise;
      if (mongoose.connection.readyState !== 1) {
        await mongoose.connection.asPromise();
      }
    } catch (retryErr) {
      cached.promise = null;
      cached.conn = null;
      throw retryErr;
    }
  }

  return cached.conn;
}

export default connectToDatabase;
