
    import express from "express";
    import helmet from "helmet";
    import errorHandler from "./middleware/errorHandler.js";
    import studentRouter from "./route/studentRouter.js";
    import cors from "cors";
    
    
    const app = express();
    app.use(cors({
        origin: "http://localhost:5173"
    }));
    
    //readb json dta from request body
    app.use(express.json());
    
    //add security headers
    app.use(helmet());
    app.use("/api/students",studentRouter)

    //simple api endpoint
    app.get("/api/student",(req,res)=> {
        res.json({
            "message": "Student API Routes"
        })
    })
    app.get("/api/test",(req,res,next)=>{
        next(new Error("Demo Erro"))
    })
    app.use(errorHandler)
    export default app;
    
    
    
