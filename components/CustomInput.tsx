import { customInputs } from "@/types";
import React, { useState } from "react";
import { Text, TextInput, View } from "react-native";

const CustomInput = ({
  placeholder = "Enter Text",
  value,
  onChangeText,
  label,
  secureText = false,
  keyboardType = "default",
}: customInputs) => {
  const [isFocused, setFocused] = useState(false);
  return (
    <View className="w-full ">
      <Text className="label">{label}</Text>
      <TextInput
        autoCapitalize="none"
        autoCorrect={false}
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureText}
        onFocus={()=>setFocused(true)}
        onBlur={()=>setFocused(false)}
        placeholder={placeholder}
        keyboardType={keyboardType}
        placeholderTextColor="#888"
        className={`${isFocused ? "border-primary" : 'border-gray-300'} input `}
      />
    </View>
  );
};

export default CustomInput;
