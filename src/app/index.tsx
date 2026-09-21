import { Link } from "expo-router";
import { Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function App() {
  return (
    <SafeAreaView className="flex-1 items-center justify-center bg-emerald-500">
      <Text className="text-2xl font-bold text-yellow-500">
        List of my practice projects
      </Text>

      <Link href="/todo" className="mt-4">
        <Text className="text-lg font-semibold text-white underline">
          Todo App
        </Text>
      </Link>
    </SafeAreaView>
  );
}
