import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">Movie Explorer</Link>

      <div className="navLinks">
        <Link to="/">Home</Link>
        <Link to="/movies">Movies</Link>
        <Link to="/favorites">Favorites</Link>
      </div>
    </nav>
  );
}

export default Navbar;