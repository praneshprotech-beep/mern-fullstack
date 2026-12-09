import { useCallback, useEffect, useState } from "react";
import { Navigate, Outlet, Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Toast from "./components/Toast";
import DashBoard from "./pages/DashBoard";
import Login from "./components/Login";
import Register from "./pages/Register";
import Students from "./components/Students";
import StudentFormPage from "./pages/StudentFormPage";
import StudentProfile from "./pages/StudentProfile";
import Settings from "./components/Settings";
import AiChat from "./components/AiChat";
import { getProfile, logoutStudent } from "./services/StudentApi";

function AuthenticatedLayout({ profile, onToast, onLogout }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="app-shell">
      <Navbar
        profile={profile}
        onToast={onToast}
        onLogout={onLogout}
        onMenu={() => setSidebarOpen(true)}
        onToggleSidebar={() => setSidebarCollapsed((collapsed) => !collapsed)}
        sidebarCollapsed={sidebarCollapsed}
      />
      <div className="workspace">
        <Sidebar
          collapsed={sidebarCollapsed}
          mobileOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          profile={profile}
        />
        <main className="main-content">
          <Outlet context={{ profile, onToast }} />
        </main>
      </div>
    </div>
  );
}

function ProtectedRoutes({ profile, loading }) {
  const location = useLocation();
  if (loading) {
    return <div className="app-loading"><span className="spinner" /> Loading your workspace…</div>;
  }
  if (!profile) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }
  return <Outlet />;
}

export default function App() {
  const [profile, setProfile] = useState(null);
  const [profileLoading, setProfileLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const notify = useCallback((message, type = "success") => {
    setToast({ message, type, id: Date.now() });
  }, []);

  const refreshProfile = useCallback(async () => {
    try {
      const response = await getProfile();
      setProfile(response.student);
      return response.student;
    } catch {
      setProfile(null);
      return null;
    }
  }, []);

  const handleLogout = useCallback(async () => {
    await logoutStudent();
    setProfile(null);
  }, []);

  useEffect(() => {
    let active = true;
    getProfile()
      .then((response) => { if (active) setProfile(response.student); })
      .catch(() => { if (active) setProfile(null); })
      .finally(() => { if (active) setProfileLoading(false); });
    return () => { active = false; };
  }, []);

  return (
    <>
      <Routes>
        <Route
          path="/login"
          element={<Login profile={profile} onLogin={refreshProfile} onToast={notify} />}
        />
        <Route path="/register" element={<Register onToast={notify} />} />
        <Route element={<ProtectedRoutes profile={profile} loading={profileLoading} />}>
          <Route element={<AuthenticatedLayout profile={profile} onToast={notify} onLogout={handleLogout} />}>
            <Route path="/" element={<DashBoard />} />
            <Route path="/students" element={<Students />} />
            <Route path="/students/new" element={<StudentFormPage />} />
            <Route path="/students/:id" element={<StudentProfile />} />
            <Route path="/students/:id/edit" element={<StudentFormPage />} />
            <Route path="/ai" element={<AiChat />} />
            <Route path="/settings" element={<Settings profile={profile} />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Route>
      </Routes>
      {toast && <Toast key={toast.id} toast={toast} onClose={() => setToast(null)} />}
    </>
  );
}
