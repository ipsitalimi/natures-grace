import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import MainTabNavigator from "@/navigation/MainTabNavigator";
import ModalScreen from "@/screens/ModalScreen";
import PlaceholderScreen from "@/screens/PlaceholderScreen";
import CategoryDetailScreen from "@/screens/CategoryDetailScreen";
import PractitionerProfileScreen from "@/screens/PractitionerProfileScreen";
import BookSessionScreen from "@/screens/BookSessionScreen";
import { useScreenOptions } from "@/hooks/useScreenOptions";

export type RootStackParamList = {
  Main: undefined;
  Modal: undefined;
  Placeholder: { title: string };
  CategoryDetail: { categoryId: string };
  PractitionerProfile: { practitionerId: string };
  BookSession: { practitionerId: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootStackNavigator() {
  const screenOptions = useScreenOptions();

  return (
    <Stack.Navigator screenOptions={screenOptions}>
      <Stack.Screen
        name="Main"
        component={MainTabNavigator}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Modal"
        component={ModalScreen}
        options={{
          presentation: "modal",
          headerTitle: "Modal",
        }}
      />
      <Stack.Screen
        name="Placeholder"
        component={PlaceholderScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="CategoryDetail"
        component={CategoryDetailScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="PractitionerProfile"
        component={PractitionerProfileScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="BookSession"
        component={BookSessionScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}
