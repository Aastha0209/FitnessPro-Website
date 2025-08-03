import React from "react";
import { Link } from "react-router-dom";
import "bootstrap-icons/font/bootstrap-icons.css";

const Dashboard = () => {
  return (
    <div className="container py-5">
      <h2 className="text-center fw-bold mb-4 text-primary">
        <i className="bi bi-speedometer2 me-2"></i>Dashboard
      </h2>
      <p className="text-center text-muted mb-5">
        Welcome to your personal fitness space. Explore tools and stay on track!
      </p>

      <div className="row g-4">
        {/* Workout Plan */}
        <div className="col-md-4">
          <div className="card shadow-sm border-0 h-100 bg-success text-white">
            <div className="card-header bg-transparent border-0 fs-5 fw-semibold">
              <i className="bi bi-calendar-check-fill me-2"></i>Workout Plan
            </div>
            <div className="card-body">
              <p className="card-text mb-3">View and generate workouts tailored to your fitness level.</p>
              <Link to="/workout" className="btn btn-light btn-sm">Go to Workout</Link>
            </div>
          </div>
        </div>

        {/* Meal Plan */}
        <div className="col-md-4">
          <div className="card shadow-sm border-0 h-100 bg-warning text-dark">
            <div className="card-header bg-transparent border-0 fs-5 fw-semibold">
              <i className="bi bi-egg-fried me-2"></i>Meal Plan
            </div>
            <div className="card-body">
              <p className="card-text mb-3">Explore personalized meal plans based on your goals.</p>
              <Link to="/mealplan" className="btn btn-dark btn-sm">View Meal Plan</Link>
            </div>
          </div>
        </div>

        {/* Water Tracker */}
        <div className="col-md-4">
          <div className="card shadow-sm border-0 h-100 bg-info text-white">
            <div className="card-header bg-transparent border-0 fs-5 fw-semibold">
              <i className="bi bi-droplet-half me-2"></i>Water Tracker
            </div>
            <div className="card-body">
              <p className="card-text mb-3">Track your hydration easily and stay refreshed.</p>
              <Link to="/watertracker" className="btn btn-light btn-sm">Track Water</Link>
            </div>
          </div>
        </div>

        {/* BMI Calculator */}
        <div className="col-md-4">
          <div className="card shadow-sm border-0 h-100 bg-secondary text-white">
            <div className="card-header bg-transparent border-0 fs-5 fw-semibold">
              <i className="bi bi-calculator-fill me-2"></i>BMI Calculator
            </div>
            <div className="card-body">
              <p className="card-text mb-3">Know your Body Mass Index in seconds.</p>
              <Link to="/bmi" className="btn btn-light btn-sm">Calculate BMI</Link>
            </div>
          </div>
        </div>

        {/* Progress Tracker */}
        <div className="col-md-4">
          <div className="card shadow-sm border-0 h-100 bg-dark text-white">
            <div className="card-header bg-transparent border-0 fs-5 fw-semibold">
              <i className="bi bi-graph-up-arrow me-2"></i>Progress Tracker
            </div>
            <div className="card-body">
              <p className="card-text mb-3">Log progress and view your fitness journey.</p>
              <Link to="/progress" className="btn btn-light btn-sm">Track Progress</Link>
            </div>
          </div>
        </div>

        {/* Workout Hub */}
        <div className="col-md-4">
          <div className="card shadow-sm border-0 h-100 bg-light text-dark">
            <div className="card-header bg-transparent border-0 fs-5 fw-semibold">
              <i className="bi bi-camera-video-fill me-2"></i>Workout Hub
            </div>
            <div className="card-body">
              <p className="card-text mb-3">Watch yoga and exercise videos to stay active.</p>
              <Link to="/workouthub" className="btn btn-outline-dark btn-sm">Explore Videos</Link>
            </div>
          </div>
        </div>
      </div>

      {/* Optional Tip or Message */}
      <div className="alert alert-secondary mt-5 text-center shadow-sm">
        💡 Tip: Consistency is the key to transformation. Keep going!
      </div>
    </div>
  );
};

export default Dashboard;


