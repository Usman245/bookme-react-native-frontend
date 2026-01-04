import { images } from "@/constant";
import useCartStore from "@/store/cart.store";
import { useRouter } from "expo-router";
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";

const CartButton = () => {
  const { cart } = useCartStore();
  const totalItems = cart.length

  const router = useRouter();
  return (
    <TouchableOpacity
      className="cart-btn"
      onPress={() => {
        router.push("/(tabs)/cart");
      }}
    >
      <Image source={images.bag} className="size-5" resizeMode="contain" />
      {totalItems > 0 && (
        <View className="cart-badge">
          <Text className="small-bold text-white">{totalItems}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

export default CartButton;
