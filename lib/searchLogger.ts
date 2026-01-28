import { databases, DATABASE_ID, MOVIES_COLLECTION_ID } from "@/lib/appwrite";
import { ID } from "appwrite";

export async function logSearch(query: string, movie: any) {
  try {
    await databases.createDocument(
      DATABASE_ID,
      MOVIES_COLLECTION_ID,
      ID.unique(),
      {
        title: movie.title,
        poster: movie.poster_path
          ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
          : null,
        rating: movie.vote_average,
        releaseDate: movie.release_date,
        genre: movie.genre_ids?.join(", "),
      }
    );
  } catch (error) {
    console.log("❌ Error logging search:", error);
  }
}
