import useAuthStore from "@/store/auth.store";
import useCartStore from "@/store/cart.store";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { Tabs } from "expo-router";
import React from "react";
import { Platform, Text, View } from "react-native";

const TabLayout = () => {
  const { isAuthenticated } = useAuthStore();
  const { cart } = useCartStore();

  // if (!isAuthenticated) {
  //     return <Redirect href='/(auth)/signin' />
  // }

  return (
    //how to remove top header which tells page name with current tab

    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "orange",
        tabBarStyle: {
          position: "absolute",
          bottom: Platform.OS === "ios" ? 20 : 25, // give space from bottom
          marginLeft: 10,
          marginRight: 10,
          borderRadius: 50, // rounded-full
          height:65,
          backgroundColor: "white",
          // paddingBottom: 0,
          paddingTop: 8,
          boxShadow: '0px -10px 30px 0px #0000000F',

        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => (
            <FontAwesome size={28} name="home" color={color} />
          ),
          headerShown: false,
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          title: "Search",
          tabBarIcon: ({ color }) => (
            <FontAwesome size={28} name="search" color={color} />
          ),
          headerShown: false,
        }}
      />
      <Tabs.Screen
        name="cart"
        options={{
          title: "Cart",
          tabBarIcon: ({ color }) => (
            <View className="relative pr-2">
              <FontAwesome size={28} name="shopping-cart" color={color} />
              <View className="absolute -right-2 -top-2 z-10 w-5 h-5 flex items-center justify-center bg-orange-500 rounded-full">
                <Text className="text-sm font-quicksand-semibold font-semibold text-white">
                  {cart.length}
                </Text>
              </View>
            </View>
          ),
          headerShown: false,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color }) => (
            <FontAwesome size={28} name="user" color={color} />
          ),
        }}
      />
       <Tabs.Screen
    name="category"
    options={{
      href: null, // hides from tab bar
      headerShown: false,
    }}
  />
    </Tabs>
  );
};

export default TabLayout;
