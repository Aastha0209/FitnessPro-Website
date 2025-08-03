import React from "react";
import { motion } from "framer-motion";

const AboutUs = () => {
  return (
    <div className="container mt-5">
      {/* Animated Header */}
      <motion.h2
        className="text-center mb-4"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        About Us 🏋️‍♂️
      </motion.h2>

      {/* Animated Paragraphs */}
      <motion.p
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        At <strong>Fitness Pro</strong>, we believe that fitness is not just a destination but a lifelong journey. We are here to help you unlock your potential, whether you're just starting your fitness journey or you are an experienced athlete. Fitness is about being consistent, staying motivated, and enjoying every step along the way.
      </motion.p>

      <motion.p
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        Our mission is to provide you with the right tools to track your progress, stay motivated, and achieve your goals. From customized workout plans to balanced meal suggestions, we ensure that your fitness journey is well-rounded and effective.
      </motion.p>

      <motion.p
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
      >
        With Fitness Pro, you can:
        <ul>
          <li><strong>Track your workouts:</strong> From simple routines to advanced training programs, we’ve got you covered.</li>
          <li><strong>Manage your nutrition:</strong> Get personalized meal plans tailored to your goals, whether it’s losing weight, gaining muscle, or staying fit.</li>
          <li><strong>Monitor your progress:</strong> Set and track your fitness goals to stay motivated and consistent.</li>
          <li><strong>Be part of a supportive community:</strong> Join a community of like-minded individuals who are as committed to their fitness as you are.</li>
        </ul>
      </motion.p>

      <motion.p
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.0 }}
      >
        Fitness Pro isn’t just about the workout – it’s about creating lasting habits, improving your lifestyle, and feeling great inside and out. 💪
      </motion.p>
    </div>
  );
};

export default AboutUs;
