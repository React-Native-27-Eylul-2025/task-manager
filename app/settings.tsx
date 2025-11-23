import { ThemedText } from "@/components/themed-text";

import { Ionicons } from "@expo/vector-icons";
import { Appearance, ScrollView, Switch, TouchableOpacity, useColorScheme, View } from "react-native";

export default function SettingsPage(){
    const colorScheme = useColorScheme()

    const settingsOptions = [
        "Genel",
        "Erişilebilirlik",
        "Hesap",
        "Ekran Parlaklığı"
    ]

    return (
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        style={{ flex: 1, padding: 16, backgroundColor: colorScheme == "dark" ? "black" : "white" }}
      >
        {settingsOptions.map((setting, index) => (
          <TouchableOpacity
            key={index}
            style={{
              paddingVertical: 8,
              paddingHorizontal: 15,
              borderRadius: 8,
              flexDirection: "row",
              backgroundColor: colorScheme === "dark" ? "#1d1c1cff" : "#e7e7e7ff",
              justifyContent: "space-between",
              marginBottom: 8,
            }}
          >
            <ThemedText>{setting}</ThemedText>
            <Ionicons name="chevron-forward" size={16} color="#515151ff" />
          </TouchableOpacity>
        ))}
        <View
          style={{
            paddingVertical: 8,
            paddingHorizontal: 15,
            borderRadius: 8,
            flexDirection: "row",
            justifyContent: "space-between",
            marginBottom: 8,
          }}
        >
          <ThemedText>
            {colorScheme === "dark" ? "Açık Temaya Geç" : "Koyu Temaya Geç"}
          </ThemedText>
          <Switch
            value={colorScheme === "dark"}
            onChange={() => {
              Appearance.setColorScheme(
                colorScheme === "dark" ? "light" : "dark"
              );
            }}
          />
        </View>
      </ScrollView>
    );
}