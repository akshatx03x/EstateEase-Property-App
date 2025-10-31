import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function Index() {
  return (
    <View className="flex-1 justify-center items-center">
      <Text className="font-bold text-2xl text-blue-500">Welcome To EstateEase</Text>
      <Link href='/sign-in' className="text-lg text-green-500">Sign In</Link>
      <Link href='/explore' className="text-lg text-green-500">Explore</Link>
      <Link href='/profile' className="text-lg text-green-500">Profile</Link>
      <Link href='/properties/[id]' className="text-lg text-green-500">Properties</Link>
    </View>
  );
}
