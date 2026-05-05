const IMG_PATH = "https://image.tmdb.org/t/p/w500";

function MovieCard({ movie }) {
  return (
    <div className="movie-card">
      <img src={IMG_PATH + movie.poster_path} alt={movie.title} />

      <div className="overlay">
        <h4>{movie.title}</h4>
        <span>⭐ {movie.vote_average}</span>
      </div>
    </div>
  );
}

export default MovieCard;