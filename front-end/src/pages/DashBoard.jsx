import { useEffect, useState } from "react";
import StudentForm from "../components/StudentForm";
import StudentDetails from "../components/StudentDetails";

function Dashboard() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    document.title = `Student Dashboard (${students.length})`;
  }, [students.length]);

  const addStudent = (student) => {
    setStudents((currentStudents) => [
      ...currentStudents,
      { ...student, id: crypto.randomUUID() },
    ]);
  };

  return (
    <section className="w-full min-w-0 md:w-[28rem] md:shrink-0">
      <h1 className="mb-4 text-2xl font-bold">Dashboard</h1>
      <p className="mb-4">Students count: {students.length}</p>
      <StudentForm addOn={addStudent} />
      <div className="mt-5 space-y-3">
        {students.map((student) => (
          <StudentDetails key={student.id} {...student} />
        ))}
      </div>
    </section>
  );
}

export default Dashboard;
