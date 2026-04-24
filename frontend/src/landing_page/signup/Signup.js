import { useState } from "react";
import { useNavigate , Link } from "react-router-dom";
import axios from "axios";

const Signup = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    password: "",
  });
 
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
      await axios.post(
        `${API_URL}/user`,
        form,
        { withCredentials: true }
      );

      navigate("/login");

    } catch (err) {
      alert(err.response?.data?.message || "Error");
    }
  };

  return (
    <div className="container-fluid vh-100 d-flex align-items-center justify-content-center"
      style={{
        background: "linear-gradient(135deg, #667eea, #764ba2)"
      }}
    >

      {/* Card */}
      <div
        className="card shadow-lg p-4"
        style={{
          width: "100%",
          maxWidth: "420px",
          borderRadius: "20px",
          background: "#ffffff",
        }}
      >

        {/* Header */}
        <div className="text-center mb-4">
          <h2 className="fw-bold">Create Account 🚀</h2>
          <p className="text-muted">Signup to get started</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>

          {/* Username */}
          <div className="mb-3">
            <label className="form-label">Username</label>
            <input
              type="text"
              name="username"
              className="form-control form-control-lg"
              placeholder="Enter username"
              onChange={handleChange}
              required
              style={{ borderRadius: "10px" }}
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
              onChange={handleChange}
              required
              style={{ borderRadius: "10px" }}
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="btn btn-success w-100 py-2 fw-bold"
            style={{
              borderRadius: "10px",
              background: "linear-gradient(90deg, #00c853, #64dd17)",
              border: "none"
            }}
          >
            Create Account
          </button>

        </form>

        {/* Footer */}
      <p className="text-center mt-3 text-muted" style={{ fontSize: "14px" }}>
  Already have an account?{" "}
  <Link to="/login" className="text-primary text-decoration-none fw-bold">
    Login
  </Link>
</p>

      </div>

    </div>
  );
};

export default Signup;