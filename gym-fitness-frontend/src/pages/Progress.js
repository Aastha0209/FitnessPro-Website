import React, { useState, useEffect } from "react";
import axios from "axios";

const Progress = () => {
  const [entry, setEntry] = useState({ date: "", weight: "", note: "" });
  const [history, setHistory] = useState([]);
  const user_id = 1; // Assuming you have the user ID after authentication

  // Fetch progress history on component mount
  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const response = await axios.get("http://localhost/gym-fitness-backend/getProgress.php?user_id=${user_id}");
        if (response.data.success) {
          setHistory(response.data.progress);
        } else {
          alert("❌ " + response.data.message);
        }
      } catch (error) {
        alert("❌ Failed to load progress history");
      }
    };
    fetchHistory();
  }, [user_id]);

  const handleChange = (e) => {
    setEntry({ ...entry, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("http://localhost/gym-fitness-backend/saveProgress.php", {
        user_id,
        date: entry.date,
        weight: entry.weight,
        note: entry.note
      });

      if (response.data.success) {
        setHistory([...history, entry]);
        setEntry({ date: "", weight: "", note: "" });
      } else {
        alert("❌ " + response.data.message);
      }
    } catch (error) {
      alert("❌ Failed to save progress");
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card p-4 shadow">
            <h2 className="text-center">Progress Tracker 📊</h2>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Date</label>
                <input
                  type="date"
                  name="date"
                  className="form-control"
                  value={entry.date}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Weight (kg)</label>
                <input
                  type="number"
                  name="weight"
                  className="form-control"
                  placeholder="Enter your weight"
                  value={entry.weight}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Note</label>
                <input
                  type="text"
                  name="note"
                  className="form-control"
                  placeholder="e.g., Ran 5km, did chest workout"
                  value={entry.note}
                  onChange={handleChange}
                />
              </div>
              <button type="submit" className="btn btn-primary w-100">
                Add Progress
              </button>
            </form>

            {history.length > 0 && (
              <div className="mt-4">
                <h4 className="text-center">Progress History 📅</h4>
                <table className="table table-striped">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Weight</th>
                      <th>Note</th>
                    </tr>
                  </thead>
                  <tbody>
                    {history.map((item, index) => (
                      <tr key={index}>
                        <td>{item.date}</td>
                        <td>{item.weight} kg</td>
                        <td>{item.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Progress;