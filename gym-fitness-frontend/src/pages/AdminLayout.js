import React from "react";
import { Outlet, Link } from "react-router-dom";
import "./AdminLayout.css"; // optional: create for styling

function AdminLayout() {
  return (
    <div className="admin-layout">
      <header className="admin-header">
        <h2>Admin Panel</h2>
        <nav className="admin-nav">
          <Link to="/admin/dashboard">Dashboard</Link>
          <Link to="/admin/manage-users">Manage Users</Link>
          <Link to="/admin/manage-plans">Manage Plans</Link>
          <Link to="/admin/meal">Manage Meal</Link>
          <Link to="/admin/reports">Reports</Link>
          <Link to="/admin/settings">Settings</Link>
        </nav>
      </header>

      <main className="admin-content">
        <Outlet />
      </main>
    </div>
  );
}

export default AdminLayout;