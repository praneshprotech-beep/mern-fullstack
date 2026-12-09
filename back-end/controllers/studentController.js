import Student from "../model/Student.js";
import bcrypt from "bcrypt";
import { uploadToCloudinary } from "../utils/uploadToCloudinary.js";
import jwt from "jsonwebtoken";
import logger from "../utils/logger.js";

const authCookieOptions = () => ({
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/"
});

export const getAllStudents = async (req, res, next) => {
    try {const students = await Student.find();
        res.status(200).json(students);
        logger.info(`Student fetched successfully`);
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
            password: await bcrypt.hash(req.body.password, 10),
            imageUrl: imageUrl,
            imagePublicId: imagePublicId
        });
        if (!student) {
            return res.status(400).json({ message: "Failed to create student" });
        } else {
            return res.status(201).json({ message: "Student created successfully", student });
                logger.info(`Student created successfully: ${student._id}`);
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
            logger.info(`Student updated successfully: ${student._id}`);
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
        logger.info(`Student deleted successfully: ${student._id}`);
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
        // covert plain password to hash
        const hashedPassword = await bcrypt.hash(password, 10);
        // save student in mongoDB
        const student = await Student.create({
            name: name.trim(),
            email: email.trim().toLowerCase(),
            department: department.trim(),
            age: numericAge,
            password: hashedPassword,
            role: "admin"
        });
        logger.info(`Student registered successfully: ${student._id}`);
        return res.status(201).json({ message: "Registration successful" });
    }catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({ message: "Email is already registered" });
        }
        next(error);
    }
};
//Student Login
export const loginStudent=async(req,res)=>{
  try{
    const student=await Student.findOne({
      email:req.body.email
    }).select("+password");
  
  if(!student)
  {
    return res.status(404).json({
      message:"Student not found"
    });
  }
  const  isMatch=await bcrypt.compare(
    req.body.password,
    student.password
  );
  if(!isMatch)
  {
    return res.status(401).json({
      message:"Invalid password"
    });
  }
  //Record successful login
  logger.info("Student logged in", {
    studentId: student
  })


  //create JWT token
  const token=jwt.sign(
    {id:student._id,
    name:student.name,
    role: student.role},
    process.env.JWT_SECRET,
    {expiresIn:"1d"}
  );
  //stores iin httponly cookie
  res.cookie("token",token,
  {
    httpOnly: true,
    secure: true,
    sameSite: "none",
    maxAge:24*60*60*1000
  });
  res.json({
    success:true,
    message:"Login successful"
  });
      logger.info(`Student logged in successfully: ${student._id}`);
}
catch(error)
{
  console.log("Login error:",error.message?.data);
  alert(error.response?.data?.message||"Login failed");
}
};

export const logoutStudent = (req, res) => {
  res.clearCookie("token", authCookieOptions());
  res.status(200).json({
    success: true,
    message: "Logout successful"
  });
};

//Get student profile
export const getStudentProfile=async(req,res)=>{
  try{
    const student=await Student.findById(req.user.id).select("-password");
    res.json({
      sucess:true,
      student
    });
        logger.info(`Student viewed profile successfully: ${student._id}`);
  } catch(error){
    res.status(500).json({

      message:error.message
    });
  }
};
