import { Ionicons } from "@expo/vector-icons";
import { Tabs, useRouter } from "expo-router";
import { TouchableOpacity, useColorScheme } from "react-native";

export default function TabLayout() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "green",
        tabBarInactiveTintColor: "gray",
        headerRight: () => {
          return (
            <TouchableOpacity onPress={() => router.push("/settings")}>
              <Ionicons
                name="cog-outline"
                size={26}
                style={{ paddingRight: 12 }}
                color={colorScheme == "dark" ? "white" : "black"}
              />
            </TouchableOpacity>
          );
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Yapılacaklar",
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              color={color}
              size={size}
              name={focused ? "home" : "home-outline"}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: "Keşfet",
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              color={color}
              size={size}
              name={focused ? "search" : "search-outline"}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profil",
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              color={color}
              size={size}
              name={focused ? "person" : "person-outline"}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="abc"
        options={{
          headerShown: false,
          title: "Sayaç",
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              color={color}
              size={size}
              name={focused ? "calculator" : "calculator-outline"}
            />
          ),
        }}
      />
    </Tabs>
  );
}
