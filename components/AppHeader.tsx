import { images } from '@/constant'
import { Image, Text, TouchableOpacity, View } from 'react-native'
import CartButton from './CartButton'

export default function AppHeader() {
  return (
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
      <CartButton />
    </View>
  )
}


