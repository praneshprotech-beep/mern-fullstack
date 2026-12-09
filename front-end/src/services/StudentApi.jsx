import axios from "axios";

const API_BASE_URL =`${import.meta.env.VITE_API_URL} /api/students`;
const API_URL = `${API_BASE_URL}/students`;
const requestConfig = { withCredentials: true };


//GET ALL students
export const getAllStudents = async () => {
    const response = await axios.get(API_URL, requestConfig);
    return response.data;
};

// POST Add student
export const addStudent = async (student) => {
    const response = await axios.post(API_URL, student, requestConfig);
    return response.data;
};

// PUT Update student
export const updateStudent = async (id, student) => {
    const response = await axios.put(`${API_URL}/${id}`, student, requestConfig);
    return response.data;
};

//DELETE - delete student
export const deleteStudent = async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`, requestConfig);
    return response.data;
};

export const getStudentById = async (id) => {
    const response = await axios.get(`${API_URL}/${id}`, requestConfig);
    return response.data;
};

export const registerStudent = async (student) =>{
    const response = await axios.post(`${API_URL}/register`, student,{ withCredentials: true});
    return response.data;
}
export const loginStudent = async (student) => {
    const response = await axios.post(`${API_URL}/login`, student,{ withCredentials: true});
    return response.data;

};
export const logoutStudent = async () => {
    const response = await axios.post(`${API_URL}/logout`, {}, requestConfig);
    return response.data;
};
//Get student profile
export const getProfile = async () => {
    const response = await axios.get(`${API_URL}/profile`, requestConfig);
    return response.data;
}
export const askAi=async(question)=>{
    try{const response=await axios.post(`${API_BASE_URL}/ai/ask`,{question})
        return response.data}
    catch(error) {throw new Error(error.response?.data?.message || "Cannot get AI response", { cause: error })
}}



