import { Stack } from 'expo-router'

export default function CategoryLayout() {
  return (
    <Stack>
      <Stack.Screen name="burgers" options={{ title: 'Burgers' }} />
      <Stack.Screen name="combo" options={{ title: 'Combo' }} />
      <Stack.Screen name="pizza" options={{ title: 'Pizza' }} />
      <Stack.Screen name="fries" options={{ title: 'Fries' }} />
    </Stack>
  )
}


