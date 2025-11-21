import mongoose from 'mongoose';
import { env } from './env';

export const connectDatabase = async () => {
  try {
    // Set connection timeout to 5 seconds
    const connectionPromise = mongoose.connect(env.mongoUri, {
      autoCreate: true,
      serverSelectionTimeoutMS: 5000, // 5 second timeout
    });
    
    const timeoutPromise = new Promise((_, reject) => {
      setTimeout(() => reject(new Error('Connection timeout')), 5000);
    });
    
    await Promise.race([connectionPromise, timeoutPromise]);
    console.log('[database] MongoDB connected');
    return true;
  } catch (error) {
    console.error('[database] Mongo connection failed:', error instanceof Error ? error.message : error);
    console.warn('[database] Server will continue without database connection');
    console.warn('[database] To fix: Check your MongoDB connection string and IP whitelist in MongoDB Atlas');
    return false;
  }
};

