import dotenv from 'dotenv';
import mongoose from 'mongoose';
import app from './app.js';
import { connectDatabase } from './config/db.js';



const PORT = process.env.PORT || 4000;

connectDatabase().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}).catch(error => {
    console.error('Failed to connect to the database', error);
    process.exit(1);
});
