import { useState } from 'react';
import axios from 'axios';

const allowedDomains = 'https://jsonplaceholder.typicode.com';

const api = axios.create({
  baseURL: allowedDomains,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const url = new URL(config.url, config.baseURL);

  if (url.origin !== allowedDomains) {
    throw new Error('Request to unallowed domain');
  }

  return config;
});

export const Student = () => {

  const [students, setStudents] = useState([]);
  const [name, setname] = useState("");
  const [email, setemail] = useState("");
  const [id, setid] = useState("");

  // Update student
  const updatestudent = async (id) => {
    try {
      const response = await api.put(`/users/${id}`, {
        id: id,
        name: name,
        email: email
      });

      setStudents(students.map((student) =>
        student.id === Number(id)
          ? response.data
          : student
      ));

    } catch (error) {
      console.error("Error updating student:", error);
    }
  };

  // Get students
  const getstudents = async () => {
    try {
      const response = await api.get("/users");
      setStudents(response.data);
    } catch (error) {
      console.error("Error fetching students:", error);
    }
  };

  // Add students
  const addstudents = async () => {
    try {
      const response = await api.post("/users", {
        name: name,
        email: email
      });

      setStudents([...students, response.data]);

      setid("");
      setname("");
      setemail("");

    } catch (error) {
      console.error("Error adding student:", error);
    }
  };

  return (
    <div>
      <p className="font-bold p-2">Students data</p>

      <button className="font-bold p-2" onClick={getstudents}>
        Get Students
      </button>

      <br />

      <input className="border p-2 m-2"
        type="number"
        placeholder="Enter student ID"
        value={id}
        onChange={(e) => setid(e.target.value)}
      />

      <input className="border p-2 m-2"
        type="text"
        placeholder="Enter name"
        value={name}
        onChange={(e) => setname(e.target.value)}
      />

      <input className="border p-2 m-2"
        type="email"
        placeholder="Enter email"
        value={email}
        onChange={(e) => setemail(e.target.value)}
      />

      <button className="font-bold p-2 border p-2 m-2" onClick={addstudents}>
        Add Student
      </button>

      <button className="font-bold p-2 border p-2 m-2" onClick={() => updatestudent(id)}>
        Update Student
      </button>

      <ul className="flex flex-col gap-4 p-5 bg-gray-100">
        {students.map((student, index) => (
          <li key={index}>
            {student.id} - {student.name} - {student.email}
            <br/>
            <button className="font-bold p-2 border p-2 m-2" onClick={() => {
              setname(student.name)&&setemail(student.email)&&setid(student.id);
            }}>
              Edit
            </button>
            <button className="font-bold p-2 border p-2 m-2" onClick={() => {
                updatestudent(student.id)
              }}>
              Update
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Student;
