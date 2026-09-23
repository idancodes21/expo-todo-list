import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useEffect } from "react";
import { Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const AUTH_KEY = "todo_is_authenticated";

const Dashboard = () => {
  const router = useRouter();

  useEffect(() => {
    const checkAuth = async () => {
      const isAuthenticated = await AsyncStorage.getItem(AUTH_KEY);

      if (isAuthenticated !== "true") {
        router.replace("/todo/login");
      }
    };

    checkAuth();
  }, [router]);

  return (
    <SafeAreaView>
      <Text>dashboard</Text>
    </SafeAreaView>
  );
};

export default Dashboard;
