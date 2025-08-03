import React from "react";
import { Outlet, Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

const Layout = () => {
  return (
    <div className="d-flex flex-column min-vh-100">

      {/* Styled Gradient Navbar */}
      <nav
        className="navbar navbar-expand-lg"
        style={{
          background: "linear-gradient(to right, #1e3c72, #2a5298)",
          padding: "1rem",
        }}
      >
        <div className="container">
          <Link className="navbar-brand text-white fw-bold fs-4" to="/">
            Fitness Pro
          </Link>
          <button
            className="navbar-toggler bg-light"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto align-items-center">
              <li className="nav-item">
                <Link className="nav-link text-white" to="/">Home</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link text-white" to="/dashboard">Dashboard</Link>
              </li>
              <li className="nav-item dropdown">
                <Link
                  className="nav-link dropdown-toggle text-white"
                  to="#"
                  id="fitnessDropdown"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Fitness Tools
                </Link>
                <ul className="dropdown-menu">
                  <li><Link className="dropdown-item" to="/bmi">BMI Calculator</Link></li>
                  <li><Link className="dropdown-item" to="/workout">Workout Plan</Link></li>
                  <li><Link className="dropdown-item" to="/progress">Progress Tracker</Link></li>
                  <li><Link className="dropdown-item" to="/mealplan">Meal Plan</Link></li>
                  <li><Link className="dropdown-item" to="/watertracker">Water Tracker</Link></li>
                </ul>
              </li>
              <li className="nav-item">
                <Link className="nav-link text-white" to="/workouthub">Workout Hub</Link>
              </li>
              <li className="nav-item mx-2">
                <Link to="/login" className="btn btn-outline-light btn-sm">Login</Link>
              </li>
              <li className="nav-item">
                <Link to="/signup" className="btn btn-warning btn-sm">Sign Up</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="container py-4 flex-grow-1">
        <Outlet />
      </main>

      {/* Matching Footer */}
      <footer
        className="text-white text-center py-4 mt-auto"
        style={{ background: "linear-gradient(to right, #1e3c72, #2a5298)" }}
      >
        <div className="container">
          <div className="mb-2">
            <Link to="/about" className="text-white text-decoration-none mx-3">
              About Us
            </Link>
            <Link to="/contact" className="text-white text-decoration-none mx-3">
              Contact Us
            </Link>
          </div>
          <small>© 2025 <span className="fw-bold">Fitness Pro</span>. All Rights Reserved.</small>
        </div>
      </footer>

    </div>
  );
};

export default Layout;
