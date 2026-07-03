import { Link } from "react-router-dom";

function Home() {
  return (
    <main className="homePage">
      <section className="heroSection">
        <div className="heroText">
          <h1>Discover Studio Ghibli Movies 🎬</h1>
          <p>
            Explore beautiful animated movies, view details, and save your
            favorite films in one place.
          </p>

          <div className="heroButtons">
            <Link to="/movies">Browse Movies</Link>
            <Link to="/favorites" className="secondaryBtn">
              My Favorites
            </Link>
          </div>
        </div>

        <div className="heroCard">
          <h2>⭐</h2>
          <h3>Movie Explorer</h3>
        </div>
      </section>
    </main>
  );
}

export default Home;