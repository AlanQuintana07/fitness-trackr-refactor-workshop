import { NavLink } from "react-router";
import { useAuth } from "../auth/AuthContext";

export default function Navbar() {
  const { token, logout } = useAuth();

  return (
    <header className="navbar">
      <h2 className="logo">Fitness Trackr</h2>

      <nav className="nav-links">
        <NavLink to="/activities">Activities</NavLink>

        {token ? (
          <button onClick={logout}>Logout</button>
        ) : (
          <>
            <NavLink to="/login">Login</NavLink>
            <NavLink to="/register">Register</NavLink>
          </>
        )}
      </nav>
    </header>
  );
}
