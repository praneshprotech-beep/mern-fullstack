import { io } from "socket.io-client";
import API_ORIGIN from "./apiConfig";

// Connect React to backend
const socket = io(API_ORIGIN || undefined, {
  withCredentials: true,
  autoConnect: false
});

socket.on("connect", () => {
      console.log("Connected to server with ID:", socket.id);
    });
  
    socket.on("connect_error", (error) => {
      console.error("Connection error:", error.message);
    });
export default socket;
