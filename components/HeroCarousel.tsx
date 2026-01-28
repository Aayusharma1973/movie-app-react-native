import { BlurView } from "expo-blur";
import { useEffect, useMemo, useRef } from "react";
import { Dimensions, FlatList, Image, Text, View } from "react-native";

const { width } = Dimensions.get("window");

type Movie = {
  id: number;
  title: string;
  backdrop_path: string | null;
  vote_average: number;
};

export default function HeroCarousel({ movies }: { movies: Movie[] }) {
  const ref = useRef<FlatList<Movie>>(null);
  const indexRef = useRef(0);

  // ✅ FILTER ONCE, SAFELY
  const validMovies = useMemo(
    () => movies.filter((m) => m.backdrop_path),
    [movies]
  );

  // ✅ AUTO-SCROLL ONLY IF WE HAVE DATA
  useEffect(() => {
    if (validMovies.length < 2) return;

    indexRef.current = 0;

    const interval = setInterval(() => {
      indexRef.current =
        (indexRef.current + 1) % validMovies.length;

      ref.current?.scrollToIndex({
        index: indexRef.current,
        animated: true,
      });
    }, 4000);

    return () => clearInterval(interval);
  }, [validMovies.length]);

  // ✅ DO NOT RENDER AT ALL IF EMPTY
  if (validMovies.length === 0) return null;

  return (
    <FlatList
      ref={ref}
      data={validMovies}
      horizontal
      pagingEnabled
      showsHorizontalScrollIndicator={false}
      keyExtractor={(item) => item.id.toString()}
      getItemLayout={(_, index) => ({
        length: width,
        offset: width * index,
        index,
      })}
      renderItem={({ item }) => (
        <View style={{ width }} className="px-5">
          <View className="rounded-3xl overflow-hidden">
            <Image
              source={{
                uri: `https://image.tmdb.org/t/p/w780${item.backdrop_path}`,
              }}
              className="w-full h-64"
            />

            <BlurView
              intensity={30}
              tint="dark"
              className="absolute bottom-0 w-full h-24"
            />

            <View className="absolute bottom-4 left-4">
              <Text className="text-white text-2xl font-bold">
                {item.title}
              </Text>
              <Text className="text-gray-300">
                ⭐ {item.vote_average.toFixed(1)}
              </Text>
            </View>
          </View>
        </View>
      )}
    />
  );
}
