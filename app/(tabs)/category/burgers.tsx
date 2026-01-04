import FoodCard from '@/components/FoodCard'
import { FoodItem, getItemsByCategory } from '@/lib/foodItems'
import { foodItem } from '@/types'
import { useCallback, useEffect, useState } from 'react'
import { ActivityIndicator, ScrollView, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function BurgersScreen() {
  const [items, setItems] = useState<FoodItem[]>([])
  const [loading, setLoading] = useState<boolean>(false)
  const [hasMore, setHasMore] = useState<boolean>(true)
  const [cursor, setCursor] = useState<string | undefined>(undefined)

  const load = useCallback(async () => {
    if (loading || !hasMore) return
    setLoading(true)
    const res = await getItemsByCategory('burgers', 10, cursor)
    setItems(prev => [...prev, ...res.documents])
    const newCursor = res.documents.length ? res.documents[res.documents.length - 1].$id : cursor
    setCursor(newCursor)
    setHasMore(items.length + res.documents.length < res.total)
    setLoading(false)
  }, [loading, hasMore, cursor, items.length])

  useEffect(() => {
    load()
  }, [])

  return (
    <SafeAreaView className="flex-1 bg-white">
     <ScrollView contentContainerStyle={{ padding: 16 }}>
        <View className="flex-row flex-wrap justify-between">
          {items.map((item,index) => (
            <View key={item.$id} className={index % 2 === 0 ? "mt-10" : "mt-20"}>
            <FoodCard item={item as unknown as foodItem} />
            </View>
          ))}
        </View>
      </ScrollView>
      {loading && (
        <View className="absolute inset-0 justify-center items-center">
          <ActivityIndicator size="large" color="#FF6B00" />
        </View>
      )}
    </SafeAreaView>
  )
}


