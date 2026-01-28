import { useEffect, useState } from "react";
import {
  FlatList,
  Image,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

import {
  getSavedMovies,
  removeSavedMovie,
} from "@/lib/movies";
import { getCurrentUser } from "@/lib/auth";

export default function Saved() {
  const [movies, setMovies] = useState<any[]>([]);

  const loadSaved = async () => {
    const user = await getCurrentUser();
    if (!user) return;

    const res = await getSavedMovies();

    // ✅ STEP 5.5 FIX
    const myMovies = res.documents.filter(
      (movie: any) => movie.userId === user.$id
    );

    setMovies(myMovies);
  };

  useEffect(() => {
    loadSaved();
  }, []);

  return (
    <SafeAreaView className="flex-1 bg-black px-5">
      <Text className="text-white text-3xl font-bold mt-4 mb-6">
        Saved Movies
      </Text>

      {movies.length === 0 ? (
        <Text className="text-gray-400">
          No saved movies yet
        </Text>
      ) : (
        <FlatList
          data={movies}
          keyExtractor={(item) => item.$id}
          numColumns={2}
          columnWrapperStyle={{ justifyContent: "space-between" }}
          renderItem={({ item }) => (
            <View className="mb-6 w-[48%]">
              <Image
                source={{ uri: item.poster }}
                className="w-full h-64 rounded-2xl"
              />

              <Text
                className="text-white mt-2 font-semibold"
                numberOfLines={1}
              >
                {item.title}
              </Text>

              <TouchableOpacity
                onPress={async () => {
                  await removeSavedMovie(item.$id);
                  loadSaved();
                }}
                className="flex-row items-center mt-1"
              >
                <Ionicons
                  name="trash-outline"
                  size={16}
                  color="#ef4444"
                />
                <Text className="text-red-400 ml-1">
                  Remove
                </Text>
              </TouchableOpacity>
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
}
