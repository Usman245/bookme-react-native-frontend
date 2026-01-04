import { foodItem } from "@/types";
import { RelativePathString, useRouter } from "expo-router";
import React from "react";
import { Image, Text, TouchableOpacity } from "react-native";

export default function FoodCard({ item }: { item: foodItem }) {
  const router = useRouter();

  const handlePress = () => {
    router.push({
      pathname: `/itemDetail/${item.id}` as RelativePathString,
      params: { item: JSON.stringify(item) },
    });
  };

  return (
    <TouchableOpacity
      className="w-[48%] bg-white rounded-2xl shadow-md mb-5 p-3 items-center"
      onPress={handlePress}
    >
      <Image
        source={{ uri: item.picture }}
        className="w-[75%] h-32 -mt-8 rounded-2xl mb-2"
        resizeMode="cover"
      />
      <Text className="text-xl font-bold text-center truncate font-quicksand-bold">{item.name}</Text>
      <Text className="text-gray-500 text-base mt-2 font-quicksand-regular">From ${item.price}</Text>

      <TouchableOpacity className="mt-2">
        <Text className="text-[#FF6B00] font-semibold text-lg font-quicksand-semibold">+ Add to cart</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
}
