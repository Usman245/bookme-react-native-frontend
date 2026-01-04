import emptyState from "@/assets/images/empty-state.png";
import FoodCard from "@/components/FoodCard";
import { images } from "@/constant";
import { FoodItem, getItems } from "@/lib/foodItems";
import { foodItem } from "@/types";
import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import CartButton from "../../components/CartButton";

const SearchScreen = () => {
  const [search, setSearch] = useState("");
  const [items, setItems] = useState<FoodItem[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (query: string) => {
    setLoading(true);
    try {
      const result = await getItems(query);
      if (result && result.documents) {
        setItems(result.documents as FoodItem[]);
      } else {
        setItems([]);
      }
    } catch (error) {
      console.error(error);
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Debounced effect
  useEffect(() => {
    // Don’t call on initial render or if query too short
    if (search.length < 3) {
      setItems([]);
      return;
    }

    // Wait 500ms after user stops typing
    const delayDebounce = setTimeout(() => {
      handleSearch(search);
    }, 500);

    // Cleanup timeout if user types again before delay completes
    return () => clearTimeout(delayDebounce);
  }, [search]);

  return (
    <SafeAreaView className="flex-1 bg-[#FAFAFA]">
      <View className="justify-between my-5 flex-row w-full px-5">
        <View className="flex-start">
          <Text className="text-lg small-bold text-primary">Search</Text>
          <TouchableOpacity className="flex-center flex-row gap-x-1 mt-0.5">
            <Text className="paragraph-bold text-dark-100">
              Find your search
            </Text>
            <Image
              source={images.arrowDown}
              className="size-3"
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>
        <CartButton />
      </View>

      <View className="px-4 flex-1">
        <View className="flex flex-row items-center w-full mt-2 bg-white rounded-full px-4">
          <TextInput
            placeholder="Type something"
            value={search}
            onChangeText={setSearch}
            className="bg-transparent flex-1 py-4 pl-4 text-lg font-quicksand-medium"
          />
          <Ionicons name="search" size={20} color="black" />
        </View>

        <View className="flex-1 items-center justify-center">
          {loading ? (
            <ActivityIndicator />
          ) : items.length > 0 ? (
            <ScrollView contentContainerStyle={{ padding: 16 }}>
              <View className="flex-row flex-wrap justify-between">
                {items.map((item) => (
                  <FoodCard key={item.$id} item={item as unknown as foodItem} />
                ))}
              </View>
            </ScrollView>
          ) : (
            <View className="items-center justify-center">
              <Image source={emptyState} className="w-48 h-36 object-cover" />
              <Text className="text-xl mt-2 small-bold">
                Nothing matched your search
              </Text>
              <Text className="text-center text-gray-500 small-bold mt-2">
                Try a different search term or check for typos.
              </Text>
            </View>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
};

export default SearchScreen;
