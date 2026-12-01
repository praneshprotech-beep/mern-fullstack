import express from "express";
import { getAllStudents, addStudent, getStudentById, updateStudentById, deleteStudent } 
from "../controller/StudentController.js";
import validateSchema from "../middleware/validateSchema.js";

const router = express.Router();
router.get("/", getAllStudents);
router.post("/", validateSchema,addStudent);
router.get("/:id", getStudentById);
router.put("/:id", validateSchema,updateStudentById);
router.delete("/:id", deleteStudent);



export default router;