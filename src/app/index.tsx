import { Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import "../global.css";

export default function App() {
  return (
    <SafeAreaView className="flex-1 items-center justify-center bg-emerald-500">
      <Text className="text-2xl font-bold text-yellow-500">
        NativeWind v4 is Ready!
      </Text>
    </SafeAreaView>
  );
}
