import AppHeader from "@/components/AppHeader";
import { images, offers } from "@/constant";
import { Href, router } from "expo-router";
import { Fragment } from "react";
import {
  FlatList,
  Image,
  Pressable,
  Text,
  View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


export default function Index() {
    
  return (
    <SafeAreaView className="flex-1 bg-white">
      <FlatList
        data={offers}
        renderItem={({ item, index }) => {
          const isEven: boolean = index % 2 == 0;
          return (
            <View>
              <Pressable
                className={`offer-card ${isEven ? "flex-row-reverse" : "flex-row"}`}
                style={{ backgroundColor: item.color }}
                android_ripple={{ color: "#ffffff22" }}
                onPress={() => {
                  const mapping: Record<number, string> = {
                    1: 'burgers',
                    2: 'combo',
                    3: 'pizza',
                    4: 'fries',
                  };
                  const category = mapping[item.id];
                  if (category) {
                    router.push((`/category/${category}` as Href));
                  }
                }}
              >
                {(pressed) => {
                  return (
                    <Fragment>
                      <View className="h-full w-1/2">
                        <Image
                          source={item.image}
                          className="size-full"
                          resizeMode="contain"
                        />
                      </View>
                      <View
                        className={`offer-card__info ${isEven ? "pl-10" : "pr-10"}`}
                      >
                        <Text className="h1-bold text-white leading-tight">
                          {item.title}
                        </Text>
                        <Image
                          source={images.arrowRight}
                          className="size-10"
                          resizeMode="contain"
                          tintColor="#ffffff"
                        />
                      </View>
                    </Fragment>
                  );
                }}
              </Pressable>
            </View>
          );
        }}
        contentContainerClassName="pb-10 px-5"
        ListHeaderComponent={() => {
          return (
           <AppHeader/>
          )
        }}
      />
    </SafeAreaView>
  );
}
