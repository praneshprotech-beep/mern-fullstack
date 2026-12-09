import { useEffect, useState } from "react";
import { Link, useNavigate, useOutletContext, useParams } from "react-router-dom";
import { ArrowLeft, BriefcaseBusiness, CalendarDays, Mail, Pencil, ShieldCheck, Trash2, UserRound } from "lucide-react";
import { deleteStudent, getStudentById } from "../services/StudentApi";

function initials(name = "") {
  return name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
}

export default function StudentProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { onToast } = useOutletContext();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let active = true;
    getStudentById(id)
      .then((data) => { if (active) setStudent(data); })
      .catch((requestError) => { if (active) setError(requestError.response?.data?.message || "Student details could not be loaded."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [id]);

  const removeStudent = async () => {
    setDeleting(true);
    try {
      await deleteStudent(id);
      onToast("Student was removed from the directory.");
      navigate("/students", { replace: true });
    } catch (requestError) {
      onToast(requestError.response?.data?.message || "The student could not be deleted.", "error");
      setConfirming(false);
    } finally {
      setDeleting(false);
    }
  };

  if (loading) return <div className="page-wrap"><div className="app-loading"><span className="spinner" /> Loading student profile…</div></div>;
  if (error || !student) return <div className="page-wrap"><div className="inline-error" role="alert">{error || "Student not found."}<Link className="text-button" to="/students">Back to students</Link></div></div>;

  return (
    <div className="page-wrap">
      <Link to="/students" className="back-link"><ArrowLeft size={16} /> Back to students</Link>
      <div className="profile-page-heading">
        <div><div className="eyebrow">STUDENT PROFILE</div><h1>Student details</h1><p>Profile information from the student record.</p></div>
        <div className="profile-page-actions">
          <Link className="button button-secondary" to={`/students/${id}/edit`}><Pencil size={16} /> Edit details</Link>
          <button className="button button-danger-outline" type="button" onClick={() => setConfirming(true)}><Trash2 size={16} /> Delete</button>
        </div>
      </div>
      <section className="profile-hero panel">
        <span className="avatar avatar-large">{student.imageUrl ? <img src={student.imageUrl} alt="" /> : initials(student.name)}</span>
        <div className="profile-hero-copy">
          <span className={`role-badge role-${student.role || "student"}`}>{student.role || "student"} account</span>
          <h2>{student.name}</h2>
          <p>{student.email}</p>
        </div>
        <span className="profile-record-id">RECORD ID <strong>#{student._id?.slice(-8).toUpperCase()}</strong></span>
      </section>
      <section className="profile-info-grid">
        <article className="panel info-card">
          <div className="info-card-heading"><span className="stat-icon stat-icon-blue"><UserRound size={18} /></span><span><strong>Personal information</strong><small>Student record details</small></span></div>
          <div className="info-row"><span><UserRound size={16} /> Full name</span><strong>{student.name}</strong></div>
          <div className="info-row"><span><Mail size={16} /> Email address</span><strong>{student.email}</strong></div>
          <div className="info-row"><span><CalendarDays size={16} /> Age</span><strong>{student.age ?? "—"}</strong></div>
        </article>
        <article className="panel info-card">
          <div className="info-card-heading"><span className="stat-icon stat-icon-teal"><BriefcaseBusiness size={18} /></span><span><strong>Academic information</strong><small>Department and access</small></span></div>
          <div className="info-row"><span><BriefcaseBusiness size={16} /> Department</span><strong>{student.department || "Not specified"}</strong></div>
          <div className="info-row"><span><ShieldCheck size={16} /> Account type</span><span className={`role-badge role-${student.role || "student"}`}>{student.role || "student"}</span></div>
          <div className="capability-note">The current API does not store a registration date, registration number, gender, or address.</div>
        </article>
      </section>
      {confirming && (
        <div className="modal-backdrop" role="presentation">
          <section className="confirm-dialog" role="alertdialog" aria-modal="true" aria-labelledby="profile-delete-title">
            <span className="confirm-icon"><Trash2 size={21} /></span>
            <h2 id="profile-delete-title">Delete {student.name}?</h2>
            <p>This student record will be permanently removed. This action can’t be undone.</p>
            <div className="dialog-actions">
              <button type="button" className="button button-secondary" disabled={deleting} onClick={() => setConfirming(false)}>Cancel</button>
              <button type="button" className="button button-danger" disabled={deleting} onClick={removeStudent}>{deleting ? "Deleting…" : "Delete student"}</button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
