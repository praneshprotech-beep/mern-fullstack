import { useEffect, useState } from "react";
import StudentForm from "../components/StudentForm";
import StudentDetails from "../components/StudentDetails";
import socket from "../services/socket.js";
function Dashboard() {
//   const [students, setStudents] = useState([]);

//   useEffect(() => {
//     document.title = `Student Dashboard (${students.length})`;
//   }, [students.length]);

//   const addStudent = (student) => {
//     setStudents((currentStudents) => [
//       ...currentStudents,
//       { ...student, id: crypto.randomUUID() },
//     ]);
//   };

//   return (
//     <section className="w-full min-w-0 md:w-[28rem] md:shrink-0">
//       <h1 className="mb-4 text-2xl font-bold">Dashboard</h1>
//       <p className="mb-4">Students count: {students.length}</p>
//       <StudentForm addOn={addStudent} />
//       <div className="mt-5 space-y-3">
//         {students.map((student) => (
//           <StudentDetails key={student.id} {...student} />
//         ))}
//       </div>
//     </section>
//   );
// useEffect(() => {
//   console.log("Socket object:", socket);
//   console.log("Current Socket ID:", socket.id);

//   socket.on("connect", () => {
//     console.log("Connected to server with ID:", socket.id);
//   });

//   socket.on("connect_error", (error) => {
//     console.error("Connection error:", error.message);
//   });

//   return () => {
//     socket.off("connect");
//     socket.off("connect_error");
//   };
// },[]);

return (
  <div>
    <h1>Student Dashboard</h1>
    <p>Welcome to Student Management System!</p>
    <p>Check the browser console for Socket.IO connection</p>
  </div>
);
}
export default Dashboard;
