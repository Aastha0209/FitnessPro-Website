import React, { useState, useEffect } from "react";

const WorkoutPlan = () => {
  const [goal, setGoal] = useState("");
  const [level, setLevel] = useState("");
  const [allPlans, setAllPlans] = useState([]);
  const [filteredPlans, setFilteredPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    // Fetch plans from backend
    fetch( "http://localhost/gym-fitness-backend/get_workout_plans.php")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setAllPlans(data.data);
        } else {
          setError("Failed to fetch workout plans.");
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error:", err);
        setError("Failed to load workout plans due to an error.");
        setLoading(false);
      });
  }, []);

  const generatePlan = (e) => {
    e.preventDefault();
    if (goal && level) {
      const filtered = allPlans.filter(
        (plan) =>
          plan.name.toLowerCase().includes(goal.toLowerCase()) &&
          plan.level.toLowerCase() === level.toLowerCase()
      );
      setFilteredPlans(filtered);
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card p-4 shadow">
            <h2 className="text-center mb-4">Workout Plan Generator</h2>
            {loading ? (
              <div className="text-center">Loading...</div>
            ) : error ? (
              <div className="alert alert-danger">{error}</div>
            ) : (
              <>
                <form onSubmit={generatePlan}>
                  <div className="mb-3">
                    <label className="form-label">Fitness Goal</label>
                    <select
                      className="form-select"
                      value={goal}
                      onChange={(e) => setGoal(e.target.value)}
                      required
                    >
                      <option value="">-- Select Goal --</option>
                      <option value="Weight Loss">Weight Loss</option>
                      <option value="Muscle Gain">Muscle Gain</option>
                      <option value="Stay Fit">Stay Fit</option>
                    </select>
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Fitness Level</label>
                    <select
                      className="form-select"
                      value={level}
                      onChange={(e) => setLevel(e.target.value)}
                      required
                    >
                      <option value="">-- Select Level --</option>
                      <option value="Beginner">Beginner</option>
                      <option value="Intermediate">Intermediate</option>
                    </select>
                  </div>
                  <button type="submit" className="btn btn-success w-100">
                    Generate Plan
                  </button>
                </form>

                {filteredPlans.length > 0 && (
                  <div className="mt-4">
                    <h4 className="text-center">Recommended Workouts 💪</h4>
                    <div className="row">
                      {filteredPlans.map((plan) => (
                        <div key={plan.id} className="col-md-6 mb-3">
                          <div className="card">
                            <div className="card-body">
                              <h5 className="card-title">
                                {plan.name} ({plan.level})
                              </h5>
                              <p className="card-text">{plan.description}</p>
                              <p>
                                <strong>Duration:</strong> {plan.duration}
                              </p>
                              <p>
                                <strong>Exercises:</strong> {plan.exercises}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {filteredPlans.length === 0 && goal && level && (
                  <div className="alert alert-warning mt-4 text-center">
                    No plans found for the selected goal and level.
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkoutPlan;