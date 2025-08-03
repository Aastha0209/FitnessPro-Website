import "bootstrap/dist/css/bootstrap.min.css";
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import BMI from "./pages/BMI";
import WorkoutPlan from "./pages/WorkoutPlan";
import Progress from "./pages/Progress";
import MealPlan from "./pages/MealPlan";
import WaterTracker from "./pages/WaterTracker";
import WorkoutHub from "./pages/WorkoutHub";
import About from "./pages/About";
import Contact from "./pages/Contact";

import Layout from "./pages/Layout";
import AdminDashboard from "./pages/AdminDashboard";
import ManageUsers from "./pages/ManageUsers";
import ManagePlans from "./pages/ManagePlans";
import ManageMeals from "./pages/ManageMeals";
import ToolsDashboard from "./pages/ToolsDashboard";



function App() {
  return (
    <Router>
      <Routes>
        {/* Pages without Layout (No Navbar/Footer) */}
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />

        {/* Pages with Layout (Navbar + Footer) */}
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/bmi" element={<BMI />} />
          <Route path="/workout" element={<WorkoutPlan />} />
          <Route path="/progress" element={<Progress />} />
          <Route path="/mealplan" element={<MealPlan />} />
          <Route path="/watertracker" element={<WaterTracker />} />
          <Route path="/workouthub" element={<WorkoutHub />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/tools" element={<ToolsDashboard />} />

          {/* Admin Pages */}
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/users" element={<ManageUsers />} />
          <Route path="/admin/plans" element={<ManagePlans />} />
          <Route path="/admin/meal" element={<ManageMeals />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;