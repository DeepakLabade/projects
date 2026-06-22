import mongoose from "mongoose";

export default async function connectDB() {
    try {
        console.log(process.env.MONGODB_URI)
        await mongoose.connect(process.env.MONGODB_URI!);
        console.log("database connected")
    } catch (error) {
        console.log(error)
    }
}