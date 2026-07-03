import { useEffect, useState } from "react";

function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const savedMovies = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(savedMovies);
  }, []);

  const removeFromFavorites = (id) => {
    const updatedMovies = favorites.filter((movie) => movie.id !== id);
    setFavorites(updatedMovies);
    localStorage.setItem("favorites", JSON.stringify(updatedMovies));
  };

  return (
    <main className="page">
      <div className="sectionHeader">
        <h1>Favorite Movies</h1>
        <p>Your saved movies from LocalStorage</p>
      </div>

      {favorites.length === 0 ? (
        <h2 className="emptyText">No favorite movies yet</h2>
      ) : (
        <div className="movieGrid">
          {favorites.map((movie) => (
            <div className="movieCard" key={movie.id}>
              <img src={movie.image} alt={movie.title} />

              <div className="movieInfo">
                <h3>{movie.title}</h3>
                <p>{movie.description.slice(0, 90)}...</p>

                <div className="cardButtons">
                  <button
                    className="removeBtn"
                    onClick={() => removeFromFavorites(movie.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}

export default Favorites;