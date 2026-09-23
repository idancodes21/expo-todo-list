import { zodResolver } from "@hookform/resolvers/zod";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Link, useRouter } from "expo-router";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  ActivityIndicator,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { z } from "zod";

const registerSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type RegisterFormData = z.infer<typeof registerSchema>;

const USER_KEY = "todo_user";

const register = () => {
  const router = useRouter();
  const [error, setError] = useState("");

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: RegisterFormData) => {
    setError("");
    const existingUser = await AsyncStorage.getItem(USER_KEY);
    if (existingUser) {
      setError("User already exists");
      return;
    }
    await AsyncStorage.setItem(USER_KEY, JSON.stringify(data));
    router.replace("/todo/login");
  };

  return (
    <SafeAreaView>
      <View className="rounded-full w-[200] h-[200] absolute top-[-90] left-[20] bg-[#8FE1D7]/45" />

      <View className="rounded-full w-[200] h-[200] relative top-[-90] left-[-50] bg-[#8FE1D7]/45" />

      <View className="mb-10">
        <Text className="font-bold text-2xl text-center">Welcome Onboard!</Text>

        <Text className="font-bold text-xl text-center">
          Lets help you in completing your tasks
        </Text>
      </View>

      <View className="px-5">
        {/* Full Name */}
        <View className="mb-4">
          <Text className="text-black font-medium mb-1.5">Full Name</Text>

          <Controller
            control={control}
            name="fullName"
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                className={`bg-white text-black px-4 py-3.5 rounded-xl ${
                  errors.fullName
                    ? "border-rose-500"
                    : "border-gray-800 focus:border-[#62D2C3]"
                }`}
                placeholder="John Doe"
                placeholderTextColor="#6B7280"
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
              />
            )}
          />

          {errors.fullName && (
            <Text className="text-rose-500 text-xs mt-1">
              {errors.fullName.message}
            </Text>
          )}
        </View>

        {/* Email */}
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

        {/* Storage Error */}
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
            <Text className="text-[#121212] font-bold text-base">Register</Text>
          )}
        </TouchableOpacity>

        {/* Login Link */}
        <View className="flex flex-row gap-2 mt-3 justify-center">
          <Text className="font-bold">Already have an account?</Text>

          <Link href="/todo/login">
            <Text className="text-[#62D2C3]">Sign In</Text>
          </Link>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default register;
