import { useAuth } from "@/contexts/AuthContext";
import { Text, TouchableOpacity, View } from "react-native";

export default function Profile() {
  const { logOut } = useAuth();
  return (
    <View>
      <Text>Profile</Text>
      <TouchableOpacity
        style={{ padding: 15, backgroundColor: "red", borderRadius: 8 }}
        onPress={logOut}
      >
        <Text style={{ color: "white" }}>Çıkış Yap</Text>
      </TouchableOpacity>
    </View>
  );
}
