import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.clear();
    navigate("/");
  }

  return (
    <div className="nav">
      <Link to="/dashboard">Dashboard</Link>
      <Link to="/profile">Profile</Link>
      <Link to="/internships">Internships</Link>
      <Link to="/recommendations">Recommended</Link>
      {localStorage.getItem("role") === "admin" && <Link to="/admin">Admin</Link>}
      <span onClick={handleLogout}>Logout</span>
    </div>
  );
}

export default Navbar;