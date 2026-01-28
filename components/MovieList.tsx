import { FlatList } from "react-native";
import MovieCard from "./MovieCard";

export default function MovieList({ movies }: { movies: any[] }) {
  return (
    <FlatList
      data={movies.filter(m => m.poster_path)}
      horizontal
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => <MovieCard movie={item} />}
      showsHorizontalScrollIndicator={false}
      snapToInterval={176}
      decelerationRate="fast"
      contentContainerStyle={{ paddingHorizontal: 20 }}
    />
  );
}
