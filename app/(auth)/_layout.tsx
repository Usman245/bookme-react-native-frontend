import { images } from "@/constant";
import useAuthStore from "@/store/auth.store";
import { Redirect, Slot } from "expo-router";
import React, { useEffect } from "react";
import {
  Dimensions,
  Image,
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  View
} from "react-native";

const AuthLayout = () => {
  const { isAuthenticated, isLoading, fetchAuthenticatedUser } = useAuthStore();
  
  useEffect(() => {
    // Check authentication status when component mounts
    fetchAuthenticatedUser();
  }, []);

  
  // if (isLoading) {
  //   return (
  //     <View className="flex-1 justify-center items-center bg-white">
  //       <Text>Loading...</Text>
  //     </View>
  //   );
  // }
  
  if (isAuthenticated) return <Redirect href='/(tabs)'/>
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        className="bg-white h-full"
        keyboardShouldPersistTaps="handled"
      >
        <View
          className="w-full"
          style={{ height: Dimensions.get("screen").height / 2.5 }}
        >
          <ImageBackground
            source={images.loginGraphic}
            className="size-full rounded-b-lg "
            resizeMode="stretch"
          />
          <Image
            source={images.logo}
            className="self-center size-48 absolute -bottom-16 z-10"
          />
        </View>
    <Slot/>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default AuthLayout;
