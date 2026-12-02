import express from "express";
import { getAllStudents, addStudent, getStudentById, updateStudentById,registerStudent, deleteStudent } 
from "../controller/studentController.js";
import upload from "../middleware/upload.js";
import validateSchema from "../middleware/validateSchema.js";
 

const router = express.Router();
router.get("/", getAllStudents);
router.post("/", upload.single("file"), validateSchema, addStudent);
router.get("/:id", getStudentById);
router.put("/:id", validateSchema, updateStudentById);
router.delete("/:id", deleteStudent);
router.post("/register", registerStudent);
// router.post("/upload", upload.single("file"), (req, res) => {
//     if (!req.file) {
//         return res.status(400).json({ message: "No file uploaded" });
//     }else{
//         return res.status(200).json({ message: "File uploaded successfully",
//             file: req.file }); 
//     }
    
// })

export default router;

