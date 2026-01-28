import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { View, Text } from "react-native";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: "#0f0f1a",
          borderTopWidth: 0,
          height: 70,
          marginHorizontal: 20,
          marginBottom: 20,
          borderRadius: 40,
          position: "absolute",
        },
      }}
    >
      {/* HOME */}
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name="home-outline"
              size={24}
              color={focused ? "#a78bfa" : "#9ca3af"}
            />
          ),
        }}
      />

      {/* SEARCH (HIDE TAB BAR) */}
      <Tabs.Screen
        name="search"
        options={{
          tabBarStyle: { display: "none" }, // 👈 THIS IS THE KEY LINE
          tabBarIcon: ({ focused }) =>
            focused ? (
              <View
                style={{
                  backgroundColor: "#c4b5fd",
                  paddingHorizontal: 20,
                  paddingVertical: 10,
                  borderRadius: 999,
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <Ionicons name="search" size={18} color="#000" />
                <Text style={{ fontWeight: "600" }}>Search</Text>
              </View>
            ) : (
              <Ionicons
                name="search-outline"
                size={24}
                color="#9ca3af"
              />
            ),
        }}
      />

      {/* SAVED */}
      <Tabs.Screen
        name="saved"
        options={{
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name="bookmark-outline"
              size={24}
              color={focused ? "#a78bfa" : "#9ca3af"}
            />
          ),
        }}
      />

      {/* PROFILE */}
      <Tabs.Screen
        name="profile"
        options={{
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name="person-outline"
              size={24}
              color={focused ? "#a78bfa" : "#9ca3af"}
            />
          ),
        }}
      />
    </Tabs>
  );
}
