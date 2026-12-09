
import dns from "node:dns";
import mongoose from "mongoose";

async function connectDB() {
    dns.setDefaultResultOrder("ipv4first");

    if (!process.env.MONGO_URI) {
        throw new Error("MONGO_URI is not defined");
    }

    try {
        await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 15000,
        });
        console.log("MongoDB Atlas connected successfully");
    } catch (error) {
        console.error("Database connection failed");
        throw error;
    }
}

export default connectDB;