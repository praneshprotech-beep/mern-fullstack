import express from "express";
import { getStudents, addStudent, getIdStudent, updateStudent, deleteStudent } 
from "../controller/studentController.js ";
import validateSchema from "../middleware/validateSchema";

const router = express.Router();
router.get("/", getStudents);
router.post("/", validateSchema,addStudent);
router.get("/:id", getIdStudent);
router.put("/:id", validateSchema,updateStudent);
router.delete("/:id", deleteStudent);



export default router;