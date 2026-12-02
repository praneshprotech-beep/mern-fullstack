import Student from "../model/Student.js";
import bcrypt from "bcrypt";
import { uploadToCloudinary } from "../utils/uploadToCloudinary.js";

export const getAllStudents = async (req, res, next) => {
    try {const students = await Student.find();
        res.status(200).json(students);
    } catch (error) {
        next(error);
    }
}

export const addStudent = async (req, res, next) => {
    try {
        let imageUrl = "";
        let imagePublicId = "";

        if (req.file) {
            const result = await uploadToCloudinary(req.file.buffer);
            imageUrl = result.secure_url;
            imagePublicId = result.public_id;
        }
        //save student in MongoDB 
        const student = await Student.create({
            name: req.body.name,
            email: req.body.email,
            department: req.body.department,
            age: req.body.age,
            imageUrl: imageUrl,
            imagePublicId: imagePublicId
        });
        if (!student) {
            return res.status(400).json({ message: "Failed to create student" });
        } else {
            return res.status(201).json({ message: "Student created successfully", student });
        }
    }catch (err) {
        res.status(500).json({ message: "Internal server error", error: err.message });
    }
}

export const getStudentById = async (req, res, next) => {
    try {const student = await Student.findById(req.params.id);
        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }
        res.status(200).json(student);
    } catch (error) {
        next(error);
    }
}

export const updateStudentById = async (req, res, next) => {
    try {const student = await Student.findByIdAndUpdate(req.params.id, req.body,{new:true,runvalidators:true});
        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }
        res.status(200).json(student);
    } catch (error) {
        next(error);
    }
}

export const deleteStudent = async (req, res, next) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);
        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }
        res.status(200).json({ message: "Student deleted successfully" });
    } catch (error) {
        next(error);
    }
}

//Register student
export const registerStudent = async (req, res, next) => {
    try {
        const { name, email, department, age, password } = req.body || {};
        const numericAge = Number(age);

        if (
            typeof name !== "string" ||
            typeof email !== "string" ||
            typeof department !== "string" ||
            typeof password !== "string" ||
            !name.trim() ||
            !email.trim() ||
            !department.trim() ||
            !password ||
            !Number.isFinite(numericAge) ||
            numericAge < 18 ||
            numericAge > 50
        ) {
            return res.status(400).json({ message: "Invalid registration details" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const student = await Student.create({
            name: name.trim(),
            email: email.trim().toLowerCase(),
            department: department.trim(),
            age: numericAge,
            password: hashedPassword,
            role: "student"
        });

        return res.status(201).json({ message: "Registration successful" });
    }catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({ message: "Email is already registered" });
        }
        next(error);
    }
};
