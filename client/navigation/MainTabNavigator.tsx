import React from "react";
import { StyleSheet, Platform, View } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Svg, { Path, Circle, Rect, Line } from "react-native-svg";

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

function JournalIcon({ color, size }: { color: string; size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect x="4" y="3" width="16" height="18" rx="2" stroke={color} strokeWidth="1.8" fill="none" />
      <Line x1="8" y1="7" x2="16" y2="7" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <Line x1="8" y1="11" x2="16" y2="11" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <Line x1="8" y1="15" x2="12" y2="15" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </Svg>
  );
}

function TabIcon({ children, focused }: { children: React.ReactNode; focused: boolean }) {
  return (
    <View style={{ alignItems: "center" }}>
      {children}
      {focused ? (
        <View style={{ 
          width: 20, 
          height: 3, 
          backgroundColor: Colors.light.accent, 
          borderRadius: 2, 
          marginTop: 4 
        }} />
      ) : null}
    </View>
  );
}

export default function MainTabNavigator() {
  return (
    <Tab.Navigator
      initialRouteName="HomeTab"
      screenOptions={{
        tabBarActiveTintColor: Colors.light.accent,
        tabBarInactiveTintColor: Colors.light.accent,
        tabBarShowLabel: true,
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
          color: Colors.light.accent,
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
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused}>
              <HomeIcon color={Colors.light.accent} size={24} />
            </TabIcon>
          ),
        }}
      />
      <Tab.Screen
        name="WellnessTab"
        component={WellnessScreen}
        options={{
          title: "Wellness",
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused}>
              <WellnessIcon color={Colors.light.accent} size={24} />
            </TabIcon>
          ),
        }}
      />
      <Tab.Screen
        name="CommunityTab"
        component={CommunityScreen}
        options={{
          title: "Community",
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused}>
              <CommunityIcon color={Colors.light.accent} size={24} />
            </TabIcon>
          ),
        }}
      />
      <Tab.Screen
        name="MoodTab"
        component={MoodScreen}
        options={{
          title: "Journal",
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused}>
              <JournalIcon color={Colors.light.accent} size={24} />
            </TabIcon>
          ),
        }}
      />
      <Tab.Screen
        name="ProfileTab"
        component={ProfileScreen}
        options={{
          tabBarButton: () => null,
          tabBarStyle: { display: "none" },
          tabBarItemStyle: { display: "none", width: 0, height: 0 },
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({});
