import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Movies from "./pages/Movies";
import Favorites from "./pages/Favorites";
import "./App.css";

function App() {
  return (
    <>
      <nav className="navbar">
        <Link to="/" className="logo">🎬 Movie Explorer</Link>

        <div className="navLinks">
          <Link to="/">Home</Link>
          <Link to="/movies">Movies</Link>
          <Link to="/favorites">Favorites</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/favorites" element={<Favorites />} />
      </Routes>
    </>
  );
}

export default App;