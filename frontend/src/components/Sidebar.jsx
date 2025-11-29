import React from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const Sidebar = () => {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <aside className="sidebar">

      {/* COMMON FOR ALL USERS */}
      <NavLink to="/" end className="sidebar-link">
        Dashboard
      </NavLink>

      <NavLink to="/profile" className="sidebar-link">
        Profile
      </NavLink>

      {/* STUDENT ONLY */}
      {user.role === "student" && (
        <>
          <NavLink to="/projects" className="sidebar-link">
            My Projects
          </NavLink>

          <NavLink to="/portfolio" className="sidebar-link">
            Portfolio
          </NavLink>
        </>
      )}

      {/* ADMIN ONLY */}
      {user.role === "admin" && (
        <>
          <NavLink to="/admin/review" className="sidebar-link">
            Review Submissions
          </NavLink>

          <NavLink to="/admin/users" className="sidebar-link">
            User Management (Optional)
          </NavLink>
        </>
      )}

    </aside>
  );
};

export default Sidebar;
