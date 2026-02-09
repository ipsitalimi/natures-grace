import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import NGStoreScreen from "@/screens/NGStoreScreen";
import StoreProductDetailScreen from "@/screens/StoreProductDetailScreen";

export type StoreStackParamList = {
  StoreMain: undefined;
  StoreProductDetail: { productId: string };
};

const Stack = createNativeStackNavigator<StoreStackParamList>();

export default function StoreStackNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="StoreMain" component={NGStoreScreen} />
      <Stack.Screen name="StoreProductDetail" component={StoreProductDetailScreen} />
    </Stack.Navigator>
  );
}
