import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowRight, BookOpen, GraduationCap, ShieldCheck, UsersRound } from "lucide-react";
import { Link } from "react-router-dom";
import { getAllStudents } from "../services/StudentApi";

function initials(name = "") {
  return name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
}

function StatCard({ icon: Icon, label, value, note, tone }) {
  return (
    <article className="stat-card">
      <div className={`stat-icon stat-icon-${tone}`}><Icon size={20} strokeWidth={1.9} /></div>
      <span className="stat-label">{label}</span>
      <strong className="stat-value">{value}</strong>
      <span className="stat-note">{note}</span>
    </article>
  );
}

export default function DashBoard() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadStudents = useCallback(async () => {
    try {
      const data = await getAllStudents();
      setError("");
      setStudents(Array.isArray(data) ? data : []);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Student records could not be loaded.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    getAllStudents()
      .then((data) => {
        if (active) {
          setError("");
          setStudents(Array.isArray(data) ? data : []);
        }
      })
      .catch((requestError) => {
        if (active) setError(requestError.response?.data?.message || "Student records could not be loaded.");
      })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const retryLoad = () => {
    setLoading(true);
    loadStudents();
  };

  const studentRecords = useMemo(() => students.filter((student) => student.role !== "admin"), [students]);
  const departments = useMemo(() => {
    const counts = studentRecords.reduce((result, student) => {
      const department = student.department?.trim() || "Unassigned";
      result[department] = (result[department] || 0) + 1;
      return result;
    }, {});
    return Object.entries(counts).sort((a, b) => b[1] - a[1]);
  }, [studentRecords]);
  const adminCount = students.filter((student) => student.role === "admin").length;
  const studentCount = studentRecords.length;
  const preview = [...studentRecords].sort((a, b) => (a.name || "").localeCompare(b.name || "")).slice(0, 5);

  return (
    <div className="page-wrap">
      <div className="page-heading dashboard-heading">
        <div>
          <div className="eyebrow">CAMPUS OVERVIEW</div>
          <h1>Good to see you.</h1>
          <p>Here’s what’s happening across your student directory.</p>
        </div>
        <Link className="button button-primary" to="/students">
          View students <ArrowRight size={16} />
        </Link>
      </div>

      {error && (
        <div className="inline-error" role="alert">
          <span>{error}</span>
          <button type="button" className="text-button" onClick={retryLoad}>Try again</button>
        </div>
      )}

      <section className="stats-grid" aria-label="Student statistics">
        <StatCard icon={UsersRound} label="Total students" value={loading ? "—" : studentCount} note="Student accounts in your directory" tone="blue" />
        <StatCard icon={BookOpen} label="Departments" value={loading ? "—" : departments.length} note="Represented in student records" tone="teal" />
        <StatCard icon={ShieldCheck} label="Admin accounts" value={loading ? "—" : adminCount} note="Accounts with admin access" tone="violet" />
        <StatCard icon={GraduationCap} label="Total accounts" value={loading ? "—" : students.length} note="All records returned by the API" tone="amber" />
      </section>

      <section className="dashboard-grid">
        <article className="panel distribution-panel">
          <div className="panel-heading">
            <div><h2>Department distribution</h2><p>Live breakdown from student records</p></div>
            <span className="panel-kicker">BY DEPARTMENT</span>
          </div>
          {loading ? (
            <div className="skeleton-stack" aria-label="Loading departments"><i /><i /><i /><i /></div>
          ) : departments.length ? (
            <div className="distribution-list">
              {departments.slice(0, 6).map(([name, count], index) => (
                <div className="distribution-item" key={name}>
                  <div className="distribution-label"><span>{name}</span><strong>{count}</strong></div>
                  <div className="distribution-track"><span style={{ width: `${Math.max(8, (count / studentRecords.length) * 100)}%` }} className={`distribution-fill distribution-fill-${index % 4}`} /></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="panel-empty"><span className="empty-icon"><BookOpen size={20} /></span><strong>No department data yet</strong><p>Add students to see the live breakdown.</p></div>
          )}
        </article>

        <article className="panel capability-panel">
          <div className="panel-heading">
            <div><h2>Workspace status</h2><p>Connected features and availability</p></div>
            <span className="connection-pill"><span className="status-dot" /> LIVE</span>
          </div>
          <div className="capability-row">
            <span className="capability-icon"><UsersRound size={17} /></span>
            <span><strong>Student directory</strong><small>Connected to your database</small></span>
            <span className="capability-active">Available</span>
          </div>
          <div className="capability-row">
            <span className="capability-icon capability-icon-muted"><BookOpen size={17} /></span>
            <span><strong>Attendance &amp; reports</strong><small>No supporting API is configured</small></span>
            <span className="capability-soon">Not connected</span>
          </div>
          <div className="capability-note">Enrollment dates and attendance are not stored by the current student API, so those metrics are intentionally not estimated.</div>
        </article>
      </section>

      <section className="panel directory-preview">
        <div className="panel-heading">
          <div><h2>Student directory</h2><p>A quick look at student records</p></div>
          <Link className="panel-link" to="/students">Open directory <ArrowRight size={15} /></Link>
        </div>
        {loading ? (
          <div className="table-skeleton"><i /><i /><i /><i /></div>
        ) : preview.length ? (
          <div className="preview-list">
            {preview.map((student) => (
              <Link to={`/students/${student._id}`} className="preview-row" key={student._id}>
                <span className="avatar">{student.imageUrl ? <img src={student.imageUrl} alt="" /> : initials(student.name)}</span>
                <span className="preview-name"><strong>{student.name}</strong><small>{student.email}</small></span>
                <span className="preview-department">{student.department || "Unassigned"}</span>
                <span className={`role-badge role-${student.role || "student"}`}>{student.role || "student"}</span>
                <ArrowRight size={16} className="preview-arrow" />
              </Link>
            ))}
          </div>
        ) : (
          <div className="empty-state compact-empty"><span className="empty-icon"><UsersRound size={22} /></span><strong>Your directory is ready</strong><p>Student records will appear here once they’re added.</p></div>
        )}
      </section>
    </div>
  );
}
