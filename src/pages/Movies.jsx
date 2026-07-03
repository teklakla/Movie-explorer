import { useEffect, useState } from "react";
import axios from "axios";

function Movies() {
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);

  useEffect(() => {
    axios.get("https://ghibliapi.vercel.app/films").then((res) => {
      setMovies(res.data);
    });
  }, []);

  const addToFavorites = (movie) => {
    const savedMovies = JSON.parse(localStorage.getItem("favorites")) || [];
    const exists = savedMovies.find((item) => item.id === movie.id);

    if (exists) {
      alert("This movie is already in favorites");
      return;
    }

    const updatedMovies = [...savedMovies, movie];
    localStorage.setItem("favorites", JSON.stringify(updatedMovies));
    alert("Movie added to favorites");
  };

  return (
    <main className="page">
      <div className="sectionHeader">
        <h1>Studio Ghibli Movies</h1>
        <p>Movies loaded from API using Axios</p>
      </div>

      <div className="movieGrid">
        {movies.map((movie) => (
          <div className="movieCard" key={movie.id}>
            <img src={movie.image} alt={movie.title} />

            <div className="movieInfo">
              <h3>{movie.title}</h3>
              <p>{movie.description.slice(0, 90)}...</p>

              <div className="cardButtons">
                <button onClick={() => setSelectedMovie(movie)}>Details</button>
                <button onClick={() => addToFavorites(movie)}>❤️ Save</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedMovie && (
        <div className="modalOverlay" onClick={() => setSelectedMovie(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="closeBtn" onClick={() => setSelectedMovie(null)}>
              ✕
            </button>

            <img src={selectedMovie.movie_banner} alt={selectedMovie.title} />
            <h2>{selectedMovie.title}</h2>
            <p>{selectedMovie.description}</p>

            <div className="modalDetails">
              <span>⭐ Score: {selectedMovie.rt_score}</span>
              <span>⏱️ {selectedMovie.running_time} min</span>
              <span>📅 {selectedMovie.release_date}</span>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default Movies;