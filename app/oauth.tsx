import { useEffect } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import { router } from 'expo-router';
import { useGlobalContext } from '@/lib/global-provider';

export default function OAuthCallback() {
  const { refetch } = useGlobalContext();

  useEffect(() => {
    const handleCallback = async () => {
      // Wait a bit for Appwrite to process the OAuth callback
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Refetch user data
      await refetch({});
      
      // Navigate to home
      router.replace('/');
    };

    handleCallback();
  }, []);

  return (
    <View className="flex-1 justify-center items-center bg-white">
      <ActivityIndicator size="large" />
      <Text className="mt-4 text-lg">Completing login...</Text>
    </View>
  );
}