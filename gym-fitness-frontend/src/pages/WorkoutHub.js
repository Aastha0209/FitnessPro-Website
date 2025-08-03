import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const WorkoutHub = () => {
  const [videos, setVideos] = useState([]);
  const [query, setQuery] = useState("");

  const API_KEY = "voukM04wRiTyTuisowVOZ9eCXpRpAalEy0KMWwZPvSglyJakHS7dcWo3";

  const searchVideos = async (searchQuery) => {
    const res = await fetch(
      `https://api.pexels.com/videos/search?query=${searchQuery}&per_page=10`,
      {
        headers: {
          Authorization: API_KEY,
        },
      }
    );
    const data = await res.json();
    setVideos(data.videos);
  };

  const handleSearch = () => {
    if (query.trim() !== "") {
      searchVideos(query);
    }
  };

  const handleCategoryClick = (category) => {
    setQuery(category);
    searchVideos(category);
  };

  // Load default videos on mount
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    searchVideos("fitness");
  }, []);

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Workout Hub 💪</h2>

      {/* Category Buttons */}
      <div className="text-center mb-3">
        {["Yoga", "Cardio", "Stretching", "Strength", "HIIT"].map((cat) => (
          <button
            key={cat}
            className="btn btn-outline-primary mx-1 mb-2"
            onClick={() => handleCategoryClick(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Search Bar */}
      <div className="input-group mb-4">
        <input
          type="text"
          className="form-control"
          placeholder="Search for workouts, yoga, stretching..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button className="btn btn-primary" onClick={handleSearch}>
          Search
        </button>
      </div>

      {/* Video Results */}
      <div className="row">
        {videos.length > 0 ? (
          videos.map((video) => (
            <motion.div
              className="col-md-6 mb-4"
              key={video.id}
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <video
                src={video.video_files[0].link}
                controls
                width="100%"
                style={{ borderRadius: "10px" }}
              />
            </motion.div>
          ))
        ) : (
          <p className="text-center">No videos found. Try another search!</p>
        )}
      </div>
    </div>
  );
};

export default WorkoutHub;
