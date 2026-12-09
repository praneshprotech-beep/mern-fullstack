import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { Eye, EyeOff, GraduationCap, KeyRound, Mail } from "lucide-react";
import { loginStudent } from "../services/StudentApi";

export default function Login({ profile, onLogin, onToast }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  if (profile) return <Navigate to="/" replace />;

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await loginStudent({ email: email.trim(), password });
      const authenticatedProfile = await onLogin();
      if (!authenticatedProfile) throw new Error("Your session could not be verified. Please try again.");
      onToast("Welcome back. You’re signed in.");
      navigate(location.state?.from?.pathname || "/", { replace: true });
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Sign in failed. Check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-brand-panel">
        <Link className="brand-lockup auth-brand" to="/"><span className="brand-mark"><GraduationCap size={20} /></span><span className="brand-copy"><strong>Campus<span>ly</span></strong><small>STUDENT MANAGEMENT</small></span></Link>
        <div className="auth-brand-message"><div className="eyebrow">A CLEARER VIEW OF CAMPUS</div><h1>Make room for<br />better learning.</h1><p>One thoughtful workspace for the people who make your campus thrive.</p></div>
        <div className="auth-brand-foot"><span className="status-dot" /> Secure student records, always.</div>
      </section>
      <section className="auth-form-side">
        <div className="auth-form-wrap">
          <div className="eyebrow">WELCOME BACK</div>
          <h2>Sign in to your workspace</h2>
          <p className="auth-subtitle">Enter your account credentials to continue.</p>
          <form className="auth-form" onSubmit={handleSubmit}>
            <label className="form-field"><span>Email address</span><span className="input-with-icon"><Mail size={16} /><input type="email" autoComplete="email" placeholder="you@university.edu" value={email} onChange={(event) => setEmail(event.target.value)} required /></span></label>
            <label className="form-field"><span>Password</span><span className="input-with-icon"><KeyRound size={16} /><input type={showPassword ? "text" : "password"} autoComplete="current-password" placeholder="Enter your password" value={password} onChange={(event) => setPassword(event.target.value)} required /><button className="password-toggle" type="button" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword((visible) => !visible)}>{showPassword ? <EyeOff size={16} /> : <Eye size={16} />}</button></span></label>
            {error && <div className="inline-error auth-error" role="alert">{error}</div>}
            <button type="submit" className="button button-primary auth-submit" disabled={submitting}>{submitting && <span className="spinner spinner-small" />}{submitting ? "Signing in…" : "Sign in"}</button>
          </form>
          <p className="auth-switch">New to Campusly? <Link to="/register">Create an admin account</Link></p>
          <div className="auth-security"><KeyRound size={15} /> Your session is protected with a secure HTTP-only cookie.</div>
        </div>
      </section>
    </main>
  );
}










// const Login = () => {
//   return (
//     <div>
//       <h1 className="text-xl font-bold justify-end">Login</h1>
//       <p className="text-gray-600 justify-end">Please enter your credentials to log in.</p>

//     </div>
//   )
// }


