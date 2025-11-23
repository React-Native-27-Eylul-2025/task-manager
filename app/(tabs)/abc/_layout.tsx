import { Ionicons } from "@expo/vector-icons";
import { Stack } from "expo-router";

export default function AbcLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          headerLargeTitle: true,
          headerSearchBarOptions: {
            placeholder: "Ara",
          },
          headerShadowVisible: true,
          headerTitleStyle: {
            fontWeight: "600",
          },
          headerLargeTitleStyle: {
            fontWeight: "200",
          },
          title: "ABC",
          headerRight: () => {
            return (
                <Ionicons name="add" size={28} />
            )
          },
          headerLeft: () => {
            return (
                <Ionicons name="notifications-outline" size={28} />
            )
          }
        }}
      />
    </Stack>
  );
}
