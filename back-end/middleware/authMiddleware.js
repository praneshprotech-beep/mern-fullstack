import jwt from "jsonwebtoken";

const authMiddleware = (req, res, next) => {
    //read cookie.token from browser side
    const token = req.cookies.token;
    if(!token) {
        return res.status(401).json({ message: "Please login first"});
    }
    try{
        // verify JWT token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        //store the verified student information for downstream handlers
        req.user = decoded;
        next();
    }catch(error){
        res.status(401).json({
            message: "Invalid token"
        });
    }

};

export default authMiddleware;
