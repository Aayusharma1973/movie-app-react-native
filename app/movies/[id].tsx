import { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

import { fetchMovieDetails } from "@/lib/tmdb";

export default function MovieDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const [movie, setMovie] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    const loadMovie = async () => {
      try {
        const data = await fetchMovieDetails(id);
        setMovie(data);
      } catch (err) {
        console.log("Error loading movie:", err);
      } finally {
        setLoading(false);
      }
    };

    loadMovie();
  }, [id]);

  if (loading) {
    return (
      <SafeAreaView className="flex-1 bg-black items-center justify-center">
        <Text className="text-white">Loading...</Text>
      </SafeAreaView>
    );
  }

  if (!movie) {
    return (
      <SafeAreaView className="flex-1 bg-black items-center justify-center">
        <Text className="text-white">Movie not found</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-black">
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* BACKDROP */}
        <View className="relative">
          <Image
            source={{
              uri: `https://image.tmdb.org/t/p/w780${movie.backdrop_path}`,
            }}
            className="w-full h-72"
          />

          {/* BACK BUTTON */}
          <TouchableOpacity
            className="absolute top-5 left-4 bg-black/60 p-2 rounded-full"
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={22} color="white" />
          </TouchableOpacity>
        </View>

        {/* CONTENT */}
        <View className="px-5 mt-5">
          <Text className="text-white text-3xl font-bold">
            {movie.title}
          </Text>

          <Text className="text-gray-400 mt-2">
            ⭐ {movie.vote_average.toFixed(1)} •{" "}
            {movie.release_date?.slice(0, 4)}
          </Text>

          {/* GENRES */}
          <View className="flex-row flex-wrap mt-4">
            {movie.genres?.map((genre: any) => (
              <View
                key={genre.id}
                className="bg-neutral-800 px-3 py-1 rounded-full mr-2 mb-2"
              >
                <Text className="text-gray-300 text-sm">
                  {genre.name}
                </Text>
              </View>
            ))}
          </View>

          {/* OVERVIEW */}
          <Text className="text-white text-lg mt-6 mb-2">
            Overview
          </Text>
          <Text className="text-gray-300 leading-6">
            {movie.overview}
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
