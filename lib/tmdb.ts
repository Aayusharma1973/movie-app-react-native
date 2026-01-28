import {
  TMDB_API_KEY,
  TMDB_BASE_URL,
} from "@/constants/api";

/* 🔥 POPULAR MOVIES */
export async function fetchPopularMovies(page = 1) {
  const res = await fetch(
    `${TMDB_BASE_URL}/movie/popular?api_key=${TMDB_API_KEY}&language=en-US&page=${page}`
  );
  return res.json();
}

/* 🔥 TRENDING MOVIES */
export async function fetchTrendingMovies(page = 1) {
  const res = await fetch(
    `${TMDB_BASE_URL}/trending/movie/week?api_key=${TMDB_API_KEY}&page=${page}`
  );
  return res.json();
}

/* 🔍 SEARCH MOVIES */
export async function searchMovies(query: string, page = 1) {
  const res = await fetch(
    `${TMDB_BASE_URL}/search/movie?api_key=${TMDB_API_KEY}&query=${query}&page=${page}`
  );
  return res.json();
}

/* 🎬 MOVIE DETAILS */
export async function fetchMovieDetails(id: string) {
  const res = await fetch(
    `${TMDB_BASE_URL}/movie/${id}?api_key=${TMDB_API_KEY}&language=en-US`
  );
  return res.json();
}
