import React from "react";
import { Link } from "react-router-dom";
import { FaWeight, FaDumbbell, FaUtensils, FaChartLine, FaTint, FaVideo } from "react-icons/fa";

const ToolsDashboard = () => {
  const tools = [
    {
      icon: <FaWeight className="fa-3x text-primary mb-2" />,
      title: "BMI Calculator",
      description: "Check your Body Mass Index",
      path: "/bmi",
    },
    {
      icon: <FaDumbbell className="fa-3x text-success mb-2" />,
      title: "Workout Plan",
      description: "Get personalized workout plans",
      path: "/workout",
    },
    {
      icon: <FaUtensils className="fa-3x text-warning mb-2" />,
      title: "Meal Plan",
      description: "View diet charts based on your goals",
      path: "/mealplan",
    },
    {
      icon: <FaChartLine className="fa-3x text-info mb-2" />,
      title: "Progress Tracker",
      description: "Track your fitness progress",
      path: "/progress",
    },
    {
      icon: <FaTint className="fa-3x text-primary mb-2" />,
      title: "Water Tracker",
      description: "Track daily water intake",
      path: "/watertracker",
    },
    {
      icon: <FaVideo className="fa-3x text-danger mb-2" />,
      title: "Workout Hub",
      description: "Find workout & yoga videos",
      path: "/workouthub",
    },
  ];

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Your Fitness Tools</h2>
      <div className="row">
        {tools.map((tool, index) => (
          <div className="col-md-4 mb-4" key={index}>
            <div className="card text-center shadow p-3 h-100">
              {tool.icon}
              <h5 className="card-title mt-2">{tool.title}</h5>
              <p className="card-text">{tool.description}</p>
              <Link to={tool.path} className="btn btn-outline-dark">
                Go to {tool.title}
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ToolsDashboard;