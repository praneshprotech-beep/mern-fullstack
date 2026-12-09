import express from "express";
import { getAllStudents, addStudent, getStudentById, updateStudentById,
     deleteStudent,
     registerStudent, getStudentProfile ,
     loginStudent, logoutStudent } from "../controllers/studentController.js";
import upload from "../middleware/upload.js";
import validateSchema from "../middleware/validateSchema.js";
import roleMiddleware from "../middleware/roleMiddleware.js";
import authMiddleware from "../middleware/authMiddleware.js";



 

const router = express.Router();
router.post("/register", registerStudent);
router.post("/login", loginStudent);
router.post("/logout", logoutStudent);
router.get("/profile", authMiddleware, getStudentProfile);

router.get("/", authMiddleware, roleMiddleware("admin", "student"), getAllStudents);
router.post(
    "/",
    authMiddleware,
    roleMiddleware("admin"),
    upload.single("file"),
    validateSchema,
    addStudent
);
router.get("/:id", authMiddleware, roleMiddleware("admin", "student"), getStudentById);
router.put("/:id", authMiddleware, roleMiddleware("admin", "student"), validateSchema, updateStudentById);
router.delete("/:id", authMiddleware, roleMiddleware("admin", "student"), deleteStudent);

export default router;

