import express from "express";
import { getAllStudents, addStudent, getStudentById, updateStudentById,
     deleteStudent,
     registerStudent, getStudentProfile ,
     loginStudent } from "../controllers/studentController.js";
import upload from "../middleware/upload.js";
import validateSchema from "../middleware/validateSchema.js";
import authMiddleware from "../middleware/authMiddleware.js";


 

const router = express.Router();
router.get("/", getAllStudents);
router.post("/", upload.single("file"), validateSchema, addStudent);
router.post("/register", registerStudent);
router.post("/login", loginStudent);
router.get("/profile",authMiddleware,getStudentProfile);
router.get("/:id", getStudentById);
router.put("/:id", validateSchema, updateStudentById);
router.delete("/:id", deleteStudent);
// router.post("/upload", upload.single("file"), (req, res) => {
//     if (!req.file) {
//         return res.status(400).json({ message: "No file uploaded" });
//     }else{
//         return res.status(200).json({ message: "File uploaded successfully",
//             file: req.file }); 
//     }
    
// })

export default router;

