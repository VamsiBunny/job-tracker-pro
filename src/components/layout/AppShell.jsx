import { BriefcaseBusiness, LayoutDashboard, ListChecks, LogOut } from "lucide-react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import ToastContainer from "../ui/ToastContainer.jsx";

export default function AppShell() {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark">
            <BriefcaseBusiness size={22} />
          </span>
          <div>
            <strong>Job Tracker Pro</strong>
            <span>Career pipeline OS</span>
          </div>
        </div>

        <nav className="nav flex-column gap-1">
          <NavLink className="nav-link" to="/dashboard">
            <LayoutDashboard size={18} />
            Dashboard
          </NavLink>
          <NavLink className="nav-link" to="/applications">
            <ListChecks size={18} />
            Applications
          </NavLink>
        </nav>

        <div className="sidebar-footer">
          <div className="user-chip">
            <span>{user?.name?.charAt(0).toUpperCase() || "U"}</span>
            <div>
              <strong>{user?.name || "User"}</strong>
              <small>{user?.email}</small>
            </div>
          </div>
          <button className="sidebar-logout" type="button" onClick={handleLogout}>
            <LogOut size={17} />
            Logout
          </button>
        </div>
      </aside>

      <main className="main-content">
        <Outlet />
      </main>

      <ToastContainer />
    </div>
  );
}
