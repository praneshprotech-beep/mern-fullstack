import jwt from 'jsonwebtoken'

const socketAuth = (socket, next) => {
    try {
        const cookieHeader = socket.handshake.headers.cookie || "";
        const tokenCookie = cookieHeader
            .split(";")
            .map((item) => item.trim())
            .find((item) => item.startsWith("token="));

        if (!tokenCookie) {
            return next(new Error("Authentication error"));
        }

        const token = decodeURIComponent(tokenCookie.slice("token=".length));
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        socket.user = decoded;
        next();
    } catch (error) {
        return next(error);
    }
}
export default socketAuth;

