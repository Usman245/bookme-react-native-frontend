import CustomButton from "@/components/CustomButton";
import CustomInput from "@/components/CustomInput";
import { createuser } from "@/lib/appwrite";
import useAuthStore from "@/store/auth.store";
import { Link, router } from "expo-router";
import React, { useState } from "react";
import { Alert, Text, View } from "react-native";

const signup = () => {
  const [isSubmitting, setIssubmitting] = useState(false);
  const [form, setForm] = useState({ name:'',email: "", password: "" });
  const { fetchAuthenticatedUser } = useAuthStore();

  const submit = async () => {
    const { name, email, password } = form;
    if (!form.email || !form.password || !form.name) {
      Alert.alert("Error", "Please enter a valid value");
      return;
    }
    setIssubmitting(true);

    try {
      await createuser({
        email,
        name,
        password,
      });

      // Update the auth store with the current user
      await fetchAuthenticatedUser();

      Alert.alert('Success', 'Account created successfully!');
      router.replace('/(tabs)');
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to create account');
    } finally {
      setIssubmitting(false);
    }
  };
  return (
    <View className="gap-10 bg-white rounded-lg p-5 mt-5">
         <CustomInput
        value={form.name}
        label="Full Name"
        placeholder="Enter your name"
        onChangeText={(text) => {
            setForm({...form, name:text})
        }}
        keyboardType="default"
        secureText={false}
      />
      <CustomInput
        value={form.email}
        label="Email"
        placeholder="Enter your email"
        onChangeText={(text) => {
            setForm({...form, email:text})
        }}
        keyboardType="email-address"
        secureText={false}
      />
      <CustomInput
        value={form.password}
        label="Password"
        placeholder="Enter your password"
        onChangeText={(text) => {
            setForm({...form, password:text})
        }}
        keyboardType="default"
        secureText={true}
      />
      <CustomButton
        title="Sign Up"
        onPress={submit}
        textStyle=""
        style=""
        isLoading={isSubmitting}
        leftIcon=""
      />
      <View className="flex justify-center mt-5 flex-row gap-2">
        <Text className="base-regular text-gray-100 ">
          Have an account
        </Text>
        <Link
          href={"/(auth)/signin"}
          className="base-bold text-primary underline"
        >
          Sign In
        </Link>
      </View>
    </View>
  );
};

export default signup;
