// src/components/Sidebar.js
import React from "react";
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div
      style={{
        width: "250px",
        height: "100vh",
        backgroundColor: "#f8f9fa",
        padding: "20px",
        position: "fixed",
      }}
    >
      <h4>Admin Panel</h4>
      <ul className="list-group">
        <li className="list-group-item">
          <Link to="/admin/dashboard">Dashboard</Link>
        </li>
        <li className="list-group-item">
          <Link to="/admin/manage-users">Manage Users</Link>
        </li>
        <li className="list-group-item">
          <Link to="/admin/manage-plans">Manage Plans</Link>
        </li>
        <li className="list-group-item">
          <Link to="/admin/meal">Manage Meal</Link>
        </li>

        <li className="list-group-item">
          <Link to="/admin/logout">Logout</Link>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;