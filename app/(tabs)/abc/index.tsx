import { ThemedView } from "@/components/themed-view";
import { useCounter } from "@/store/counterStore";
import { Button, ScrollView, Text } from "react-native";

export default function AbcPage() {
  const { count, increase } = useCounter();  

  
  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      // contentContainerStyle={{ flex: 1 }}
    >
      <ThemedView style={{flex: 1}}>
        <Text style={{fontSize: 48, textAlign: "center", }}>{count}</Text>

        <Button title="Arttır" onPress={increase} />
      </ThemedView>
    </ScrollView>
  );
}