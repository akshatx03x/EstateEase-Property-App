import { ID } from "react-native-appwrite";
import { config, databases } from "./appwrite";
import {
  agentImages,
  galleryImages,
  propertiesImages,
  reviewImages,
} from "./data";

const COLLECTIONS = {
  AGENT: config.agentsCollectionId,
  REVIEWS: config.reviewsCollectionId,
  GALLERY: config.galleriesCollectionId,
  PROPERTY: config.propertiesCollectionId,
};

const propertyTypes = [
  "House",
  "Townhouse",
  "Condo",
  "Duplex",
  "Studio",
  "Villa",
  "Appartment",
  "Other",
];

const facilities = [
  "Laundry",
  "Parking",
  "Gym",
  "Wifi",
  "Pet-friendly",
];

function getRandomSubset<T>(
  array: T[],
  minItems: number,
  maxItems: number
): T[] {
  if (minItems > maxItems) {
    throw new Error("minItems cannot be greater than maxItems");
  }
  if (minItems < 0 || maxItems > array.length) {
    throw new Error(
      "minItems or maxItems are out of valid range for the array"
    );
  }

  // Generate a random size for the subset within the range [minItems, maxItems]
  const subsetSize =
    Math.floor(Math.random() * (maxItems - minItems + 1)) + minItems;

  // Create a copy of the array to avoid modifying the original
  const arrayCopy = [...array];

  // Shuffle the array copy using Fisher-Yates algorithm
  for (let i = arrayCopy.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1));
    [arrayCopy[i], arrayCopy[randomIndex]] = [
      arrayCopy[randomIndex],
      arrayCopy[i],
    ];
  }

  // Return the first `subsetSize` elements of the shuffled array
  return arrayCopy.slice(0, subsetSize);
}

async function seed() {
  try {
    console.log("Starting seed process...");
    console.log("Config check:", {
      databaseId: config.databaseId,
      collections: COLLECTIONS,
    });

    // Clear existing data from all collections
    console.log("Clearing existing data...");
    for (const key in COLLECTIONS) {
      const collectionId = COLLECTIONS[key as keyof typeof COLLECTIONS];
      console.log(`Clearing collection: ${key} (${collectionId})`);
      const documents = await databases.listDocuments(
        config.databaseId!,
        collectionId!
      );
      console.log(`Found ${documents.documents.length} documents in ${key}`);
      for (const doc of documents.documents) {
        await databases.deleteDocument(
          config.databaseId!,
          collectionId!,
          doc.$id
        );
      }
      console.log(`Cleared ${documents.documents.length} documents from ${key}`);
    }

    console.log("Cleared all existing data.");

    // Seed Agents
    console.log("Seeding agents...");
    const agents = [];
    for (let i = 1; i <= 5; i++) {
      try {
        const agent = await databases.createDocument(
          config.databaseId!,
          COLLECTIONS.AGENT!,
          ID.unique(),
          {
            name: `Agent ${i}`,
            email: `agent${i}@example.com`,
            avatar: agentImages[Math.floor(Math.random() * agentImages.length)],
          }
        );
        agents.push(agent);
        console.log(`Created agent: ${agent.name}`);
      } catch (error) {
        console.error(`Error creating agent ${i}:`, error);
        throw error; // Stop seeding if agent creation fails
      }
    }
    console.log(`Seeded ${agents.length} agents.`);

    // Seed Reviews
    console.log("Seeding reviews...");
    const reviews = [];
    for (let i = 1; i <= 20; i++) {
      try {
        const review = await databases.createDocument(
          config.databaseId!,
          COLLECTIONS.REVIEWS!,
          ID.unique(),
          {
            name: `Reviewer ${i}`,
            avatar: reviewImages[Math.floor(Math.random() * reviewImages.length)],
            review: `This is a review by Reviewer ${i}.`,
            rating: Math.floor(Math.random() * 5) + 1, // Rating between 1 and 5
          }
        );
        reviews.push(review);
        console.log(`Created review: ${review.name}`);
      } catch (error) {
        console.error(`Error creating review ${i}:`, error);
        throw error;
      }
    }
    console.log(`Seeded ${reviews.length} reviews.`);

    // Seed Galleries
    console.log("Seeding galleries...");
    const galleries = [];
    for (const image of galleryImages) {
      try {
        const gallery = await databases.createDocument(
          config.databaseId!,
          COLLECTIONS.GALLERY!,
          ID.unique(),
          { image }
        );
        galleries.push(gallery);
        console.log(`Created gallery item`);
      } catch (error) {
        console.error(`Error creating gallery item:`, error);
        throw error;
      }
    }

    console.log(`Seeded ${galleries.length} galleries.`);

    // Seed Properties
    console.log("Seeding properties...");
    for (let i = 1; i <= 20; i++) {
      try {
        const assignedAgent = agents[Math.floor(Math.random() * agents.length)];

        const assignedReviews = getRandomSubset(reviews, 5, 7); // 5 to 7 reviews
        const assignedGalleries = getRandomSubset(galleries, 3, 8); // 3 to 8 galleries

        const selectedFacilities = facilities
          .sort(() => 0.5 - Math.random())
          .slice(0, Math.floor(Math.random() * facilities.length) + 1);

        const image =
          propertiesImages.length - 1 >= i
            ? propertiesImages[i]
            : propertiesImages[
                Math.floor(Math.random() * propertiesImages.length)
              ];

        const property = await databases.createDocument(
          config.databaseId!,
          COLLECTIONS.PROPERTY!,
          ID.unique(),
          {
            name: `Property ${i}`,
            type: propertyTypes[Math.floor(Math.random() * propertyTypes.length)],
            description: `This is the description for Property ${i}.`,
            address: `123 Property Street, City ${i}`,
            geolocation: `192.168.1.${i}, 192.168.1.${i}`,
            price: Math.floor(Math.random() * 9000) + 1000,
            area: Math.floor(Math.random() * 3000) + 500,
            bedrooms: Math.floor(Math.random() * 5) + 1,
            bathrooms: Math.floor(Math.random() * 5) + 1,
            rating: Math.floor(Math.random() * 5) + 1,
            facilities: selectedFacilities,
            image: image,
            agent: assignedAgent.$id,
            reviews: assignedReviews.map((review) => review.$id),
            gallery: assignedGalleries.map((gallery) => gallery.$id),
          }
        );

        console.log(`Seeded property: ${property.name}`);
      } catch (error) {
        console.error(`Error creating property ${i}:`, error);
        throw error;
      }
    }

    console.log("Data seeding completed successfully.");
  } catch (error) {
    console.error("Error seeding data:", error);
    throw error; // Re-throw to allow caller to handle
  }
}

export default seed;