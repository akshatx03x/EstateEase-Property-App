// import { useGlobalContext } from "@/lib/global-provider";
// import { Slot, useFocusEffect, useRouter } from "expo-router";
// import { useCallback } from "react";
// import { ActivityIndicator } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";

// export default function Layout() {
//   const { loading, isLoggedIn } = useGlobalContext();
//   const router = useRouter();

//   useFocusEffect(
//     useCallback(() => {
//       if (!loading && !isLoggedIn) {
//         // Redirect only when the screen gains focus and user is not logged in
//         // This prevents infinite loops caused by render-triggered redirects
//         router.replace("/sign-in");
//       }
//     }, [loading, isLoggedIn, router])
//   );

//   if (loading) {
//     return (
//       <SafeAreaView className="bg-white h-full flex justify-center items-center">
//         <ActivityIndicator size="large" color="#007AFF" />
//       </SafeAreaView>
//     );
//   }

//   return <Slot />;
// }
