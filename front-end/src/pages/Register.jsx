import { useState } from "react";
import { registerStudent } from "../services/StudentApi";

function Register() {

    const [form, setForm] = useState({
        name: "",
        email: "",
        department: "",
        age: "",
        password: ""
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try{
            await registerStudent(form);
            alert("Registration successful");
        }catch (error) {
            alert(error.response?.data?.message || "Registration failed");
        }
    };

    return (
        <div>
            <h2>Student Registration</h2>

            <form onSubmit={handleSubmit}>

                <input name="name" placeholder="Name" value={form.name}
                onChange={handleChange} required />

                <input name="email" type="email" placeholder="Email" value={form.email}
                onChange={handleChange} required />

                <input name="department" placeholder="Department" value={form.department}
                onChange={handleChange} required />

                <input name="age" type="number" placeholder="Age" value={form.age}
                onChange={handleChange} required />

                <input name="password" type="password" placeholder="Password" value={form.password}
                onChange={handleChange} required />

                <button type="submit">Register</button>
            </form>
        </div>
    )
};

export default Register;

