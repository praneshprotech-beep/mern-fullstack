import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Bell, ChevronDown, GraduationCap, LogOut, Menu, PanelLeftClose, PanelLeftOpen, Search, Settings2 } from "lucide-react";

function initials(name = "Student") {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export default function Navbar({ profile, onToast, onLogout, onMenu, onToggleSidebar, sidebarCollapsed }) {
  const [query, setQuery] = useState("");
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const navigate = useNavigate();

  const handleSignOut = async () => {
    setSigningOut(true);
    try {
      await onLogout();
      setProfileOpen(false);
      onToast("You have been signed out.");
    } catch (error) {
      onToast(error.response?.data?.message || "Sign out failed. Please try again.", "error");
    } finally {
      setSigningOut(false);
    }
  };

  const handleSearch = (event) => {
    event.preventDefault();
    navigate(`/students?q=${encodeURIComponent(query.trim())}`);
    setMobileSearchOpen(false);
  };

  return (
    <header className="topbar">
      <div className="topbar-brand">
        <button className="icon-button sidebar-toggle-button" type="button" onClick={onToggleSidebar} aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"} title={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}>
          {sidebarCollapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
        </button>
        <button className="icon-button mobile-menu-button" type="button" onClick={onMenu} aria-label="Open navigation">
          <Menu size={20} />
        </button>
        <Link className="brand-lockup" to="/" aria-label="Student management home">
          <span className="brand-mark"><GraduationCap size={20} strokeWidth={2.2} /></span>
          <span className="brand-copy">
            <strong>Campus<span>ly</span></strong>
            <small>STUDENT MANAGEMENT</small>
          </span>
        </Link>
      </div>

      <form
        className={`global-search ${mobileSearchOpen ? "search-open" : ""}`}
        role="search"
        onSubmit={handleSearch}
        onClick={() => {
          if (window.matchMedia("(max-width: 600px)").matches) {
            setMobileSearchOpen(true);
            window.requestAnimationFrame(() => document.querySelector(".global-search input")?.focus());
          }
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") setMobileSearchOpen(false);
        }}
      >
        <Search size={17} />
        <input
          aria-label="Search students"
          placeholder="Search students by name or email..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <kbd>↵</kbd>
      </form>

      <div className="topbar-actions">
        <button
          className="icon-button notification-button"
          type="button"
          aria-label="Notifications"
          title="Notifications"
          onClick={() => onToast("Notifications are not available in the current backend.", "info")}
        >
          <Bell size={19} />
        </button>
        <span className="topbar-divider" />
        <div className="profile-menu-wrap">
          <button
            className="profile-trigger"
            type="button"
            aria-expanded={profileOpen}
            onClick={() => setProfileOpen((open) => !open)}
          >
            <span className="avatar avatar-small">{initials(profile?.name)}</span>
            <span className="profile-trigger-copy">
              <strong>{profile?.name || "Account"}</strong>
              <small>{profile?.role || "Member"}</small>
            </span>
            <ChevronDown size={15} className={profileOpen ? "chevron-open" : ""} />
          </button>
          {profileOpen && (
            <>
              <button
                type="button"
                className="dropdown-scrim"
                aria-label="Close account menu"
                onClick={() => setProfileOpen(false)}
              />
              <div className="profile-dropdown">
                <div className="dropdown-user">
                  <span className="avatar">{initials(profile?.name)}</span>
                  <span><strong>{profile?.name}</strong><small>{profile?.email}</small></span>
                </div>
                <Link to="/settings" onClick={() => setProfileOpen(false)}>
                  <Settings2 size={16} /> Account settings
                </Link>
                <button className="profile-signout" type="button" onClick={handleSignOut} disabled={signingOut}>
                  <LogOut size={16} /> {signingOut ? "Signing out…" : "Sign out"}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
