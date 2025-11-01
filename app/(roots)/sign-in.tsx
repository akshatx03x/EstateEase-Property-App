import icons from "@/constants/icons";
import images from "@/constants/images";
import { login } from "@/lib/appwrite";
import { useGlobalContext } from "@/lib/global-provider";
import { router } from "expo-router";
import React, { useState } from "react";
import { Alert, Image, ScrollView, Text, TouchableOpacity, View, ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const SignIn = () => {
  const { refetch } = useGlobalContext();
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const handleLogin = async () => {
    if (isLoggingIn) return;
    
    setIsLoggingIn(true);
    try {
      console.log("Starting login process...");
      const result = await login();
      
      console.log("Login result:", result);
      
      if (result) {
        console.log("Login successful, refreshing user context...");
        
        // Refetch the user data
        await refetch({});
        
        console.log("User context refreshed, navigating to home...");
        
        // Force navigation to home
        router.replace('/');
      } else {
        Alert.alert("Error", "Login was cancelled or failed");
      }
    } catch (error) {
      console.error("Login error:", error);
      Alert.alert("Error", `Login failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setIsLoggingIn(false);
    }
  };

  return (
    <SafeAreaView className="bg-white h-full">
      <ScrollView contentContainerClassName="h-full">
        <Image
          source={images.onboarding}
          className="w-full h-4/6 justify-center"
          resizeMode="contain"
        />
        <View className="px-10">
          <Text className="text-base uppercase text-black-200 font-rubik text-center my-4">
            Welcome to EstateEase
          </Text>
          <Text className="text-3xl font-rubik-bold text-black-300 text-center mt-2">
            Let's Get You Closer to {"\n"}
            <Text className="text-primary-300">Your Ideal Home</Text>
          </Text>
          <Text className="text-lg text-black-200 font-rubik text-center mt-12">
            Login in EstateEase Using Google
          </Text>
          <TouchableOpacity
            onPress={handleLogin}
            className="bg-white shadow-md shadow-zinc-300 rounded-full w-full py-4"
            disabled={isLoggingIn}
          >
            <View className="flex flex-row items-center justify-center">
              {isLoggingIn ? (
                <ActivityIndicator size="small" color="#000" />
              ) : (
                <>
                  <Image
                    source={icons.google}
                    className="w-5 h-5"
                    resizeMode="contain"
                  />
                  <Text className="text-lg font-rubik-medium text-black-300 ml-2">
                    Continue with Google
                  </Text>
                </>
              )}
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SignIn;