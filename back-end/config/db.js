
import mongoose from "mongoose";
 async function connectDB() {
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB Altas connected successfully");
    } catch (error) {
        console.error("Database connection failed");
        console.log(error.message);

        process.exit(1);

    }
 }

 export default connectDB;