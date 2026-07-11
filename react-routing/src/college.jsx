import { Link, Outlet } from "react-router-dom";
import "./college.css";

function College() {
  return (
    <div className="center-box">
      <h1>College Detail</h1>

      <ul className="nav-links">
        <li><Link to="/">Go Back To Home</Link></li>
        <li><Link to="student">Student</Link></li>
        <li><Link to="department">Department</Link></li>
        <li><Link to="detail">Detail</Link></li>
      </ul>

      <Outlet />
    </div>
  );
}

export default College;