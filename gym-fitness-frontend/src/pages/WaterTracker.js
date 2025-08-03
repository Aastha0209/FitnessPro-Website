import React, { useState } from "react";

const WaterTracker = () => {
  const dailyGoal = 2000; // in ml (2 Liters)
  const [consumed, setConsumed] = useState(0);

  const addWater = (amount) => {
    setConsumed((prev) => Math.min(prev + amount, dailyGoal));
  };

  const reset = () => {
    setConsumed(0);
  };

  const percentage = Math.round((consumed / dailyGoal) * 100);

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card p-4 shadow">
            <h2 className="text-center">Water Intake Tracker 💧</h2>
            <p className="text-center">
              Goal: <strong>2 Liters (2000 ml)</strong>
            </p>

            <div className="progress mb-3">
              <div
                className="progress-bar"
                role="progressbar"
                style={{ width: `${percentage}%` }}
              >
                {consumed} ml
              </div>
            </div>

            <div className="d-flex justify-content-around">
              <button onClick={() => addWater(250)} className="btn btn-primary">
                +250ml
              </button>
              <button onClick={() => addWater(500)} className="btn btn-info">
                +500ml
              </button>
              <button onClick={reset} className="btn btn-danger">
                Reset
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WaterTracker;
