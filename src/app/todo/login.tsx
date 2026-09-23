import { zodResolver } from "@hookform/resolvers/zod";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Link, useRouter } from "expo-router";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  ActivityIndicator,
  Image,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { z } from "zod";

const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginFormData = z.infer<typeof loginSchema>;

const USER_KEY = "todo_user";
const AUTH_KEY = "todo_is_authenticated";

const Login = () => {
  const router = useRouter();
  const [error, setError] = useState("");

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    setError("");

    const existingUser = await AsyncStorage.getItem(USER_KEY);
    if (!existingUser) {
      setError("User doesn't exist");
      return;
    }
    const storedUser = JSON.parse(existingUser);
    if (
      data.email !== storedUser.email ||
      data.password !== storedUser.password
    ) {
      setError("Invalid email or password");
      return;
    }
    await AsyncStorage.setItem(AUTH_KEY, "true");
    router.replace("/todo/dashboard");
  };
  return (
    <SafeAreaView>
      <View className="rounded-full w-[200] h-[200] absolute top-[-90] left-[20] bg-[#8FE1D7]/45" />
      <View className="rounded-full w-[200] h-[200] relative top-[-90] left-[-50] bg-[#8FE1D7]/45" />
      <Text className="font-bold text-3xl text-center relative top-[-80]">
        Welcome Back!
      </Text>
      <View className="flex justify-center items-center top-[-70]">
        <Image source={require("../../../assets/images/todo-login.png")} />
      </View>

      {/* email */}
      <View className="px-5 relative top-[-50]">
        <View className="mb-4">
          <Text className="text-black font-medium mb-1.5">Email Address</Text>

          <Controller
            control={control}
            name="email"
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                className={`bg-white text-gray-800 px-4 py-3.5 rounded-xl ${
                  errors.email
                    ? "border-rose-500"
                    : "border-gray-800 focus:border-[#62D2C3]"
                }`}
                placeholder="name@example.com"
                placeholderTextColor="#6B7280"
                keyboardType="email-address"
                autoCapitalize="none"
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
              />
            )}
          />

          {errors.email && (
            <Text className="text-rose-500 text-xs mt-1">
              {errors.email.message}
            </Text>
          )}
        </View>

        {/* Password */}
        <View className="mb-6">
          <Text className="text-black font-medium mb-1.5">Password</Text>

          <Controller
            control={control}
            name="password"
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                className={`bg-white text-gray-800 px-4 py-3.5 rounded-xl ${
                  errors.password
                    ? "border-rose-500"
                    : "border-gray-800 focus:border-[#62D2C3]"
                }`}
                placeholder="••••••••"
                placeholderTextColor="#6B7280"
                secureTextEntry
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
              />
            )}
          />

          {errors.password && (
            <Text className="text-rose-500 text-xs mt-1">
              {errors.password.message}
            </Text>
          )}
        </View>
        <View className="flex items-end">
          <Text className="text-bold text-[#62D2C3]">Forgot Password?</Text>
        </View>

        {error && (
          <Text className="text-rose-500 text-sm text-center mb-3">
            {error}
          </Text>
        )}

        {/* Submit Button */}
        <TouchableOpacity
          activeOpacity={0.8}
          disabled={isSubmitting}
          onPress={handleSubmit(onSubmit)}
          className="bg-[#62D2C3] py-5 rounded-xl items-center flex-row justify-center mt-5"
        >
          {isSubmitting ? (
            <ActivityIndicator color="#121212" />
          ) : (
            <Text className="text-[#121212] font-bold text-base">Login</Text>
          )}
        </TouchableOpacity>

        {/* Login Link */}
        <View className="flex flex-row gap-2 mt-3 justify-center">
          <Text className="font-bold">Already have an account?</Text>

          <Link href="/todo/register">
            <Text className="text-[#62D2C3]">Register</Text>
          </Link>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Login;
