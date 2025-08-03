<?php
session_start();

if (!isset($_SESSION['admin_email'])) {
    // Redirect to login page if not logged in as admin
    header("Location: login.php");
    exit();
}

// Admin is logged in, fetch data
$admin_email = $_SESSION['admin_email'];

// Connect to the database
$conn = new mysqli("localhost", "root", "", "gym");

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Fetch user count
$user_count_result = $conn->query("SELECT COUNT(*) AS user_count FROM users");
$user_count = $user_count_result->fetch_assoc()['user_count'];

// Fetch workout plans count
$workout_count_result = $conn->query("SELECT COUNT(*) AS workout_count FROM workout_plans");
$workout_count = $workout_count_result->fetch_assoc()['workout_count'];

// Fetch meal plans count
$meal_count_result = $conn->query("SELECT COUNT(*) AS meal_count FROM meal_plans");
$meal_count = $meal_count_result->fetch_assoc()['meal_count'];

$conn->close();
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Dashboard</title>
    <link rel="stylesheet" href="path_to_bootstrap.css">
</head>
<body>

    <div class="container mt-5">
        <h2 class="text-center">Admin Dashboard</h2>

        <!-- Admin Info Section -->
        <div class="row">
            <div class="col-md-4">
                <div class="card p-4">
                    <h5 class="card-title">Welcome, Admin</h5>
                    <p>Email: <?php echo $admin_email; ?></p>
                </div>
            </div>

            <div class="col-md-8">
                <div class="row">
                    <div class="col-md-4">
                        <div class="card p-4 text-center">
                            <h3><?php echo $user_count; ?></h3>
                            <p>Total Users</p>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="card p-4 text-center">
                            <h3><?php echo $workout_count; ?></h3>
                            <p>Workout Plans</p>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="card p-4 text-center">
                            <h3><?php echo $meal_count; ?></h3>
                            <p>Meal Plans</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Admin Actions Section -->
        <div class="row mt-4">
            <div class="col-md-6">
                <a href="manage_users.php" class="btn btn-primary w-100">Manage Users</a>
            </div>
            <div class="col-md-6">
                <a href="manage_workouts.php" class="btn btn-success w-100">Manage Workout Plans</a>
            </div>
        </div>
        <div class="row mt-2">
            <div class="col-md-6">
                <a href="manage_meals.php" class="btn btn-warning w-100">Manage Meal Plans</a>
            </div>
        </div>
    </div>

    <script src="path_to_bootstrap.js"></script>
</body>
</html>