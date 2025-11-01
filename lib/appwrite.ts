import * as Linking from 'expo-linking';
import * as WebBrowser from 'expo-web-browser';
import { Account, Avatars, Client, OAuthProvider } from 'react-native-appwrite';

// Important: This completes the web browser session
WebBrowser.maybeCompleteAuthSession();

export const config = {
  platform: 'com.estateease', 
  endpoint: process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT!,
  projectId: process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!,
};

export const client = new Client()
  .setEndpoint(config.endpoint)
  .setProject(config.projectId)
  .setPlatform(config.platform);

export const avatar = new Avatars(client);
export const account = new Account(client);

export async function login() {
  try {
    const redirectUri = Linking.createURL('oauth');
    console.log('Redirect URI:', redirectUri);

    // This creates the OAuth URL
    const response = await account.createOAuth2Token(
      OAuthProvider.Google,
      redirectUri,
      redirectUri
    );

    console.log('Opening browser for OAuth...');
    
    // Open the browser for authentication
    const result = await WebBrowser.openAuthSessionAsync(
      response?.toString() ?? '',
      redirectUri
    );

    console.log('Browser result:', result);

    if (result.type === 'success') {
      // The session is now created, return success
      return true;
    }
    
    return false;
  } catch (error) {
    console.error('Login failed:', error);
    return false;
  }
}

export async function getCurrentUser() {
  try {
    const user = await account.get();
    if(user.$id){
        const userAvatar = avatar.getInitials(user.name, 128, 128);
        return {
            ...user,
            avatar: userAvatar.toString() 
        };
    }
    return null;
  } catch (error) {
    console.log('No active session found.');
    return null;
  }
}

export async function logout() {
  try {
    await account.deleteSession('current');
    return true;
  } catch (error) {
    console.error('Logout failed:', error);
    return false;
  }
}