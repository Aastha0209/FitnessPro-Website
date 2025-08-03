<?php
// Database connection
require 'db_connection.php'; // Include your database connection

// Get the user ID from the request (sent from frontend)
$user_id = $_GET['user_id'];

// Fetch user progress data
$query = "SELECT 
            SUM(calories_burned) AS calories_burned,
            COUNT(workout_completed) AS workout_streak,
            MAX(weight) AS weight_loss, 
            SUM(workout_completed) AS workouts_completed
          FROM user_progress
          WHERE user_id = ?";
          
$stmt = $pdo->prepare($query);
$stmt->execute([$user_id]);

// Fetch the data
$data = $stmt->fetch(PDO::FETCH_ASSOC);

// If data is found, return it as JSON
if ($data) {
    $response = [
        'calories_burned' => $data['calories_burned'],
        'workout_streak' => $data['workout_streak'],
        'weight_loss' => $data['weight_loss'], // Assuming the weight loss is based on the latest weight
        'workouts_completed' => $data['workouts_completed'],
    ];
    echo json_encode($response);
} else {
    echo json_encode(['message' => 'No data found']);
}
?>
