import axios from "axios";

const API_BASE_URL = "http://localhost:5000/api";
const API_URL = `${API_BASE_URL}/students`;


//GET ALL students
export const getAllStudents = async () => {
    const response = await axios.get(API_URL);
    return response.data;
};

// POST Add student
export const addStudent = async (student) => {
    const response = await axios.post(API_URL, student);
    return response.data;
};

// PUT Update student
export const updateStudent = async (id, student) => {
    const response = await axios.put(`${API_URL}/${id}`, student);
    return response.data;
};

//DELETE - delete student
export const deleteStudent = async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
};

export const registerStudent = async (student) =>{
    const response = await axios.post(`${API_URL}/register`, student);
    return response.data;
}
export const loginStudent = async (student) => {
    const response = await axios.post(`${API_URL}/login`, student,{ withCredentials: true});
    return response.data;

};
//Get student profile
export const getProfile = async () => {
    const response = await axios.get(`${API_URL}/profile`, { withCredentials: true});
    return response.data;
}
export const askAi=async(question)=>{
    try{const response=await axios.post(`${API_BASE_URL}/ai/ask`,{question})
        return response.data}
    catch(error) {throw new Error(error.response?.data?.message || "Cannot get AI response")}}



