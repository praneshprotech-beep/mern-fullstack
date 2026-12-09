import { NavLink } from "react-router-dom";
import {
  BarChart3,
  Bot,
  BookOpen,
  CalendarDays,
  LayoutDashboard,
  Settings2,
  UsersRound,
  UserRoundPlus,
  X,
} from "lucide-react";

const primaryLinks = [
  { label: "Overview", to: "/", icon: LayoutDashboard },
  { label: "Students", to: "/students", icon: UsersRound },
];

const unavailableLinks = [
  { label: "Attendance", icon: CalendarDays },
  { label: "Courses", icon: BookOpen },
  { label: "Reports", icon: BarChart3 },
];

export default function Sidebar({ collapsed, mobileOpen, onClose, profile }) {
  return (
    <>
      <button
        className={`sidebar-scrim ${mobileOpen ? "is-visible" : ""}`}
        type="button"
        aria-label="Close navigation"
        onClick={onClose}
      />
      <aside className={`sidebar ${collapsed ? "sidebar-collapsed" : ""} ${mobileOpen ? "sidebar-open" : ""}`}>
        <div className="sidebar-mobile-head">
          <span>Workspace</span>
          <button className="icon-button" type="button" aria-label="Close navigation" onClick={onClose}>
            <X size={18} />
          </button>
        </div>
        <div className="sidebar-label">WORKSPACE</div>
        <nav className="sidebar-nav" aria-label="Main navigation">
          {primaryLinks.map(({ label, to, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              aria-label={label}
              title={collapsed ? label : undefined}
              className={({ isActive }) => `nav-link ${isActive ? "nav-link-active" : ""}`}
              onClick={onClose}
            >
              <Icon size={18} strokeWidth={1.8} />
              <span>{label}</span>
            </NavLink>
          ))}
          {profile?.role === "admin" && (
            <NavLink
              to="/students/new"
              aria-label="Add student"
              title={collapsed ? "Add student" : undefined}
              className={({ isActive }) => `nav-link ${isActive ? "nav-link-active" : ""}`}
              onClick={onClose}
            >
              <UserRoundPlus size={18} strokeWidth={1.8} />
              <span>Add student</span>
            </NavLink>
          )}
        </nav>
        <div className="sidebar-label sidebar-section-label">ACADEMIC</div>
        <nav className="sidebar-nav" aria-label="Academic navigation">
          {unavailableLinks.map(({ label, icon: Icon }) => (
            <button
              className="nav-link nav-link-unavailable"
              key={label}
              type="button"
              disabled
              aria-label={label}
              title={`${label} is not available in the current backend`}
            >
              <Icon size={18} strokeWidth={1.8} />
              <span>{label}</span>
              <span className="nav-soon">N/A</span>
            </button>
          ))}
        </nav>
        <div className="sidebar-label sidebar-section-label">TOOLS</div>
        <nav className="sidebar-nav" aria-label="Tools navigation">
          <NavLink
            to="/ai"
            aria-label="AI assistant"
            title={collapsed ? "AI assistant" : undefined}
            className={({ isActive }) => `nav-link ${isActive ? "nav-link-active" : ""}`}
            onClick={onClose}
          >
            <Bot size={18} strokeWidth={1.8} />
            <span>AI assistant</span>
          </NavLink>
        </nav>
        <div className="sidebar-bottom">
          <NavLink
            to="/settings"
            aria-label="Settings"
            title={collapsed ? "Settings" : undefined}
            className={({ isActive }) => `nav-link ${isActive ? "nav-link-active" : ""}`}
            onClick={onClose}
          >
            <Settings2 size={18} strokeWidth={1.8} />
            <span>Settings</span>
          </NavLink>
          <div className="sidebar-note">
            <span className="status-dot" />
            <span>Connected to student records</span>
          </div>
        </div>
      </aside>
    </>
  );
}
