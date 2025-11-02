import icons from "@/constants/icons";
import images from "@/constants/images";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { Models } from "react-native-appwrite";

interface PropertyDocument extends Models.Document {
  image: string;
  rating: number;
  name: string;
  address: string;
  price: number;
  agent?: any;
  reviews?: string[];
  gallery?: string[];
  type?: string;
  description?: string;
  geolocation?: string;
  area?: number;
  bedrooms?: number;
  bathrooms?: number;
  facilities?: string[];
}

interface Props {
  item: PropertyDocument;
  onPress?: () => void;
}

export const FeaturedCard = ({ item, onPress }: Props) => {
  console.log('FeaturedCard rendering:', item.name, item.image);
  
  return (
    <TouchableOpacity
      onPress={onPress}
      className="flex flex-col items-start w-60 h-80 relative"
      style={{ width: 240, height: 320 }} // Explicit dimensions as fallback
    >
      <Image 
        source={{ uri: item.image }} 
        className="size-full rounded-2xl"
        style={{ width: '100%', height: '100%', borderRadius: 16 }}
        resizeMode="cover"
        onError={(e) => console.log('Image load error:', e.nativeEvent.error)}
        onLoad={() => console.log('Image loaded:', item.name)}
      />

      <Image
        source={images.cardGradient}
        className="size-full rounded-2xl absolute bottom-0"
        style={{ width: '100%', height: '100%', borderRadius: 16 }}
        resizeMode="cover"
      />

      <View className="flex flex-row items-center bg-white/90 px-3 py-1.5 rounded-full absolute top-5 mt-1 right-5">
        <Image source={icons.star} className="size-3.5" />
        <Text className="text-xs font-rubik-bold text-white ml-0.5">
          {item.rating}
        </Text>
      </View>

      <View className="flex flex-col items-center absolute bottom-5 inset-x-5">
        <Text
          className="text-xl font-rubik-extrabold text-white bottom-5"
          numberOfLines={1}
        >
          {item.name}
        </Text>
        <Text className="text-base font-rubik text-white" numberOfLines={1}>
          {item.address}
        </Text>

        <View className="flex flex-row items-center mt-1  justify-between w-full">
          <Text className="text-xl font-rubik-extrabold text-white">
            ${item.price}
          </Text>
          <Image source={icons.heart} className="size-5 " />
        </View>
      </View>
    </TouchableOpacity>
  );
};

export const Card = ({ item, onPress }: Props) => {
  return (
    <TouchableOpacity
      className="flex-1 w-full mt-4 px-3 py-4 rounded-lg bg-white shadow-lg shadow-black-100/70 relative"
      onPress={onPress}
    >
      <View className="flex flex-row items-center absolute px-2 top-5 right-5 bg-white/90 p-1 rounded-full z-50 mt-5">
        <Image source={icons.star} className="size-2.5" />
        <Text className="text-xs font-rubik-bold text-white ml-0.5">
          {item.rating}
        </Text>
      </View>

      <Image 
        source={{ uri: item.image }} 
        className="w-full h-40 rounded-lg"
        style={{ width: '100%', height: 160, borderRadius: 8 }}
        resizeMode="cover"
      />

      <View className="flex flex-col mt-2">
        <Text className="text-base font-rubik-bold text-black-300">
          {item.name}
        </Text>
        <Text className="text-xs font-rubik text-black-100">
          {item.address}
        </Text>

        <View className="flex flex-row items-center justify-between mt-2">
          <Text className="text-base font-rubik-bold text-primary-300">
            ${item.price}
          </Text>
          <Image
            source={icons.heart}
            className="w-5 h-5 mr-2"
            tintColor="#191D31"
          />
        </View>
      </View>
    </TouchableOpacity>
  );
};