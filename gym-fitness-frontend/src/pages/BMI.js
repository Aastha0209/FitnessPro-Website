import React, { useState } from "react";

const BMI = () => {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [category, setCategory] = useState("");

  const calculateBMI = (e) => {
    e.preventDefault();
    if (height && weight) {
      const heightInMeters = height / 100; // Convert cm to meters
      const bmiValue = (weight / (heightInMeters * heightInMeters)).toFixed(2);
      setBmi(bmiValue);

      // Determine category
      if (bmiValue < 18.5) setCategory("Underweight 🥗");
      else if (bmiValue < 24.9) setCategory("Normal Weight ✅");
      else if (bmiValue < 29.9) setCategory("Overweight ⚠️");
      else setCategory("Obese ❌");
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card p-4 shadow">
            <h2 className="text-center">BMI Calculator</h2>
            <form onSubmit={calculateBMI}>
              <div className="mb-3">
                <label className="form-label">Height (cm)</label>
                <input
                  type="number"
                  className="form-control"
                  placeholder="Enter height in cm"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Weight (kg)</label>
                <input
                  type="number"
                  className="form-control"
                  placeholder="Enter weight in kg"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary w-100">Calculate BMI</button>
            </form>
            {bmi && (
              <div className="text-center mt-3">
                <h4>Your BMI: {bmi}</h4>
                <p className="fw-bold">{category}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BMI;
