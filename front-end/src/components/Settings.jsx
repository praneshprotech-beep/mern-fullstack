import { KeyRound, Mail, ShieldCheck, UserRound } from "lucide-react";

export default function Settings({ profile }) {
  return (
    <div className="page-wrap">
      <div className="page-heading"><div><div className="eyebrow">PREFERENCES</div><h1>Settings</h1><p>Your account and workspace information.</p></div></div>
      <section className="panel settings-panel">
        <div className="panel-heading"><div><h2>Account details</h2><p>Information provided by your authenticated profile.</p></div><span className="connection-pill"><span className="status-dot" /> VERIFIED</span></div>
        <div className="settings-row"><span className="settings-icon"><UserRound size={17} /></span><span><small>Full name</small><strong>{profile?.name || "—"}</strong></span></div>
        <div className="settings-row"><span className="settings-icon"><Mail size={17} /></span><span><small>Email address</small><strong>{profile?.email || "—"}</strong></span></div>
        <div className="settings-row"><span className="settings-icon"><ShieldCheck size={17} /></span><span><small>Access level</small><strong className="capitalize">{profile?.role || "—"}</strong></span></div>
        <div className="settings-notice"><KeyRound size={17} /><span>Profile updates, password management, and sign out require backend endpoints that are not currently available.</span></div>
      </section>
    </div>
  );
}
