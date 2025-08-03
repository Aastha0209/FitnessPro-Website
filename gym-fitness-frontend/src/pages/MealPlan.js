import React, { useState } from "react";
import axios from "axios";

const MealPlan = () => {
  const [goal, setGoal] = useState("Lose Weight");
  const [diet, setDiet] = useState("Veg");
  const [plan, setPlan] = useState(null);

  const generatePlan = async () => {
    try {
      const response = await axios.post(
        "http://localhost/gym-fitness-backend/MealPlan.php", // PHP endpoint
        { goal, diet }
      );

      if (response.data.success) {
        setPlan(response.data.meal_plan); // Set meal plan
      } else {
        alert("❌ " + response.data.message);
      }
    } catch (error) {
      alert("❌ Something went wrong while fetching the meal plan");
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card p-4 shadow">
            <h2 className="text-center mb-4">Daily Meal Plan 🍽️</h2>

            <div className="row mb-3">
              <div className="col">
                <label className="form-label">Goal</label>
                <select
                  className="form-select"
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                >
                  <option>Lose Weight</option>
                  <option>Gain Muscle</option>
                  <option>Stay Fit</option>
                </select>
              </div>
              <div className="col">
                <label className="form-label">Diet Type</label>
                <select
                  className="form-select"
                  value={diet}
                  onChange={(e) => setDiet(e.target.value)}
                >
                  <option>Veg</option>
                  <option>Non-Veg</option>
                  <option>Vegan</option>
                </select>
              </div>
            </div>

            <button className="btn btn-primary w-100" onClick={generatePlan}>
              Generate Meal Plan
            </button>

            {plan && (
              <div className="mt-4">
                <h4 className="text-center">Your Meal Plan</h4>
                <ul className="list-group">
                  {plan.map((item, index) => (
                    <li key={index} className="list-group-item">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MealPlan;
