import { Query } from "appwrite";
import {
  databases,
  DATABASE_ID,
  MOVIES_COLLECTION_ID,
  SAVED_MOVIES_COLLECTION_ID,
  account, // ✅ moved to top
} from "./appwrite";

/* 🔹 HOME SCREEN MOVIES */
export const getLatestMovies = async () => {
  return databases.listDocuments(
    DATABASE_ID,
    MOVIES_COLLECTION_ID,
    [Query.orderDesc("$createdAt"), Query.limit(10)]
  );
};

export const getPopularMovies = async () => {
  return databases.listDocuments(
    DATABASE_ID,
    MOVIES_COLLECTION_ID,
    [Query.orderDesc("rating"), Query.limit(10)]
  );
};

/* 🔹 SAVE MOVIE */
export const saveMovieToAppwrite = async (movie: any) => {
  const user = await account.get();

  return databases.createDocument(
    DATABASE_ID,
    SAVED_MOVIES_COLLECTION_ID,
    "unique()",
    {
      userId: user.$id,                // ✅ correct
      movieId: movie.id.toString(),    // ✅ matches schema
      title: movie.title,
      poster: movie.poster_path
        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
        : "",
      rating: movie.vote_average ?? null,
      releaseDate: movie.release_date ?? "",
    }
  );
};

/* 🔹 FETCH SAVED MOVIES (USER-SPECIFIC) */
export const getSavedMovies = async () => {
  const user = await account.get();

  return databases.listDocuments(
    DATABASE_ID,
    SAVED_MOVIES_COLLECTION_ID,
    [
      Query.equal("userId", user.$id), // ✅ THIS WAS MISSING
      Query.orderDesc("$createdAt"),
    ]
  );
};

/* 🔹 REMOVE SAVED MOVIE */
export const removeSavedMovie = async (documentId: string) => {
  return databases.deleteDocument(
    DATABASE_ID,
    SAVED_MOVIES_COLLECTION_ID,
    documentId
  );
};

/* 🔍 CHECK IF MOVIE IS ALREADY SAVED */
export const isMovieSaved = async (movieId: string) => {
  const user = await account.get();

  const res = await databases.listDocuments(
    DATABASE_ID,
    SAVED_MOVIES_COLLECTION_ID,
    [
      Query.equal("movieId", movieId),
      Query.equal("userId", user.$id), // ✅ user-safe
    ]
  );

  return res.documents.length > 0 ? res.documents[0] : null;
};
