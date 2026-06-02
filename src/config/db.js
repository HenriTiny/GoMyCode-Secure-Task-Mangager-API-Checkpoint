import mongoose from 'mongoose';

export async function connectDatabase() {
    const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/secure-task-manager';
    mongoose.set('strictQuery', false);
    const conn = await mongoose.connect(uri, {
        useNewUrlParser: true,
        useUnifiedTopology: true
    });

    console.log(`MongoDB connected: ${conn.connection.host}`);
    return conn;
}
