import React, { useEffect, useState } from "react";
import axios from "axios";

const ManagePlans = () => {
  const [plans, setPlans] = useState([]);
  const [form, setForm] = useState({ name: "", level: "", description: "", duration: "", exercises: "" });
  const [editingId, setEditingId] = useState(null);

  const fetchPlans = () => {
    axios
      .post("http://localhost/gym-fitness-backend/manage_plans.php", { action: "get" })
      .then((res) => setPlans(res.data.data));
  };

  useEffect(() => {
    fetchPlans();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    const action = editingId ? "update" : "add";
    const payload = { action, ...form };
    if (editingId) payload.id = editingId;

    axios
      .post("http://localhost/gym-fitness-backend/manage_plans.php", payload)
      .then(() => {
        fetchPlans();
        setForm({ name: "", level: "", description: "", duration: "", exercises: "" });
        setEditingId(null);
      });
  };

  const handleEdit = (plan) => {
    setForm(plan);
    setEditingId(plan.id);
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this plan?")) {
      axios
        .post("http://localhost/gym-fitness-backend/manage_plans.php", { action: "delete", id })
        .then(fetchPlans);
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Manage Workout Plans</h2>

      <div className="card p-3 mb-4 shadow">
        <h5>{editingId ? "Update Plan" : "Add New Plan"}</h5>
        <div className="row g-3">
          <div className="col-md-6">
            <input name="name" className="form-control" placeholder="Plan Name" value={form.name} onChange={handleChange} />
          </div>
          <div className="col-md-6">
            <input name="level" className="form-control" placeholder="Level (Beginner, Intermediate)" value={form.level} onChange={handleChange} />
          </div>
          <div className="col-md-6">
            <input name="duration" className="form-control" placeholder="Duration (e.g., 30 min)" value={form.duration} onChange={handleChange} />
          </div>
          <div className="col-md-6">
            <input name="exercises" className="form-control" placeholder="Exercises (comma separated)" value={form.exercises} onChange={handleChange} />
          </div>
          <div className="col-12">
            <textarea name="description" className="form-control" placeholder="Description" value={form.description} onChange={handleChange}></textarea>
          </div>
          <div className="col-12 text-end">
            <button className="btn btn-success" onClick={handleSubmit}>
              {editingId ? "Update Plan" : "Add Plan"}
            </button>
          </div>
        </div>
      </div>

      <table className="table table-bordered">
        <thead className="table-dark">
          <tr>
            <th>Name</th>
            <th>Level</th>
            <th>Duration</th>
            <th>Exercises</th>
            <th>Description</th>
            <th style={{ width: "160px" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {plans.map((plan) => (
            <tr key={plan.id}>
              <td>{plan.name}</td>
              <td>{plan.level}</td>
              <td>{plan.duration}</td>
              <td>{plan.exercises}</td>
              <td>{plan.description}</td>
              <td>
                <button className="btn btn-warning btn-sm me-2" onClick={() => handleEdit(plan)}>Edit</button>
                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(plan.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ManagePlans;