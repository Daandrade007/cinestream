const API_KEY = "8dd062e72b63fe3b34d7f4e107dfc43c";

// 🔥 Películas populares
export const getPopularMovies = async () => {
  const res = await fetch(
    `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=es-MX`
  );
  return res.json();
};

export const searchMovies = async (query) => {
  const res = await fetch(
    `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${query}&language=es-MX`
  );
  return res.json();    
};

// 🔥 Detalle de película
export const getMovieById = async (id) => {
  const res = await fetch(
    `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}&language=es-MX`
  );
  return res.json();
};