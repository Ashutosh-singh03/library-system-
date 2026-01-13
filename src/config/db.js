import mongoose from 'mongoose';

export const connectDB=async ()=>{
    try {
        mongoose.connect(process.env.MONGO_URL);
        console.log("Database connected succesfully!")
    } catch (error) {
        console.log(`Databse connection failed ${error}`);
        process.exit(1);
    }
}