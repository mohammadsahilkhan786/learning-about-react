import { Link ,Outlet} from "react-router-dom";
import "./App.css";

function Header() {
  return (
    <>
    <header className="header">
      <div className="logo">Logo</div>

      <nav>
        <ul className="nav-links">
          <li>
            <Link to="/">Home</Link>
          </li>

          <li>
            <Link to="/about">About</Link>
          </li>

          <li>
            <Link to="/login">Login</Link>
          </li>

          <li>
            <Link to="/college">College</Link>
          </li>
        </ul>
      </nav>
    </header>
  <Outlet/>
  </>
  );
}

export default Header;