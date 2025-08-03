<?php
// Include the admin authentication script to protect the page
include('admin_auth.php');
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Dashboard</title>
    <link rel="stylesheet" href="path/to/bootstrap.css">
</head>
<body>
    <div class="container mt-5">
        <div class="row justify-content-center">
            <div class="col-md-8">
                <h2 class="text-center">Admin Dashboard</h2>
                <div class="list-group">
                    <a href="add_workout.php" class="list-group-item list-group-item-action">Add New Workout Plan</a>
                    <a href="manage_workouts.php" class="list-group-item list-group-item-action">Manage Workout Plans</a>
                    <a href="add_meal.php" class="list-group-item list-group-item-action">Add New Meal Plan</a>
                    <a href="manage_meals.php" class="list-group-item list-group-item-action">Manage Meal Plans</a>
                    <a href="logout.php" class="list-group-item list-group-item-action">Logout</a>
                </div>
            </div>
        </div>
    </div>
</body>
</html>