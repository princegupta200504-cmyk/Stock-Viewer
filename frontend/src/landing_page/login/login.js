

import { useState } from "react";
import axios from "axios";

const Login = () => {
  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

    const API_URL = "https://stock-viewer-8c1h.onrender.com";


  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      await axios.post(
        `${API_URL}/login`,
        form,
        { withCredentials: true }
      );

      window.location.href = 'https://stock-viewer-navy.vercel.app';

    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-fluid vh-100 d-flex align-items-center justify-content-center "   style={{
    background: "linear-gradient(135deg, #667eea, #764ba2)"
  }}>
        
      <div
        className="card shadow-lg p-4"
        style={{
          width: "100%",
          maxWidth: "420px",
          borderRadius: "20px",
          background: "#ffffff"
        }}
      >

        <div className="text-center mb-4">
          <h2 className="fw-bold">Welcome Back 👋</h2>
          <p className="text-muted">Login to continue</p>
        </div>

        <form onSubmit={handleSubmit}>

          {/* Username */}
          <div className="mb-3">
            <label className="form-label">Username</label>
            <input
              type="text"
              name="username"
              className="form-control form-control-lg"
              placeholder="Enter username"
              autoComplete="off"
              value={form.username}
              onChange={handleChange}
              required
            />
          </div>

          {/* Password */}
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              name="password"
              className="form-control form-control-lg"
              placeholder="Enter password"
              autoComplete="new-password"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="btn btn-primary w-100 py-2 fw-bold"
            disabled={loading}
            style={{ borderRadius: "10px" }}
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        <p className="text-center mt-3 text-muted" style={{ fontSize: "14px" }}>
          Don’t have an account? <span className="text-primary">Signup</span>
        </p>

      </div>

    </div>
  );
};

export default Login;