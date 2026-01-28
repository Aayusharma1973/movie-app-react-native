import { View, Text, Image, TouchableOpacity, FlatList } from "react-native";
import { useRouter } from "expo-router";

export default function TrendingMovies({ movies }: { movies: any[] }) {
  const router = useRouter();

  return (
    <FlatList
      data={movies.filter(m => m.poster_path)}
      horizontal
      keyExtractor={(item) => item.id.toString()}
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingHorizontal: 20 }}
      renderItem={({ item, index }) => (
        <TouchableOpacity
          className="mr-6"
          onPress={() => router.push(`/movies/${item.id}`)}
        >
          <Text className="absolute -left-4 bottom-2 text-white text-6xl font-extrabold opacity-80">
            {index + 1}
          </Text>

          <Image
            source={{
              uri: `https://image.tmdb.org/t/p/w500${item.poster_path}`,
            }}
            className="w-40 h-60 rounded-2xl"
          />
        </TouchableOpacity>
      )}
    />
  );
}
