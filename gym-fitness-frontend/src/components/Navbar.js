<nav className="navbar navbar-expand-lg navbar-light bg-light px-4 shadow-sm">
  <div className="container-fluid">
    <Link className="navbar-brand fw-bold fs-3 text-primary" to="/">
      Fitness Pro
    </Link>
    <button
      className="navbar-toggler"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#navbarNav"
    >
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarNav">
      <ul className="navbar-nav ms-auto">
        <li className="nav-item"><Link className="nav-link" to="/">Home</Link></li>
        <li className="nav-item"><Link className="nav-link" to="/dashboard">Dashboard</Link></li>
        <li className="nav-item dropdown">
          <a className="nav-link dropdown-toggle" href="#" id="toolsDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Fitness Tools
          </a>
          <ul className="dropdown-menu" aria-labelledby="toolsDropdown">
            <li><Link className="dropdown-item" to="/bmi">BMI Calculator</Link></li>
            <li><Link className="dropdown-item" to="/workout">Workout Plan</Link></li>
            <li><Link className="dropdown-item" to="/mealplan">Meal Plan</Link></li>
            <li><Link className="dropdown-item" to="/progress">Progress Tracker</Link></li>
            <li><Link className="dropdown-item" to="/watertracker">Water Tracker</Link></li>
          </ul>
        </li>
        <li className="nav-item"><Link className="nav-link" to="/signup">Sign Up</Link></li>
        <li className="nav-item"><Link className="nav-link" to="/login">Login</Link></li>
        <li className="nav-item"><Link className="nav-link" to="/workouthub">Workout Hub</Link></li>
      </ul>
    </div>
  </div>
</nav>

