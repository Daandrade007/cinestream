import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getMovieById } from "../services/api";
import "../styles/details.css";

const IMG_PATH = "https://image.tmdb.org/t/p/w500";

const Details = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    getMovieById(id).then((data) => setMovie(data));
  }, [id]);

  if (!movie) return <div className="loader"></div>;

  return (
    <div className="details-container">
      <Link to="/" className="back-link">← Volver</Link>

      <div className="details-content">
        <img src={IMG_PATH + movie.poster_path} alt={movie.title} />

        <div className="text-content">
          <h1>{movie.title}</h1>
          <p className="overview">{movie.overview}</p>

          <p><strong>Fecha:</strong> {movie.release_date}</p>
          <p><strong>Puntuación:</strong> ⭐ {movie.vote_average}</p>

          <a
            href={`https://www.youtube.com/results?search_query=${movie.title}+trailer`}
            target="_blank"
            rel="noreferrer"
            className="trailer-btn"
          >
            Ver tráiler
          </a>
        </div>
      </div>
    </div>
  );
};

export default Details;