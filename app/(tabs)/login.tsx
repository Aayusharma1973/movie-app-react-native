import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity } from "react-native";
import { login } from "@/lib/auth";
import { useRouter } from "expo-router";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      await login(email, password);
      router.replace("/"); // go to home
    } catch (err) {
      console.log("Login error", err);
    }
  };

  return (
    <View className="flex-1 bg-black px-6 justify-center">
      <Text className="text-white text-3xl font-bold mb-6">
        Login
      </Text>

      <TextInput
        placeholder="Email"
        placeholderTextColor="#9ca3af"
        className="bg-neutral-800 text-white p-4 rounded-xl mb-4"
        onChangeText={setEmail}
      />

      <TextInput
        placeholder="Password"
        placeholderTextColor="#9ca3af"
        secureTextEntry
        className="bg-neutral-800 text-white p-4 rounded-xl mb-6"
        onChangeText={setPassword}
      />

      <TouchableOpacity
        onPress={handleLogin}
        className="bg-purple-600 py-4 rounded-xl"
      >
        <Text className="text-center text-white font-semibold">
          Login
        </Text>
      </TouchableOpacity>
    </View>
  );
}
