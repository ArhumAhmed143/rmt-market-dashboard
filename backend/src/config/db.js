import mongoose from 'mongoose';

let isConnected = false;

export const connectDB = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/rmt_market_intelligence';

  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 2500, // Fail fast if local Mongo isn't active
    });

    isConnected = true;
    console.log(`[MongoDB] Connected: ${conn.connection.host}/${conn.connection.name}`);
    return true;
  } catch (error) {
    isConnected = false;
    console.warn(`[MongoDB] Connection failed: ${error.message}.`);
    console.log('[MongoDB] Running in Resilient Fallback Mode (serving from data.json).');
    return false;
  }
};

export const getIsConnected = () => isConnected;
