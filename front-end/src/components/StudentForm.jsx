import { useState } from "react";
import { ArrowLeft, KeyRound, Mail, UserRound } from "lucide-react";
import { Link } from "react-router-dom";

const emptyValues = { name: "", email: "", department: "", age: "", password: "" };

export default function StudentForm({ editing = false, initialValues, onSubmit, onCancel, submitting }) {
  const [values, setValues] = useState({ ...emptyValues, ...initialValues });
  const [validationMessage, setValidationMessage] = useState("");

  const handleChange = (event) => {
    setValues((current) => ({ ...current, [event.target.name]: event.target.value }));
    setValidationMessage("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const name = values.name.trim();
    const email = values.email.trim();
    const department = values.department.trim();
    const age = Number(values.age);
    if (!name || !email || !department || !Number.isFinite(age) || age < 18 || age > 50) {
      setValidationMessage("Complete all fields and enter an age between 18 and 50.");
      return;
    }
    if (!editing && !values.password) {
      setValidationMessage("A password is required to create a student account.");
      return;
    }
    onSubmit({
      name,
      email,
      department,
      age,
      ...(!editing ? { password: values.password } : {}),
    });
  };

  return (
    <div className="form-page">
      <Link to="/students" className="back-link"><ArrowLeft size={16} /> Back to students</Link>
      <div className="form-layout">
        <section className="form-intro">
          <div className="form-intro-mark"><UserRound size={22} /></div>
          <div className="eyebrow">{editing ? "STUDENT RECORD" : "NEW RECORD"}</div>
          <h1>{editing ? "Update student details" : "Add a student"}</h1>
          <p>{editing ? "Keep this student’s information accurate and up to date." : "Create a secure student account and add them to your directory."}</p>
          <div className="form-contract-note"><KeyRound size={16} /><span>Fields match the current student API. Registration ID, gender, and address are not supported.</span></div>
        </section>

        <form className="panel student-form-panel" onSubmit={handleSubmit} noValidate>
          <div className="form-section-heading"><div><h2>Student information</h2><p>Enter the details associated with this account.</p></div><span className="required-note"><i /> Required</span></div>
          <div className="form-grid">
            <label className="form-field form-field-wide">
              <span>Full name <b>*</b></span>
              <input autoComplete="name" name="name" value={values.name} onChange={handleChange} placeholder="e.g. Alex Morgan" required maxLength={100} />
            </label>
            <label className="form-field form-field-wide">
              <span>Email address <b>*</b></span>
              <span className="input-with-icon"><Mail size={16} /><input autoComplete="email" name="email" type="email" value={values.email} onChange={handleChange} placeholder="alex@university.edu" required /></span>
            </label>
            <label className="form-field">
              <span>Department <b>*</b></span>
              <input name="department" value={values.department} onChange={handleChange} placeholder="e.g. Computer Science" required maxLength={100} />
            </label>
            <label className="form-field">
              <span>Age <b>*</b></span>
              <input name="age" type="number" min="18" max="50" value={values.age} onChange={handleChange} placeholder="18–50" required />
            </label>
            {!editing && <label className="form-field form-field-wide">
              <span>Account password <b>*</b></span>
              <span className="input-with-icon"><KeyRound size={16} /><input autoComplete="new-password" name="password" type="password" value={values.password} onChange={handleChange} placeholder="Set an initial password" required /></span>
              <small>The backend securely hashes this password when creating the student.</small>
            </label>}
          </div>
          {validationMessage && <p className="form-error" role="alert">{validationMessage}</p>}
          <div className="form-actions">
            <button type="button" className="button button-secondary" disabled={submitting} onClick={onCancel}>Cancel</button>
            <button type="submit" className="button button-primary" disabled={submitting}>
              {submitting && <span className="spinner spinner-small" />}
              {submitting ? "Saving…" : editing ? "Save changes" : "Create student"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
