import React, { useEffect, useState } from "react";
import axios from "axios";

const ManageMeals = () => {
  const [meals, setMeals] = useState([]);
  const [form, setForm] = useState({
    name: "",
    type: "",
    goal: "",
    items: ""
  });
  const [editingId, setEditingId] = useState(null);

  // ✅ Fetch meal plans from backend
  const fetchMeals = async () => {
    try {
      const res = await axios.get("http://localhost/gym-fitness-backend/get_meal_plans.php");
      if (res.data.success && Array.isArray(res.data.data)) {
        setMeals(res.data.data);
      } else {
        setMeals([]);
        console.warn("⚠️ Invalid response structure:", res.data);
      }
    } catch (err) {
      console.error("❌ Error fetching meals:", err);
    }
  };

  useEffect(() => {
    fetchMeals();
  }, []);

  // ✅ Handle form input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ✅ Submit: Add or Update meal plan
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const endpoint = editingId ? "update_meal_plan.php" : "add_meal_plan.php";
      const dataToSend = {
        id: editingId,
        ...form,
        meals: form.items.split(",").map(item => item.trim())  // send array
      };

      const res = await axios.post(`http://localhost/gym-fitness-backend/${endpoint}`, dataToSend);

      if (res.data.success) {
        fetchMeals();
        setForm({ name: "", type: "", goal: "", items: "" });
        setEditingId(null);
      } else {
        alert("❌ Failed to save meal plan");
      }
    } catch (err) {
      console.error("❌ Error saving meal:", err);
    }
  };

  // ✅ Set form for editing
  const handleEdit = (meal) => {
    setForm({
      name: meal.name,
      type: meal.type,
      goal: meal.goal,
      items: Array.isArray(meal.meals) ? meal.meals.join(", ") : ""
    });
    setEditingId(meal.id);
  };

  // ✅ Delete meal
  const deleteMeal = async (id) => {
    if (!window.confirm("Are you sure you want to delete this meal plan?")) return;
    try {
      const res = await axios.post("http://localhost/gym-fitness-backend/delete_meal_plan.php", { id });
      if (res.data.success) {
        fetchMeals();
      } else {
        alert("❌ Failed to delete meal plan");
      }
    } catch (err) {
      console.error("❌ Error deleting meal:", err);
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Manage Meal Plans 🍽️</h2>

      {/* Form to Add/Edit */}
      <form className="card p-4 mb-4 shadow" onSubmit={handleSubmit}>
        <div className="row">
          <div className="col-md-3 mb-3">
            <input
              type="text"
              name="name"
              className="form-control"
              placeholder="Plan Name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-2 mb-3">
            <select
              name="type"
              className="form-select"
              value={form.type}
              onChange={handleChange}
              required
            >
              <option value="">Diet Type</option>
              <option value="Veg">Veg</option>
              <option value="Non-Veg">Non-Veg</option>
              <option value="Vegan">Vegan</option>
            </select>
          </div>
          <div className="col-md-2 mb-3">
            <select
              name="goal"
              className="form-select"
              value={form.goal}
              onChange={handleChange}
              required
            >
              <option value="">Goal</option>
              <option value="Lose Weight">Lose Weight</option>
              <option value="Gain Muscle">Gain Muscle</option>
              <option value="Stay Fit">Stay Fit</option>
            </select>
          </div>
          <div className="col-md-4 mb-3">
            <input
              type="text"
              name="items"
              className="form-control"
              placeholder="Meals (comma separated)"
              value={form.items}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-1 mb-3">
            <button type="submit" className="btn btn-success w-100">
              {editingId ? "Update" : "Add"}
            </button>
          </div>
        </div>
      </form>

      {/* Meal Plan Table */}
      <table className="table table-bordered table-striped shadow-sm">
        <thead className="table-dark">
          <tr>
            <th>Name</th>
            <th>Type</th>
            <th>Goal</th>
            <th>Meals</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {meals.length > 0 ? (
            meals.map((meal) => (
              <tr key={meal.id}>
                <td>{meal.name}</td>
                <td>{meal.type}</td>
                <td>{meal.goal}</td>
                <td>
                  <ul>
                    {(Array.isArray(meal.meals)
                      ? meal.meals
                      : JSON.parse(meal.meals || "[]")
                    ).map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                </td>
                <td>
                  <button className="btn btn-sm btn-primary me-2" onClick={() => handleEdit(meal)}>Edit</button>
                  <button className="btn btn-sm btn-danger" onClick={() => deleteMeal(meal.id)}>Delete</button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center">No meal plans found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ManageMeals;

