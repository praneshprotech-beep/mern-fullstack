import Student from "../model/Student.js";
//get all students
export const getStudents=async(req,res)=> {
    const students=await Student.find();
    res.json(students);

}
//add student
export const addStudent=async(req,res)=>{
    const student=await Student.insertOne(req.body);
    res.status(201).json(student);
}
//update student
export const getIdStudent=async(req,res)=>{
    const student=await Student.findById(req.params.id)
    if(!student){
        return res.status(404).json({
            "message" : "student not found"
        })
    }
    res.status(200).json(student);
}
//update student
export const updateStudent=async(req,res)=>{
    const student=await Student.findByIdAndUpadte(
        req.params.id,req.body
    )
    if(!student){
        res.status(404).json({
            "message" : "student not found"
        })
    }
    res.status(201).json(student);
}
//delete student
export const deleteStudent=async(req,res)=>{
    const student=await Student.findByIdAndDelete(
        req.params.id
    )
    if(!student){
        return res.status(404).json({
            "message" : "student not found"
        })
    }
    res.status(200).json({
        "message" : "deleted successfully"
    })
}











