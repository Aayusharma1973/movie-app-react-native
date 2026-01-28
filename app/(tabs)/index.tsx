import { useEffect, useState } from "react";
import {
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";

import MovieList from "@/components/MovieList";
import HeroCarousel from "@/components/HeroCarousel";
import TrendingMovies from "@/components/TrendingMovies";

import {
  fetchTrendingMovies,
  fetchPopularMovies,
} from "@/lib/tmdb";

export default function Home() {
  const router = useRouter();

  const [latest, setLatest] = useState<any[]>([]);
  const [popular, setPopular] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadMovies = async () => {
      try {
        const latestRes = await fetchTrendingMovies(1);
        const popularRes = await fetchPopularMovies(1);

        setLatest(latestRes?.results ?? []);
        setPopular(popularRes?.results ?? []);
      } catch (err) {
        console.log("Error loading movies:", err);
      } finally {
        setLoading(false);
      }
    };

    loadMovies();
  }, []);

  return (
    <SafeAreaView className="flex-1 bg-black">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 }}
      >
        {/* HEADER */}
        <View className="px-5 mt-2 flex-row items-center justify-between">
          <Text className="text-white text-3xl font-bold">
            What do you want to watch?
          </Text>
          <Ionicons
            name="notifications-outline"
            size={26}
            color="white"
          />
        </View>

        {/* SEARCH BAR */}
        <View className="mx-5 mt-5 flex-row items-center bg-neutral-800 rounded-full px-5 py-4">
          <Ionicons name="search" size={20} color="#9ca3af" />
          <TextInput
            placeholder="Search movies"
            placeholderTextColor="#9ca3af"
            className="ml-4 flex-1 text-white text-base"
            onFocus={() => {
              Haptics.selectionAsync();
              router.push("/search");
            }}
          />
        </View>

        {/* HERO CAROUSEL */}
        {!loading && latest.length > 0 && (
          <HeroCarousel movies={latest.slice(0, 5)} />
        )}

        {/* LATEST MOVIES */}
        <Section
          title="Latest Movies"
          onPress={() =>
            router.push({
              pathname: "/see-all",
              params: {
                title: "Latest Movies",
                movies: JSON.stringify(latest),
              },
            })
          }
        />
        {loading ? <SkeletonRow /> : <MovieList movies={latest} />}

        {/* TRENDING MOVIES */}
        <Section
          title="Trending Movies"
          onPress={() =>
            router.push({
              pathname: "/see-all",
              params: {
                title: "Trending Movies",
                movies: JSON.stringify(popular),
              },
            })
          }
        />
        {!loading && popular.length > 0 && (
          <TrendingMovies movies={popular.slice(0, 10)} />
        )}

        {/* POPULAR NOW */}
        <Section
          title="Popular Now"
          onPress={() =>
            router.push({
              pathname: "/see-all",
              params: {
                title: "Popular Movies",
                movies: JSON.stringify(popular),
              },
            })
          }
        />
        {loading ? <SkeletonRow /> : <MovieList movies={popular} />}
      </ScrollView>
    </SafeAreaView>
  );
}

/* ───────── HELPERS ───────── */

function Section({
  title,
  onPress,
}: {
  title: string;
  onPress: () => void;
}) {
  return (
    <View className="flex-row items-center justify-between px-5 mt-10 mb-4">
      <Text className="text-white text-xl font-semibold">
        {title}
      </Text>
      <Text
        className="text-purple-400 text-sm"
        onPress={onPress}
      >
        See all
      </Text>
    </View>
  );
}

function SkeletonRow() {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingHorizontal: 20 }}
    >
      {[1, 2, 3, 4].map((i) => (
        <View
          key={i}
          className="w-44 h-64 bg-neutral-800 rounded-2xl mr-4"
        />
      ))}
    </ScrollView>
  );
}
