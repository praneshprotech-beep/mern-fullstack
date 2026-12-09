import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GraduationCap, KeyRound, Mail, UserRound } from "lucide-react";
import { registerStudent } from "../services/StudentApi";

const initialForm = { name: "", email: "", department: "", age: "", password: "" };

export default function Register({ onToast }) {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await registerStudent({ ...form, name: form.name.trim(), email: form.email.trim(), department: form.department.trim(), age: Number(form.age) });
      onToast("Account created. Sign in to open your workspace.");
      navigate("/login", { replace: true });
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Account registration failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-brand-panel">
        <Link className="brand-lockup auth-brand" to="/"><span className="brand-mark"><GraduationCap size={20} /></span><span className="brand-copy"><strong>Campus<span>ly</span></strong><small>STUDENT MANAGEMENT</small></span></Link>
        <div className="auth-brand-message"><div className="eyebrow">YOUR CAMPUS, IN FOCUS</div><h1>A better way<br />to stay in sync.</h1><p>Start with a secure administrator account for your student workspace.</p></div>
        <div className="auth-brand-foot"><span className="status-dot" /> Built around your real student data.</div>
      </section>
      <section className="auth-form-side auth-register-side">
        <div className="auth-form-wrap">
          <div className="eyebrow">GET STARTED</div>
          <h2>Create your account</h2>
          <p className="auth-subtitle">Set up an administrator account for your workspace.</p>
          <form className="auth-form" onSubmit={handleSubmit}>
            <label className="form-field"><span>Full name</span><span className="input-with-icon"><UserRound size={16} /><input name="name" autoComplete="name" placeholder="Your name" value={form.name} onChange={handleChange} required /></span></label>
            <label className="form-field"><span>Email address</span><span className="input-with-icon"><Mail size={16} /><input name="email" type="email" autoComplete="email" placeholder="you@university.edu" value={form.email} onChange={handleChange} required /></span></label>
            <div className="auth-form-row">
              <label className="form-field"><span>Department</span><input name="department" placeholder="Department" value={form.department} onChange={handleChange} required /></label>
              <label className="form-field"><span>Age</span><input name="age" type="number" min="18" max="50" placeholder="18–50" value={form.age} onChange={handleChange} required /></label>
            </div>
            <label className="form-field"><span>Password</span><span className="input-with-icon"><KeyRound size={16} /><input name="password" type="password" autoComplete="new-password" placeholder="Create a password" value={form.password} onChange={handleChange} required /></span></label>
            {error && <div className="inline-error auth-error" role="alert">{error}</div>}
            <button type="submit" className="button button-primary auth-submit" disabled={submitting}>{submitting && <span className="spinner spinner-small" />}{submitting ? "Creating account…" : "Create account"}</button>
          </form>
          <p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p>
          <div className="auth-security"><KeyRound size={15} /> The existing registration API creates an administrator account.</div>
        </div>
      </section>
    </main>
  );
}
