import { useEffect, useState } from "react";
import {
  FlatList,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

import {
  fetchTrendingMovies,
  searchMovies,
} from "@/lib/tmdb";
import MovieCard from "@/components/MovieCard";
import { logSearch } from "@/lib/searchLogger";
import { saveMovieToAppwrite } from "@/lib/movies"; // ✅ ADD THIS

export default function Search() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  /* 🔥 FETCH LATEST MOVIES */
  useEffect(() => {
    loadLatest();
  }, []);

  const loadLatest = async () => {
    setLoading(true);

    const data = await fetchTrendingMovies(1);
    const results = data.results || [];

    setMovies(results);
    setPage(2);
    setLoading(false);

    // ✅ SAVE LATEST MOVIES TO APPWRITE
    results.forEach((movie: any) => {
      saveMovieToAppwrite(movie);
    });
  };

  /* 🔍 SEARCH */
  useEffect(() => {
    if (!query.trim()) {
      loadLatest();
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);

      const data = await searchMovies(query, 1);
      const results = data.results || [];

      setMovies(results);
      setPage(2);
      setLoading(false);

      // ✅ SAVE SEARCHED MOVIES TO APPWRITE
      results.forEach((movie: any) => {
        saveMovieToAppwrite(movie);
      });

      // ✅ LOG SEARCH (analytics)
      if (results.length > 0) {
        await logSearch(query, results[0]);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [query]);

  /* ⬇️ LOAD MORE */
  const loadMore = async () => {
    if (loading) return;

    setLoading(true);

    const data = query
      ? await searchMovies(query, page)
      : await fetchTrendingMovies(page);

    const results = data.results || [];

    setMovies((prev) => [...prev, ...results]);
    setPage(page + 1);
    setLoading(false);

    // ✅ SAVE PAGINATED MOVIES TOO
    results.forEach((movie: any) => {
      saveMovieToAppwrite(movie);
    });
  };

  return (
    <SafeAreaView className="flex-1 bg-black px-4">
      {/* SEARCH BAR */}
      <View className="flex-row items-center bg-neutral-800 rounded-full px-4 py-3 mt-4">
        <Ionicons name="search" size={18} color="#9ca3af" />
        <TextInput
          placeholder="Search movies..."
          placeholderTextColor="#9ca3af"
          className="flex-1 ml-3 text-white"
          autoFocus
          value={query}
          onChangeText={setQuery}
        />
      </View>

      {!query && (
        <Text className="text-white text-lg font-semibold mt-6 mb-2">
          Latest Movies
        </Text>
      )}

      <FlatList
        data={movies}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        renderItem={({ item }) => <MovieCard movie={item} />}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 }}
      />
    </SafeAreaView>
  );
}
