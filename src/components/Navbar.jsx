import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">

      <div className="logo">

        <h2>Workforce Analytics</h2>

      </div>

      <ul className="nav-links">

        <li className="active">Dashboard</li>

        <li>Employees</li>

        <li>Departments</li>

        <li>Skills</li>

        <li>Reports</li>

      </ul>

      <div className="profile">

        <img
          src="https://i.pravatar.cc/50"
          alt="Profile"
        />

        <div>
          <h4>Admin</h4>
          <p>HR Manager</p>
        </div>

      </div>

    </nav>
  );
};

export default Navbar;