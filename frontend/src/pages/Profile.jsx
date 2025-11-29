import React, { useEffect, useState } from "react";
import { apiRequest } from "../services/api.js";
import { useAuth } from "../context/AuthContext.jsx";

const Profile = () => {
  const { user, token, login, logout } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [status, setStatus] = useState("");

  useEffect(() => {
    if (user) setForm({ name: user.name || "", email: user.email || "", password: "" });
  }, [user]);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("");
    try {
      const payload = { name: form.name, email: form.email };
      if (form.password) payload.password = form.password;

      const updated = await apiRequest("/auth/me", "PUT", payload, token);
      // update auth context with new user and token
      if (updated && updated.token) {
        login({ _id: updated._id, name: updated.name, email: updated.email, role: updated.role }, updated.token);
        setStatus("Profile updated");
      } else {
        setStatus("Profile updated — please re-login");
        logout();
      }
    } catch (err) {
      setStatus(err.message);
    }
  };

  if (!user) return <div className="content"><p className="muted">Loading profile…</p></div>;

  return (
    <div className="content">
      <h2>Profile</h2>
      <form className="form" onSubmit={handleSubmit}>
        <label>
          Name
          <input name="name" value={form.name} onChange={handleChange} required />
        </label>

        <label>
          Email
          <input name="email" value={form.email} onChange={handleChange} required />
        </label>

        <label>
          New Password (leave blank to keep current)
          <input name="password" type="password" value={form.password} onChange={handleChange} />
        </label>

        <button className="btn btn-primary">Save Profile</button>
        {status && <p className="muted">{status}</p>}
      </form>
    </div>
  );
};

export default Profile;
