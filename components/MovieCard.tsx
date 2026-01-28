import { Image, Text, TouchableOpacity, View } from "react-native";
import { Link } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";

import {
  saveMovieToAppwrite,
  isMovieSaved,
  removeSavedMovie,
} from "@/lib/movies";

export default function MovieCard({ movie }: any) {
  const [savedDoc, setSavedDoc] = useState<any>(null);

  const poster = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "https://via.placeholder.com/300x450/1f2937/ffffff?text=No+Image";

  /* 🔍 CHECK IF MOVIE IS ALREADY SAVED */
  useEffect(() => {
    checkSaved();
  }, []);

  const checkSaved = async () => {
    const doc = await isMovieSaved(movie.id.toString());
    setSavedDoc(doc);
  };

  /* 💾 TOGGLE SAVE / UNSAVE */
  const toggleSave = async () => {
    if (savedDoc) {
      await removeSavedMovie(savedDoc.$id);
      setSavedDoc(null);
    } else {
      const doc = await saveMovieToAppwrite(movie);
      setSavedDoc(doc);
    }
  };

  return (
    <Link href={`/movies/${movie.id}`} asChild>
      <TouchableOpacity className="mr-4 w-44">
        {/* 🔹 IMAGE CONTAINER */}
        <View className="relative">
          <Image
            source={{ uri: poster }}
            style={{
              width: 150,
              height: 220,
              borderRadius: 16,
              resizeMode: "cover",
            }}
          />

          {/* 💾 SAVE BUTTON (WORKING NOW) */}
          <TouchableOpacity
            className="absolute top-2 right-2 bg-black/60 p-2 rounded-full"
            onPress={toggleSave}
          >
            <Ionicons
              name={savedDoc ? "bookmark" : "bookmark-outline"}
              size={18}
              color={savedDoc ? "#a855f7" : "white"}
            />
          </TouchableOpacity>
        </View>

        <Text
          className="text-white text-sm font-medium mt-2"
          numberOfLines={1}
        >
          {movie.title}
        </Text>

        <View className="flex-row items-center mt-1">
          <Ionicons name="star" size={14} color="#facc15" />
          <Text className="text-gray-300 text-xs ml-1">
            {movie.vote_average?.toFixed(1)}
          </Text>

          <Text className="text-gray-400 text-xs ml-2">
            {movie.release_date?.split("-")[0]}
          </Text>
        </View>
      </TouchableOpacity>
    </Link>
  );
}
