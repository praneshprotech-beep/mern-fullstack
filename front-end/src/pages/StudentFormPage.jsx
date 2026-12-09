import { useEffect, useState } from "react";
import { useNavigate, useOutletContext, useParams } from "react-router-dom";
import StudentForm from "../components/StudentForm";
import { addStudent, getStudentById, updateStudent } from "../services/StudentApi";

export default function StudentFormPage() {
  const { id } = useParams();
  const editing = Boolean(id);
  const navigate = useNavigate();
  const { profile, onToast } = useOutletContext();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(editing);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!editing) return undefined;
    let active = true;
    getStudentById(id)
      .then((data) => { if (active) setStudent(data); })
      .catch((requestError) => { if (active) setError(requestError.response?.data?.message || "Student details could not be loaded."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [editing, id]);

  if (!editing && profile?.role !== "admin") {
    return <div className="page-wrap"><div className="inline-error" role="alert">Only an administrator can create student accounts.</div></div>;
  }
  if (loading) return <div className="page-wrap"><div className="app-loading"><span className="spinner" /> Loading student details…</div></div>;
  if (error) return <div className="page-wrap"><div className="inline-error" role="alert">{error}<button className="text-button" type="button" onClick={() => navigate("/students")}>Return to students</button></div></div>;

  const saveStudent = async (data) => {
    setSubmitting(true);
    try {
      const response = editing ? await updateStudent(id, data) : await addStudent(data);
      const savedStudent = response.student || response;
      onToast(editing ? "Student details were updated." : "Student account was created.");
      navigate(savedStudent._id ? `/students/${savedStudent._id}` : "/students", { replace: true });
    } catch (requestError) {
      onToast(requestError.response?.data?.message || "Student details could not be saved.", "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-wrap">
      <StudentForm
        key={student?._id || "new"}
        editing={editing}
        initialValues={student}
        submitting={submitting}
        onSubmit={saveStudent}
        onCancel={() => navigate(editing ? `/students/${id}` : "/students")}
      />
    </div>
  );
}
