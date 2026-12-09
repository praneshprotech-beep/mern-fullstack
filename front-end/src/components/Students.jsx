import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useOutletContext, useSearchParams } from "react-router-dom";
import { ArrowDownUp, ChevronLeft, ChevronRight, Eye, FilterX, Pencil, Plus, Search, Trash2, UsersRound } from "lucide-react";
import { deleteStudent, getAllStudents } from "../services/StudentApi";

const PAGE_SIZE = 8;

function initials(name = "") {
  return name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
}

function ConfirmDelete({ student, loading, onCancel, onConfirm }) {
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget && !loading) onCancel();
    }}>
      <section className="confirm-dialog" role="alertdialog" aria-modal="true" aria-labelledby="delete-title">
        <span className="confirm-icon"><Trash2 size={21} /></span>
        <h2 id="delete-title">Delete this student?</h2>
        <p><strong>{student.name}</strong> will be permanently removed from the student directory. This action can’t be undone.</p>
        <div className="dialog-actions">
          <button type="button" className="button button-secondary" disabled={loading} onClick={onCancel}>Cancel</button>
          <button type="button" className="button button-danger" disabled={loading} onClick={onConfirm}>
            {loading ? <><span className="spinner spinner-small" /> Deleting…</> : "Delete student"}
          </button>
        </div>
      </section>
    </div>
  );
}

export default function Students() {
  const { profile, onToast } = useOutletContext();
  const [searchParams, setSearchParams] = useSearchParams();
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [department, setDepartment] = useState("");
  const [role, setRole] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [page, setPage] = useState(1);
  const [pendingDelete, setPendingDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const query = searchParams.get("q") || "";

  const loadStudents = useCallback(async () => {
    try {
      const data = await getAllStudents();
      setError("");
      setStudents(Array.isArray(data) ? data : []);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "We couldn’t load student records. Please try again.");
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
        if (active) setError(requestError.response?.data?.message || "We couldn’t load student records. Please try again.");
      })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const departmentOptions = useMemo(
    () => [...new Set(students.map((student) => student.department).filter(Boolean))].sort(),
    [students],
  );
  const filteredStudents = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase();
    return students
      .filter((student) => !needle || [student.name, student.email, student._id].some((value) => value?.toLocaleLowerCase().includes(needle)))
      .filter((student) => !department || student.department === department)
      .filter((student) => !role || student.role === role)
      .sort((a, b) => sortBy === "age"
        ? (Number(a.age) || 0) - (Number(b.age) || 0)
        : (a[sortBy] || "").localeCompare(b[sortBy] || ""));
  }, [students, query, department, role, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredStudents.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageItems = filteredStudents.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  const hasFilters = Boolean(query || department || role);

  const retryLoad = () => {
    setLoading(true);
    loadStudents();
  };

  const clearFilters = () => {
    setSearchParams({});
    setDepartment("");
    setRole("");
    setPage(1);
  };

  const confirmDelete = async () => {
    if (!pendingDelete) return;
    setDeleting(true);
    try {
      await deleteStudent(pendingDelete._id);
      setStudents((current) => current.filter((student) => student._id !== pendingDelete._id));
      onToast(`${pendingDelete.name} was removed from the directory.`);
      setPendingDelete(null);
    } catch (requestError) {
      onToast(requestError.response?.data?.message || "The student could not be deleted.", "error");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="page-wrap">
      <div className="page-heading">
        <div><div className="eyebrow">PEOPLE</div><h1>Students</h1><p>Manage student records and account details.</p></div>
        {profile?.role === "admin" && <Link className="button button-primary" to="/students/new"><Plus size={17} /> Add student</Link>}
      </div>

      <section className="panel student-table-panel">
        <div className="table-toolbar">
          <div className="table-result-count"><span className="table-icon"><UsersRound size={17} /></span><span><strong>{loading ? "—" : filteredStudents.length}</strong> students</span></div>
          <div className="table-filters">
            <label className="table-search">
              <Search size={16} />
              <input aria-label="Search students" placeholder="Search name, email or ID" value={query} onChange={(event) => {
                setPage(1);
                const next = new URLSearchParams(searchParams);
                if (event.target.value) next.set("q", event.target.value);
                else next.delete("q");
                setSearchParams(next, { replace: true });
              }} />
            </label>
            <select aria-label="Filter by department" value={department} onChange={(event) => { setPage(1); setDepartment(event.target.value); }}>
              <option value="">All departments</option>
              {departmentOptions.map((option) => <option key={option} value={option}>{option}</option>)}
            </select>
            <select aria-label="Filter by account type" value={role} onChange={(event) => { setPage(1); setRole(event.target.value); }}>
              <option value="">All account types</option>
              <option value="student">Student</option>
              <option value="admin">Admin</option>
            </select>
            <label className="sort-select"><ArrowDownUp size={15} /><select aria-label="Sort students" value={sortBy} onChange={(event) => { setPage(1); setSortBy(event.target.value); }}>
              <option value="name">Name</option>
              <option value="department">Department</option>
              <option value="age">Age</option>
            </select></label>
            {hasFilters && <button className="clear-filter-button" type="button" onClick={clearFilters}><FilterX size={15} /> Clear</button>}
          </div>
        </div>

        {error ? (
          <div className="table-message table-error" role="alert"><strong>Unable to load students</strong><span>{error}</span><button className="button button-secondary" type="button" onClick={retryLoad}>Try again</button></div>
        ) : loading ? (
          <div className="loading-table" aria-label="Loading student records">{[1, 2, 3, 4, 5].map((item) => <div className="loading-row" key={item}><i /><i /><i /><i /></div>)}</div>
        ) : pageItems.length ? (
          <>
            <div className="table-scroll">
              <table className="student-table">
                <thead><tr><th>STUDENT</th><th>DEPARTMENT</th><th>EMAIL</th><th>AGE</th><th>ACCOUNT</th><th><span className="sr-only">Actions</span></th></tr></thead>
                <tbody>
                  {pageItems.map((student) => (
                    <tr key={student._id}>
                      <td><div className="student-cell">
                        <span className="avatar">{student.imageUrl ? <img src={student.imageUrl} alt="" /> : initials(student.name)}</span>
                        <span><strong>{student.name}</strong><small>#{student._id?.slice(-8).toUpperCase()}</small></span>
                      </div></td>
                      <td><span className="department-chip">{student.department || "Unassigned"}</span></td>
                      <td className="email-cell">{student.email}</td>
                      <td className="age-cell">{student.age ?? "—"}</td>
                      <td><span className={`role-badge role-${student.role || "student"}`}>{student.role || "student"}</span></td>
                      <td><div className="row-actions">
                        <Link className="row-action" title="View student" aria-label={`View ${student.name}`} to={`/students/${student._id}`}><Eye size={16} /></Link>
                        <Link className="row-action" title="Edit student" aria-label={`Edit ${student.name}`} to={`/students/${student._id}/edit`}><Pencil size={15} /></Link>
                        <button className="row-action row-action-danger" type="button" title="Delete student" aria-label={`Delete ${student.name}`} onClick={() => setPendingDelete(student)}><Trash2 size={15} /></button>
                      </div></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="table-pagination">
              <span>Showing <strong>{(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filteredStudents.length)}</strong> of <strong>{filteredStudents.length}</strong></span>
              <div><button className="pagination-button" type="button" aria-label="Previous page" disabled={currentPage === 1} onClick={() => setPage((current) => current - 1)}><ChevronLeft size={17} /></button><span className="page-number">{currentPage} / {totalPages}</span><button className="pagination-button" type="button" aria-label="Next page" disabled={currentPage >= totalPages} onClick={() => setPage((current) => current + 1)}><ChevronRight size={17} /></button></div>
            </div>
          </>
        ) : (
          <div className="empty-state table-empty"><span className="empty-icon"><UsersRound size={24} /></span><strong>{hasFilters ? "No students match these filters" : "No student records yet"}</strong><p>{hasFilters ? "Try another search or clear the selected filters." : "Create a student record to get your directory started."}</p>{hasFilters ? <button className="button button-secondary" type="button" onClick={clearFilters}>Clear filters</button> : profile?.role === "admin" ? <Link className="button button-primary" to="/students/new"><Plus size={16} /> Add student</Link> : null}</div>
        )}
      </section>
      {pendingDelete && <ConfirmDelete student={pendingDelete} loading={deleting} onCancel={() => setPendingDelete(null)} onConfirm={confirmDelete} />}
    </div>
  );
}
