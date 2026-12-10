
    import express from "express";
    import helmet from "helmet";
    import errorHandler from "./middleware/errorHandler.js";
    import studentRouter from "./route/studentRouter.js";
    import cookieParser from "cookie-parser";
    import cors from "cors";
    import aiRouter from "./route/aiRouter.js";
    import clientOrigin from "./config/clientOrigin.js";

    
    const app = express();
    app.use(cors({
        origin: clientOrigin,
        credentials:true
    }));
    
    //readb json dta from request body
    app.use(express.json());

    //aiRouter 
    app.use("/api/ai",aiRouter)

    // Read cookies from request headers
    app.use(cookieParser());
    
    //add security headers
    app.use(helmet());
    app.use("/api/students",studentRouter)

    //simple api endpoint
    app.get("/api/student",(req,res)=> {
        res.json({
            message: "Student API Routes"
        })
    })
    app.get("/api/test",(req, res,next)=>{
        next(new Error("Demo Erro"))
    })
    app.get("/health", (req, res) => {
        res.status(200).json({
            success: true,
            message: "Backend is running"
        });
    });

    app.use(errorHandler)
    export default app;
    
    
    
