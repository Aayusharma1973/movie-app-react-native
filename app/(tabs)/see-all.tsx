import { FlatList, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import MovieCard from "@/components/MovieCard";

export default function SeeAll({ route }: any) {
  const { movies, title } = route.params;

  return (
    <SafeAreaView className="flex-1 bg-black px-4">
      <Text className="text-white text-2xl font-bold mb-4">
        {title}
      </Text>

      <FlatList
        data={movies}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        renderItem={({ item }) => <MovieCard movie={item} />}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}
