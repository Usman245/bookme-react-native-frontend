import { customButton } from '@/types'
import React from 'react'
import { ActivityIndicator, Text, TouchableOpacity, View } from 'react-native'

const CustomButton = ({onPress,title,style,textStyle,leftIcon,isLoading}:customButton) => {
  return (
    <TouchableOpacity className={`custom-btn ${style}`} onPress={onPress}>
        {
            leftIcon
        }
        <View className='flex-center flex-row'>
            {
                isLoading ? (
                    <ActivityIndicator size='small' color='white'/>
                ) :(
                    <Text className={`text-white-100 paragraph-semibold ${textStyle}`}>
                        {title}
                    </Text>
                )
            }
        </View>
    </TouchableOpacity>
  )
}

export default CustomButton