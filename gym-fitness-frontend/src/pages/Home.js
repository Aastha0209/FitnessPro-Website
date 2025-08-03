import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import "bootstrap/dist/css/bootstrap.min.css";

const Home = () => {
  return (
    <div>
      {/* Custom Navbar with dark blue-aqua theme */}
      <nav
        className="navbar navbar-expand-lg"
        style={{
          background: "linear-gradient(to right, #1e3c72, #2a5298)",
          padding: "1rem",
        }}
      >
        <div className="container d-flex justify-content-between">
          <Link className="navbar-brand text-white fw-bold fs-4" to="/">
            Fitness Pro
          </Link>
          <div>
            <Link to="/login" className="btn btn-outline-light btn-sm mx-2">
              Login
            </Link>
            <Link to="/signup" className="btn btn-warning btn-sm">
              Sign Up
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <motion.section
        className="text-white text-center py-5"
        style={{
          background: "linear-gradient(to right, #2c3e50, #3498db)",
        }}
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <div className="container">
          <h1 className="display-4 fw-bold mb-3">
            Transform Your Body with <span className="text-warning">Fitness Pro</span>
          </h1>
          <p className="lead mb-4">Workouts, meals, hydration, and progress — all in one place.</p>
          <Link to="/signup" className="btn btn-warning btn-lg mx-2">
            Get Started
          </Link>
          <Link to="/login" className="btn btn-outline-light btn-lg mx-2">
            Login
          </Link>
        </div>
      </motion.section>

      {/* Services Section */}
      <section className="container py-5 text-center">
        <h2 className="mb-4 text-dark fw-bold">What We Offer</h2>
        <div className="row">
          {[
            { icon: "🏋️‍♂️", title: "Workout Plans", desc: "Personalized routines to build strength and endurance." },
            { icon: "🥗", title: "Meal Tracking", desc: "Healthy meals based on your goals and preferences." },
            { icon: "📊", title: "Progress Insights", desc: "Track and visualize your improvements." },
            { icon: "💧", title: "Water Intake", desc: "Stay hydrated with daily water goals." },
          ].map((item, i) => (
            <motion.div
              key={i}
              className="col-md-3 mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 * i, duration: 0.6 }}
            >
              <div className="bg-light rounded shadow p-4 h-100">
                <div className="fs-1">{item.icon}</div>
                <h5 className="fw-bold mt-3">{item.title}</h5>
                <p className="text-muted small">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="bg-white py-5">
        <div className="container row align-items-center mx-auto">
          <div className="col-md-6 mb-4 mb-md-0">
            <img
              src="https://images.pexels.com/photos/414029/pexels-photo-414029.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt="Fitness"
              className="img-fluid rounded shadow"
            />
          </div>
          <div className="col-md-6">
            <h3 className="fw-bold text-dark">Why Choose Fitness Pro?</h3>
            <p className="text-muted">
              Whether you're a beginner or a fitness pro, our platform provides the tools and guidance you need. Set goals,
              get personalized support, and see real results.
            </p>
            <Link to="/about" className="btn btn-outline-primary mt-3">
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section
        className="py-5 text-white text-center"
        style={{ background: "linear-gradient(to right, #4b6cb7, #182848)" }}
      >
        <div className="container">
          <h4 className="fw-bold mb-3">Ready to take the first step?</h4>
          <p className="mb-4">Join now and unlock your best self with Fitness Pro.</p>
          <Link to="/signup" className="btn btn-light btn-lg text-dark">
            Join Now
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-white text-center py-4 mt-5">
        <div className="container">
          <div className="mb-2">
            <Link to="/about" className="text-white text-decoration-none mx-3">
              About Us
            </Link>
            <Link to="/contact" className="text-white text-decoration-none mx-3">
              Contact Us
            </Link>
          </div>
          <small>&copy; 2025 Fitness Pro. All rights reserved.</small>
        </div>
      </footer>
    </div>
  );
};

export default Home;


