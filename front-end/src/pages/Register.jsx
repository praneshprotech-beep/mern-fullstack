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
    const [errorMessage, setErrorMessage] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMessage("");
        setIsSubmitting(true);

        try{
            await registerStudent(form);
            alert("Registration successful");
        }catch (error) {
            setErrorMessage(
                error.response?.data?.message ||
                (error.request
                    ? "Could not reach the server. Make sure the backend is running on port 5000."
                    : error.message) ||
                "Registration failed"
            );
        } finally {
            setIsSubmitting(false);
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

                <input name="age" type="number" min="18" max="50" placeholder="Age (18-50)" value={form.age}
                onChange={handleChange} required />

                <input name="password" type="password" placeholder="Password" value={form.password}
                onChange={handleChange} required />

                <button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? "Registering..." : "Register"}
                </button>
            </form>
            {errorMessage && <p role="alert">{errorMessage}</p>}
        </div>
    )
};

export default Register;

