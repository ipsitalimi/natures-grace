import React from "react";
import { StyleSheet, Platform } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Svg, { Path, Circle } from "react-native-svg";

import HomeScreen from "@/screens/HomeScreen";
import WellnessScreen from "@/screens/WellnessScreen";
import CommunityScreen from "@/screens/CommunityScreen";
import MoodScreen from "@/screens/MoodScreen";
import ProfileScreen from "@/screens/ProfileScreen";
import { Colors, Spacing } from "@/constants/theme";

export type MainTabParamList = {
  HomeTab: undefined;
  WellnessTab: undefined;
  CommunityTab: undefined;
  MoodTab: undefined;
  ProfileTab: undefined;
};

const Tab = createBottomTabNavigator<MainTabParamList>();

function HomeIcon({ color, size }: { color: string; size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M3 12L5 10M5 10L12 3L19 10M5 10V20C5 20.5523 5.44772 21 6 21H9M19 10L21 12M19 10V20C19 20.5523 18.5523 21 18 21H15M9 21C9.55228 21 10 20.5523 10 20V16C10 15.4477 10.4477 15 11 15H13C13.5523 15 14 15.4477 14 16V20C14 20.5523 14.4477 21 15 21M9 21H15"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </Svg>
  );
}

function WellnessIcon({ color, size }: { color: string; size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 4C12 4 8 8 8 12C8 16 12 18 12 18C12 18 16 16 16 12C16 8 12 4 12 4Z"
        fill={color}
        opacity={0.8}
      />
      <Path
        d="M6 8C6 8 3 10 3 13C3 16 6 18 6 18C6 18 8 16 8 13C8 10 6 8 6 8Z"
        fill={color}
        opacity={0.5}
      />
      <Path
        d="M18 8C18 8 21 10 21 13C21 16 18 18 18 18C18 18 16 16 16 13C16 10 18 8 18 8Z"
        fill={color}
        opacity={0.5}
      />
    </Svg>
  );
}

function CommunityIcon({ color, size }: { color: string; size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="8" r="3" fill={color} />
      <Circle cx="6" cy="10" r="2.5" fill={color} opacity={0.6} />
      <Circle cx="18" cy="10" r="2.5" fill={color} opacity={0.6} />
      <Path
        d="M12 14C8 14 5 16 5 19V20H19V19C19 16 16 14 12 14Z"
        fill={color}
        opacity={0.8}
      />
    </Svg>
  );
}

function MoodIcon({ color, size }: { color: string; size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="12" r="10" stroke={color} strokeWidth="1.8" fill="none" />
      <Circle cx="12" cy="12" r="5" fill={color} opacity={0.3} />
    </Svg>
  );
}

function ProfileIcon({ color, size }: { color: string; size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="8" r="4" fill={color} opacity={0.8} />
      <Path
        d="M4 20C4 16 8 14 12 14C16 14 20 16 20 20"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
      />
    </Svg>
  );
}

export default function MainTabNavigator() {
  return (
    <Tab.Navigator
      initialRouteName="HomeTab"
      screenOptions={{
        tabBarActiveTintColor: Colors.light.tabIconSelected,
        tabBarInactiveTintColor: Colors.light.tabIconDefault,
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: Colors.light.backgroundRoot,
          borderTopWidth: 0,
          elevation: 0,
          height: Platform.OS === "ios" ? 85 : 65,
          paddingTop: 6,
          paddingBottom: Platform.OS === "ios" ? 24 : 8,
        },
        tabBarItemStyle: {
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "500",
          marginTop: 2,
        },
        tabBarIconStyle: {
          marginBottom: 0,
        },
        headerShown: false,
      }}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeScreen}
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => (
            <HomeIcon color={color} size={24} />
          ),
        }}
      />
      <Tab.Screen
        name="WellnessTab"
        component={WellnessScreen}
        options={{
          title: "Wellness",
          tabBarIcon: ({ color }) => (
            <WellnessIcon color={color} size={24} />
          ),
        }}
      />
      <Tab.Screen
        name="CommunityTab"
        component={CommunityScreen}
        options={{
          title: "Community",
          tabBarIcon: ({ color }) => (
            <CommunityIcon color={color} size={24} />
          ),
        }}
      />
      <Tab.Screen
        name="MoodTab"
        component={MoodScreen}
        options={{
          title: "Mood",
          tabBarIcon: ({ color }) => (
            <MoodIcon color={color} size={24} />
          ),
        }}
      />
      <Tab.Screen
        name="ProfileTab"
        component={ProfileScreen}
        options={{
          tabBarButton: () => null,
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({});
