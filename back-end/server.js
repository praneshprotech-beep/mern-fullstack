
import dns from "node:dns";

dns.setServers(["8.8.8.8","8.8.4.4"]);
import dotenv from "dotenv";
dotenv.config();
import connectDB from "./config/db.js";
import app from "./app.js";
const PORT = process.env.PORT;
const startServer = async () => {
    
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);

    });
};
startServer();

