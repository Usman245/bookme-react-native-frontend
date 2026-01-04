import useCartStore from "@/store/cart.store";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useState } from "react";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function FoodDetail() {
  const router = useRouter();
  const { item } = useLocalSearchParams();
  const food = JSON.parse(item as string);
  const { addToCart, cart } = useCartStore();

  const [quantity, setQuantity] = useState(1);
  const isAdded = cart.find((item) => item.id === food.id);

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
        <View className="p-4">
          {/* Back Button */}
          <TouchableOpacity onPress={() => router.back()} className="mb-3">
            <Ionicons name="chevron-back" size={24} color="black" />
          </TouchableOpacity>

          {/* Food Image */}
          <Image
            source={{ uri: food.picture }}
            className="w-full h-60 rounded-3xl mb-4"
            resizeMode="contain"
          />

          {/* Title & Info */}
          <Text className="text-2xl font-bold">{food.name}</Text>
          <Text className="text-gray-500 text-base mb-2">{food.category}</Text>

          {/* Rating & Price */}
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center">
              <Text className="text-yellow-500 text-lg mr-1">⭐</Text>
              <Text className="text-base text-gray-700">4.9/5</Text>
            </View>
            <Text className="text-2xl font-bold text-[#FF6B00]">
              ${food.price}
            </Text>
          </View>

          {/* Description */}
          <Text className="text-gray-600 mt-4 leading-6">
            {food.description ||
              "This is a classic fast food burger packed with flavor, served with fresh lettuce, tomato, and crispy pickles."}
          </Text>

          {/* Example Toppings */}
          <Text className="text-lg font-semibold mt-6 mb-3">Toppings</Text>
          <View className="flex-row flex-wrap gap-3">
            {["Tomato", "Onion", "Cheese", "Bacon"].map((t) => (
              <View
                key={t}
                className="px-4 py-2 bg-white border border-gray-200 rounded-xl shadow-sm"
              >
                <Text>{t}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Bottom Bar */}
      <View className="absolute bottom-8 left-0 right-0 bg-white shadow-lg p-4 flex-row items-center justify-between">
        <View className="flex-row items-center">
          <TouchableOpacity
            onPress={() => setQuantity(Math.max(1, quantity - 1))}
            className="px-3 py-1 border border-gray-400 rounded-full"
          >
            <Text className="text-xl">−</Text>
          </TouchableOpacity>
          <Text className={`mx-3 text-lg font-semibold ${isAdded ? "text-green-500" : ""}`}>{quantity}</Text>
          <TouchableOpacity
            onPress={() => setQuantity(quantity + 1)}
            className="px-3 py-1 border border-gray-400 rounded-full"
          >
            <Text className={`text-xl ${isAdded ? "text-green-500" : ""}`}>+</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          className={`bg-[#FF6B00] px-6 py-3 rounded-full ${isAdded ? "opacity-90 bg-gray-500" : ""}`}
          onPress={() => addToCart(food)}
        >
          <Text
            className={`text-white font-semibold text-base `}
          >
            {isAdded
              ? "Added"
              : `Add to cart ($${(food.price * quantity).toFixed(2)})`}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
