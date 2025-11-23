import { useAuth } from "@/contexts/AuthContext";
import { ScrollView, Text, TouchableOpacity } from "react-native";

export default function Profile() {
  const { logOut } = useAuth();
  return (
    <ScrollView contentInsetAdjustmentBehavior="automatic">
      <TouchableOpacity
        style={{ padding: 15, backgroundColor: "green", borderRadius: 8, alignSelf: "center" }}
        onPress={logOut}
      >
        <Text style={{ color: "white" }}>Çıkış Yap</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
