import * as Linking from "expo-linking";
import { openAuthSessionAsync } from "expo-web-browser";
import {
  Account,
  Avatars,
  Client,
  Databases,
  OAuthProvider,
  Query,
  Storage
} from "react-native-appwrite";

export const config = {
  platform: "com.jsm.restate",
  endpoint: process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT,
  projectId: process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID,
  databaseId: process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID,
  galleriesCollectionId:
    process.env.EXPO_PUBLIC_APPWRITE_GALLERIES_COLLECTION_ID,
  reviewsCollectionId: process.env.EXPO_PUBLIC_APPWRITE_REVIEWS_COLLECTION_ID,
  agentsCollectionId: process.env.EXPO_PUBLIC_APPWRITE_AGENTS_COLLECTION_ID,
  propertiesCollectionId:
    process.env.EXPO_PUBLIC_APPWRITE_PROPERTIES_COLLECTION_ID,
  bucketId: process.env.EXPO_PUBLIC_APPWRITE_BUCKET_ID,
};

// Debug: Log config values (remove in production)
console.log("Appwrite Config:", {
  endpoint: config.endpoint,
  projectId: config.projectId,
  databaseId: config.databaseId,
  propertiesCollectionId: config.propertiesCollectionId,
  agentsCollectionId: config.agentsCollectionId,
  reviewsCollectionId: config.reviewsCollectionId,
  galleriesCollectionId: config.galleriesCollectionId,
});

export const client = new Client();
client
  .setEndpoint(config.endpoint!)
  .setProject(config.projectId!)
  .setPlatform(config.platform!);

export const avatar = new Avatars(client);
export const account = new Account(client);
export const databases = new Databases(client);
export const storage = new Storage(client);

export async function login() {
  try {
    const redirectUri = Linking.createURL("/");

    const response = await account.createOAuth2Token(
      OAuthProvider.Google,
      redirectUri
    );
    if (!response) throw new Error("Create OAuth2 token failed");

    const browserResult = await openAuthSessionAsync(
      response.toString(),
      redirectUri
    );
    if (browserResult.type !== "success")
      throw new Error("Create OAuth2 token failed");

    const url = new URL(browserResult.url);
    const secret = url.searchParams.get("secret")?.toString();
    const userId = url.searchParams.get("userId")?.toString();
    if (!secret || !userId) throw new Error("Create OAuth2 token failed");

    const session = await account.createSession(userId, secret);
    if (!session) throw new Error("Failed to create session");

    return true;
  } catch (error) {
    console.error(error);
    return false;
  }
}

export async function logout() {
  try {
    const result = await account.deleteSession("current");
    return result;
  } catch (error) {
    console.error(error);
    return false;
  }
}

export async function getCurrentUser(params?: Record<string, string | number>) {
  try {
    // Check if user has a current session to avoid scope errors for guests
    await account.getSession('current');

    const result = await account.get();
    if (result.$id) {
      const userAvatar = avatar.getInitials(result.name);

      return {
        ...result,
        avatar: userAvatar.toString(),
      };
    }

    return null;
  } catch (error) {
    console.log(error);
    return null;
  }
}

export async function getLatestProperties() {
  try {
    const result = await databases.listDocuments(
      config.databaseId!,
      config.propertiesCollectionId!,
      [Query.orderAsc("$createdAt"), Query.limit(5)]
    );

    // Populate agents for each property
    const propertiesWithAgents = await Promise.all(
      result.documents.map(async (property) => {
        if (property.agent) {
          try {
            const agent = await databases.getDocument(
              config.databaseId!,
              config.agentsCollectionId!,
              property.agent
            );
            property.agent = agent;
          } catch (error) {
            console.error("Error fetching agent for property:", property.$id, error);
            // Keep the agent ID if fetch fails
            // property.agent remains as the ID string
          }
        }
        return property;
      })
    );

    console.log("getLatestProperties: Fetched documents:", propertiesWithAgents.length);
    return propertiesWithAgents;
  } catch (error) {
    console.error("getLatestProperties error:", error);
    return [];
  }
}

export async function getProperties({
  filter,
  query,
  limit,
}: {
  filter: string;
  query: string;
  limit?: number;
}) {
  try {
    const buildQuery = [Query.orderDesc("$createdAt")];

    if (filter && filter !== "All")
      buildQuery.push(Query.equal("type", filter));

    // Note: Search functionality removed due to fulltext index requirements
    // Only filtering by type is supported

    if (limit) buildQuery.push(Query.limit(limit));

    const result = await databases.listDocuments(
      config.databaseId!,
      config.propertiesCollectionId!,
      buildQuery
    );

    // Populate agents for each property
    const propertiesWithAgents = await Promise.all(
      result.documents.map(async (property) => {
        if (property.agent) {
          try {
            const agent = await databases.getDocument(
              config.databaseId!,
              config.agentsCollectionId!,
              property.agent
            );
            property.agent = agent;
          } catch (error) {
            console.error("Error fetching agent for property:", property.$id, error);
            // Keep the agent ID if fetch fails
            // property.agent remains as the ID string
          }
        }
        return property;
      })
    );

    console.log("getProperties: Fetched documents:", propertiesWithAgents.length, "with params:", { filter, query, limit });
    return propertiesWithAgents;
  } catch (error) {
    console.error("getProperties error:", error);
    return [];
  }
}

// write function to get property by id
export async function getPropertyById({ id }: { id: string }) {
  try {
    const result = await databases.getDocument(
      config.databaseId!,
      config.propertiesCollectionId!,
      id
    );

    // Populate agent
    if (result.agent) {
      const agent = await databases.getDocument(
        config.databaseId!,
        config.agentsCollectionId!,
        result.agent
      );
      result.agent = agent;
    }

    // Populate reviews
    if (result.reviews && result.reviews.length > 0) {
      const reviews = await Promise.all(
        result.reviews.map((reviewId: string) =>
          databases.getDocument(
            config.databaseId!,
            config.reviewsCollectionId!,
            reviewId
          )
        )
      );
      result.reviews = reviews;
    }

    // Populate gallery
    if (result.gallery && result.gallery.length > 0) {
      const galleries = await Promise.all(
        result.gallery.map((galleryId: string) =>
          databases.getDocument(
            config.databaseId!,
            config.galleriesCollectionId!,
            galleryId
          )
        )
      );
      result.gallery = galleries;
    }

    return result;
  } catch (error) {
    console.error("getPropertyById error:", error);
    return null;
  }
}
