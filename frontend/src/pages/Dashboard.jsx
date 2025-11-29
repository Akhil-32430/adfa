import React, { useEffect, useState } from "react";
import { apiRequest } from "../services/api.js";
import { useAuth } from "../context/AuthContext.jsx";
import ProjectCard from "../components/ProjectCard.jsx";

const Dashboard = () => {
  const { user, token } = useAuth();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadProjects = async () => {
    try {
      setLoading(true);
      const data = await apiRequest("/projects", "GET", null, token);
      setProjects(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      loadProjects();
    }
  }, [token]);

  const approved = projects.filter((p) => p.status === "approved").length;
  const pending = projects.filter((p) => p.status === "pending").length;
  const inReview = projects.filter((p) => p.status === "in-review").length;

  return (
    <div className="content">
      <div className="grid-3">
        <div className="card stat-card">
          <h4>Total Projects</h4>
          <p className="stat-num">{projects.length}</p>
        </div>
        <div className="card stat-card">
          <h4>Approved</h4>
          <p className="stat-num">{approved}</p>
        </div>
        <div className="card stat-card">
          <h4>Pending / In-Review</h4>
          <p className="stat-num">{pending + inReview}</p>
        </div>
      </div>

      <h2 className="section-title">
        {user.role === "admin" ? "Recent Submissions" : "Your Recent Projects"}
      </h2>

      {loading ? (
        <p>Loading...</p>
      ) : projects.length === 0 ? (
        <p className="muted">
          No projects yet. Go to <strong>My Projects</strong> to create one.
        </p>
      ) : (
        <div className="grid-2">
          {projects.slice(0, 4).map((p) => (
            <ProjectCard key={p._id} project={p} reload={loadProjects} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
