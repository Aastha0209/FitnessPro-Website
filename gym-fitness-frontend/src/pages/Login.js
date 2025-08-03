import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css"; // Custom styles for box and animation

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const role = localStorage.getItem("role");
    if (role) setIsLoggedIn(true);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage("");

    try {
      const response = await axios.post(
        "http://localhost/gym-fitness-backend/login.php",
        JSON.stringify({ email, password }),
        { headers: { "Content-Type": "application/json" } }
      );

      setIsLoading(false);

      if (response.data.success) {
        const { role, user_id, name } = response.data;

        localStorage.setItem("role", role);
        localStorage.setItem("user_id", user_id);
        localStorage.setItem("name", name);

        setMessage("✅ " + response.data.message);

        setTimeout(() => {
          navigate(role === "admin" ? "/admin/dashboard" : "/dashboard");
        }, 1500);

        setEmail("");
        setPassword("");
      } else {
        setMessage("❌ " + response.data.message);
      }
    } catch (error) {
      console.error("Login error:", error);
      setIsLoading(false);
      setMessage("❌ Something went wrong. Please try again.");
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    setMessage("✅ Logged out successfully!");
    setIsLoggedIn(false);
    setTimeout(() => {
      navigate("/");
    }, 1500);
  };

  return (
    <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: "80vh" }}>
      <div className="login-box fade-in">
        <h2 className="text-center mb-4">Login</h2>

        {message && (
          <div
            className={`alert text-center ${
              message.startsWith("✅") ? "alert-success" : "alert-danger"
            }`}
          >
            {message}
          </div>
        )}

        {!isLoggedIn ? (
          <>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label>Email:</label>
                <input
                  type="email"
                  className="form-control"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="mb-3">
                <label>Password:</label>
                <input
                  type="password"
                  className="form-control"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary w-100" disabled={isLoading}>
                {isLoading ? "Logging in..." : "Login"}
              </button>
            </form>

            <div className="text-center mt-3">
              <span>Don't have an account?</span>
              <Link to="/signup" className="btn btn-outline-secondary btn-sm ms-2">
                Sign Up
              </Link>
            </div>
          </>
        ) : (
          <div className="text-center">
            <p>You are already logged in.</p>
            <button onClick={handleLogout} className="btn btn-danger">
              Logout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Login;

