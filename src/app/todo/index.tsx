import { Link, Stack } from "expo-router";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const todo = () => {
  return (
    <SafeAreaView className="flex-1">
      <Stack.Screen options={{ headerShown: false }} />
      <View className="rounded-full w-[200] h-[200] absolute top-[-90] left-[20] bg-[#8FE1D7]/45" />
      <View className="rounded-full w-[200] h-[200] relative top-[-90] left-[-50] bg-[#8FE1D7]/45" />

      <View className="flex justify-center items-center">
        <Image source={require("../../../assets/images/todo.png")} />
      </View>

      <View className="mt-10 flex flex-col justify-center items-center">
        <Text className="font-bold text-2xl">Get things done with TODO</Text>
        <Text className="font-bold text-xl max-w-sm text-center mt-2 text-gray-500">
          Keep all your tasks, projects, and reminders organized in one simple,
          clutter-free space.
        </Text>
      </View>

      <View className="flex flex-col justify-center items-center">
        <Link href="/todo/register" asChild>
          <TouchableOpacity className="bg-[#62D2C3] w-[92%] h-[60] rounded-xl mt-20 flex justify-center items-center">
            <Text className="text-black font-bold">Register</Text>
          </TouchableOpacity>
        </Link>
      </View>
    </SafeAreaView>
  );
};

export default todo;
