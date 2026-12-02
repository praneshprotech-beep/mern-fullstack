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
        required:true
    },
    password: {
        type: String
    },
    role: {
        type: String,
        enum: ['student', 'admin'],
        default: "student"
    },
    imageUrl:{
        type:String,
        default:""
    },
    imagePublicId: {
        type: String,
        default: ""
    }
})
const Student=mongoose.model("Student",studentSchema);
export default Student;