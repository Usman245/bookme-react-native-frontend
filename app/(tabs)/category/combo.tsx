import { FoodItem, getItemsByCategory } from '@/lib/foodItems'
import { useCallback, useEffect, useState } from 'react'
import { ActivityIndicator, FlatList, Image, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function ComboScreen() {
  const [items, setItems] = useState<FoodItem[]>([])
  const [loading, setLoading] = useState<boolean>(false)
  const [hasMore, setHasMore] = useState<boolean>(true)
  const [cursor, setCursor] = useState<string | undefined>(undefined)

  const load = useCallback(async () => {
    if (loading || !hasMore) return
    setLoading(true)
    const res = await getItemsByCategory('combo', 10, cursor)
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
      <FlatList
        data={items}
        keyExtractor={(it) => it.$id}
        renderItem={({ item }) => (
          <View className="p-4 border-b border-gray-100 flex-row gap-x-3 items-center">
            {item.picture ? (
              <Image source={{ uri: item.picture }} className="w-16 h-16 rounded" />
            ) : null}
            <View className="flex-1">
              <Text className="paragrapgh-bold text-dark-100">{item.name}</Text>
              {item.description ? (
                <Text className="text-gray-500">{item.description}</Text>
              ) : null}
              <Text className="text-primary mt-1">${item.price}</Text>
            </View>
          </View>
        )}
        onEndReachedThreshold={0.5}
        onEndReached={load}
        ListFooterComponent={loading ? (
          <View className="py-4"><ActivityIndicator /></View>
        ) : null}
      />
    </SafeAreaView>
  )
}


