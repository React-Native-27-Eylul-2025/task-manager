import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { ScrollView } from "react-native";

export default function AbcPage() {
    return (
      <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={{flex: 1, backgroundColor: "red"}}>
        <ThemedView>
          <ThemedText>Abc Ekranı</ThemedText>
        </ThemedView>
      </ScrollView>
    );
}