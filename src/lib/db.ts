import mongoose from "mongoose";



const MONGODB_URI=process.env.MONGODB_URI as string 
if(!MONGODB_URI){
      throw new Error('MONGODB_URI is not defined in the environment variables')
} 
const globalWithMongoose = globalThis as typeof globalThis & {
  _mongoose?: { conn: typeof mongoose | null; promise: Promise<typeof mongoose> | null };
}; 

const cached = (globalWithMongoose._mongoose ??= { conn: null, promise: null });

export async function connectDB() {
  if (cached.conn) return cached.conn;
  cached.promise ??= mongoose.connect(MONGODB_URI, { bufferCommands: false , dbName:"diaries"}).then((mongoose) => mongoose);
  cached.conn = await cached.promise;
  return cached.conn;
}