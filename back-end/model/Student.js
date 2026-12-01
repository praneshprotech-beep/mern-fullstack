import mongoose from "mongoose";
const studentSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true},
    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        trim:true},
    department:{
        type:String,
        required:true,
        },
    age:{
        type:Number,
        min:18,
        max:50,
        required:true},

})
const Student=mongoose.model("Student",studentSchema);
export default Student;