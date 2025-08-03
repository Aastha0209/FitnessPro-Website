import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaUsers, FaDumbbell, FaUtensils, FaSignOutAlt } from "react-icons/fa";

const AdminDashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear(); // Clear user info
    navigate("/"); // Redirect to Home
  };

  return (
    <div className="container mt-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="text-center">👨‍💼 Admin Dashboard</h1>
        <button className="btn btn-danger" onClick={handleLogout}>
          <FaSignOutAlt className="me-2" /> Logout
        </button>
      </div>

      <div className="row justify-content-center">
        {/* Manage Users */}
        <div className="col-md-4 mb-4">
          <div className="card text-center shadow">
            <div className="card-body">
              <FaUsers className="fa-3x text-primary mb-3" />
              <h5 className="card-title">Manage Users</h5>
              <p className="card-text">View, edit, or remove registered users.</p>
              <Link to="/admin/users" className="btn btn-outline-primary">
                Go to Users
              </Link>
            </div>
          </div>
        </div>

        {/* Manage Workout Plans */}
        <div className="col-md-4 mb-4">
          <div className="card text-center shadow">
            <div className="card-body">
              <FaDumbbell className="fa-3x text-success mb-3" />
              <h5 className="card-title">Workout Plans</h5>
              <p className="card-text">Manage all workout plans provided to users.</p>
              <Link to="/admin/plans" className="btn btn-outline-success">
                Manage Plans
              </Link>
            </div>
          </div>
        </div>

        {/* Manage Meal Plans */}
        <div className="col-md-4 mb-4">
          <div className="card text-center shadow">
            <div className="card-body">
              <FaUtensils className="fa-3x text-danger mb-3" />
              <h5 className="card-title">Meal Plans</h5>
              <p className="card-text">View and update nutrition & diet plans.</p>
              <Link to="/admin/meal" className="btn btn-outline-danger">
                Manage Meals
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
