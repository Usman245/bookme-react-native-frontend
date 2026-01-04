import { images } from "@/constant";
import useCartStore from "@/store/cart.store";
import { foodItem } from "@/types";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Cart = () => {
  const { cart, removeFromCart, decreaseQuantity, increaseQuantity } =
    useCartStore();

  const handelQunatityChange = (
    operation: { operation: "increase" | "decrease" },
    id: foodItem["id"]
  ) => {
    if (operation.operation === "increase") {
      increaseQuantity(id);
    } else if (operation.operation === "decrease") {
      decreaseQuantity(id);
    }
  };

  const handelDelete = (id: string) => {
    removeFromCart(id);
  };

  function calculatePrice() {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  }

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <View className=" justify-between my-5 flex-row w-full px-5">
        <View className="flex-start">
          <Text className="small-bold text-primary">Deliver To</Text>
          <TouchableOpacity className="flex-center flex-row gap-x-1 mt-0.5">
            <Text className="paragraph-bold text-dark-100">London</Text>
            <Image
              source={images.arrowDown}
              className="size-3"
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>
        <View>
          <TouchableOpacity className="px-2 py-1.5 border border-orange-500  rounded-full ">
            <Text className="font-quicksand-medium font-medium text-base text-orange-400">
              Change Location
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <View className="p-4">
        {cart.length > 0 ? (
          <>
            {cart.map((item) => (
              <View
                key={item.$id ?? item.id}
                className="flex-row items-center justify-between mb-4 bg-white rounded-2xl p-2.5 shadow"
                style={{ boxShadow: "6px 6px 60px 0px #0000000A" }}
              >
                <View className="flex flex-row items-center gap-4">
                  {/* Image */}
                  <View className="bg-orange-100 rounded-lg p-2 mr-4">
                    <Image
                      source={{ uri: item.picture }}
                      className="w-16 h-16 rounded-lg"
                      resizeMode="cover"
                    />
                  </View>

                  {/* Item Details */}
                  <View className="">
                    <Text className="text-xl font-bold font-quicksand-bold">
                      {item.name}
                    </Text>
                    <Text className="text-orange-500 mt-1 text-lg font-semibold font-quicksand-semibold">
                      ${item.price}
                    </Text>

                    {/* Quantity Controls */}
                    <View className="flex-row items-center mt-1">
                      <TouchableOpacity
                        className="px-2 py-1"
                        onPress={() =>
                          handelQunatityChange(
                            { operation: "decrease" },
                            item.id
                          )
                        }
                      >
                        <Text className="text-2xl font-bold text-orange-400">
                          -
                        </Text>
                      </TouchableOpacity>

                      <Text className="mx-1.5 text-lg small-bold">
                        {item.quantity}
                      </Text>

                      <TouchableOpacity
                        className="px-2 py-1"
                        onPress={() =>
                          handelQunatityChange(
                            { operation: "increase" },
                            item.id
                          )
                        }
                      >
                        <Text className="text-2xl font-bold text-orange-400">
                          +
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>

                <View className="flex-1 justify-end items-end">
                  {/* Delete Icon */}
                  <TouchableOpacity
                    className="ml-2"
                    onPress={() => removeFromCart(item.id)}
                  >
                    <Ionicons name="trash-outline" size={24} color="red" />
                  </TouchableOpacity>
                </View>
              </View>
            ))}
            <View className="p-4 border border-[#ededed] font-quicksand rounded-xl shaddow-xl">
              <Text className="font-bold text-2xl leading-[40px] mb-2 font-quicksand-regular">
                Payment Summary
              </Text>
              <View className="flex flex-row items-center justify-between mb-2">
                <Text className="text-gray-500 text-lg font-normal font-quicksand-bold">
                  Total Item ({cart.length}
                </Text>
                <Text className="font-semibold text-lg">
                  ${calculatePrice()}
                </Text>
              </View>
              <View className="flex flex-row items-center justify-between mb-2">
                <Text className="text-gray-500 text-lg font-normal font-quicksand-bold">
                  Delivery Fee
                </Text>
                <Text className="font-semibold text-lg">Free</Text>
              </View>
              <View className="flex flex-row items-center justify-between mb-3">
                <Text className="text-gray-500 text-lg font-normal font-quicksand-bold">
                  Discount
                </Text>
                <Text className="text-green-500 font-semibold text-lg">
                  -5$
                </Text>
              </View>
              <View className="flex flex-row items-center justify-between pt-1 border-t-[1px] border-[#555657]/50">
                <Text className="text-gray-500 text-lg font-normal font-quicksand-bold">
                  Total
                </Text>
                <Text className=" font-semibold text-lg">
                  ${calculatePrice() -5}
                </Text>
              </View>
            </View>

            <TouchableOpacity className="mt-4 bg-orange-500 w-full rounded-full py-3 text-center ">
              <Text className="text-white font-quicksand-semibold text-base text-center">Order Now</Text>
            </TouchableOpacity>
          </>
        ) : (
          <View className="flex-1 justify-center items-center">
            <Ionicons name="cart-outline" size={80} color="gray" />
            <Text className="text-gray-500 mt-4 text-lg">
              Your cart is empty
            </Text>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
};

export default Cart;
