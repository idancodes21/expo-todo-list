import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { FlatList, Pressable, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const AUTH_KEY = "todo_is_authenticated";

type Todo = {
  id: string;
  title: string;
  completed: boolean;
};

const Dashboard = () => {
  const router = useRouter();

  useEffect(() => {
    const checkAuth = async () => {
      const isAuthenticated = await AsyncStorage.getItem(AUTH_KEY);

      if (isAuthenticated !== "true") {
        router.replace("/todo/login");
        return;
      }

      const storedUser = await AsyncStorage.getItem("todo_user");

      if (storedUser) {
        const user = JSON.parse(storedUser);
        setUserName(user.fullName);
      }
    };

    checkAuth();
  }, [router]);

  const [text, setText] = useState("");
  const [userName, setUserName] = useState("");
  const [todos, setTodos] = useState<Todo[]>([]);

  function addTodo() {
    if (!text.trim()) return;

    setTodos((prev) => [
      {
        id: Date.now().toString(),
        title: text.trim(),
        completed: false,
      },
      ...prev,
    ]);

    setText("");
  }

  function toggleTodo(id: string) {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  }

  function deleteTodo(id: string) {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }

  const completedTodos = todos.filter((todo) => todo.completed).length;

  return (
    <SafeAreaView className="flex-1 bg-[#F7FAF9]">
      <View className="absolute w-[220px] h-[220px] rounded-full bg-[#8FE1D7]/25 -top-[100px] -right-[70px]" />
      <View className="absolute w-[160px] h-[160px] rounded-full bg-[#8FE1D7]/20 -top-[60px] -left-[80px]" />

      <View className="flex-1 px-5">
        <View className="pt-5 pb-6">
          <Text className="text-gray-500 text-xl font-medium mb-1">
            Welcome back, {userName || "there"} 👋
          </Text>

          <View className="flex-row items-center justify-between">
            <Text className="text-[#121212] text-3xl font-bold">My Tasks</Text>

            <View className="bg-[#62D2C3]/15 px-3 py-2 rounded-full">
              <Text className="text-[#249B8E] font-semibold">
                {todos.length} tasks
              </Text>
            </View>
          </View>

          <Text className="text-gray-500 mt-2">
            {completedTodos} of {todos.length} tasks completed
          </Text>
        </View>

        {/* Add Todo */}
        <View className="bg-white rounded-2xl p-3 flex-row items-center border border-gray-100 shadow-sm mb-6">
          <TextInput
            className="flex-1 text-gray-800 px-3 py-2.5"
            placeholder="Add a new task..."
            placeholderTextColor="#9CA3AF"
            value={text}
            onChangeText={setText}
            onSubmitEditing={addTodo}
            returnKeyType="done"
          />

          <Pressable
            onPress={addTodo}
            className="bg-[#62D2C3] rounded-xl px-5 py-3 active:opacity-80"
          >
            <Text className="text-[#121212] font-bold">Add</Text>
          </Pressable>
        </View>

        {/* Todo List */}
        <FlatList
          data={todos}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingBottom: 30,
            flexGrow: 1,
          }}
          ListEmptyComponent={
            <View className="flex-1 items-center justify-center py-20">
              <View className="w-16 h-16 rounded-full bg-[#62D2C3]/15 items-center justify-center mb-4">
                <Text className="text-2xl">✓</Text>
              </View>

              <Text className="text-gray-900 text-lg font-bold mb-1">
                No tasks yet
              </Text>

              <Text className="text-gray-500 text-center">
                Add your first task above and start being productive.
              </Text>
            </View>
          }
          renderItem={({ item }) => (
            <View className="bg-white rounded-2xl p-4 mb-3 flex-row items-center border border-gray-100">
              {/* Checkbox / Todo toggle */}
              <Pressable
                onPress={() => toggleTodo(item.id)}
                className={`w-6 h-6 rounded-full border-2 items-center justify-center mr-3 ${
                  item.completed
                    ? "bg-[#62D2C3] border-[#62D2C3]"
                    : "border-gray-300"
                }`}
              >
                {item.completed && (
                  <Text className="text-[#121212] text-xs font-bold">✓</Text>
                )}
              </Pressable>

              {/* Todo title */}
              <Pressable className="flex-1" onPress={() => toggleTodo(item.id)}>
                <Text
                  className={`text-base font-medium ${
                    item.completed
                      ? "text-gray-400 line-through"
                      : "text-gray-800"
                  }`}
                >
                  {item.title}
                </Text>

                <Text
                  className={`text-xs mt-1 ${
                    item.completed ? "text-[#62D2C3]" : "text-gray-400"
                  }`}
                >
                  {item.completed ? "Completed" : "Tap to complete"}
                </Text>
              </Pressable>

              {/* Delete */}
              <Pressable
                onPress={() => deleteTodo(item.id)}
                className="w-10 h-10 rounded-xl bg-rose-50 items-center justify-center active:opacity-70"
              >
                <Text className="text-base">🗑️</Text>
              </Pressable>
            </View>
          )}
        />
      </View>
    </SafeAreaView>
  );
};

export default Dashboard;
