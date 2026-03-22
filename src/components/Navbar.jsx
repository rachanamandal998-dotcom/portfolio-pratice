import { Link } from "react-router-dom";
import { profiles } from "../Data/profiles";
import "../styles/Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link className="logo" to="/">NLT</Link>

      <div className="nav-links">
        <Link to="/team">Team</Link>

        <div className="dropdown">
          <span>Members ▾</span>
          <div className="dropdown-menu">
            {Object.entries(profiles).map(([key, p]) => (
              <Link key={key} to={`/team/${key}`}>
                {p.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
