import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/dt_electronics', {
      serverSelectionTimeoutMS: 2000
    });
    console.log(`[MongoDB] Connected: ${conn.connection.host}`);
    return true;
  } catch (error) {
    console.warn(`[MongoDB Warning] Could not connect to MongoDB (${error.message}). Running in resilient in-memory/hybrid fallback mode for instant demonstration.`);
    return false;
  }
};

export default connectDB;
