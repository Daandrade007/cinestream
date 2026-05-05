import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../styles/home.css";
import MovieCard from "../components/movieCard";
import { getPopularMovies, searchMovies  } from "../services/api";

//const IMG_PATH = "https://image.tmdb.org/t/p/w500";

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

useEffect(() => {
  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);

      let data;

      if (search === "") {
        data = await getPopularMovies();
      } else {
        data = await searchMovies(search);
      }

      setMovies(data.results || []);
    } catch (err) {
      setError("Error al cargar películas");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  fetchData();
}, [search]);

  /*const filteredMovies = movies.filter((m) =>
    m.title.toLowerCase().includes(search.toLowerCase())
  );*/


  return (
    <div>
      {/* HERO */}
      <div className="hero">
        <h1>Descubre tu próxima película</h1>
        <p>Explora, busca y encuentra lo mejor del cine</p>

        <div className="search-container">
          <input
            type="text"
            placeholder="Buscar película..."
            className="search-input"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* LOADING */}
      {loading && <div className="loader"></div>}

      {/* ERROR */}
      {error && <p className="error">{error}</p>}

      {/* SIN RESULTADOS */}
      {!loading && movies.length === 0 && (
        <p className="no-results">No se encontraron películas</p>
      )}

      <h2 className="section-title">
        {search ? "Resultados de búsqueda" : "Películas populares"}
      </h2>

      <div className="movie-grid">
        {movies.map((movie) => (
          <Link key={movie.id} to={`/movie/${movie.id}`} className="movie-link">
            <MovieCard movie={movie} />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Home;