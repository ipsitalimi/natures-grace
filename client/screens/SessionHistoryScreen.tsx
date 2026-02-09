import React, { useState } from "react";
import { View, StyleSheet, ScrollView, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { ThemedText } from "@/components/ThemedText";
import { Colors, Spacing, BorderRadius } from "@/constants/theme";
import AppHeader from "@/components/AppHeader";
import ProfileDrawer from "@/components/ProfileDrawer";

export interface SessionData {
  id: string;
  practitionerName: string;
  serviceType: string;
  date: string;
  status: "Completed" | "Upcoming" | "Cancelled";
  duration: string;
  price: string;
  time: string;
}

const mockSessions: SessionData[] = [
  {
    id: "1",
    practitionerName: "Ms Neelam",
    serviceType: "Reiki",
    date: "Jan 20, 2025",
    status: "Completed",
    duration: "45 min",
    price: "1,500",
    time: "3:00 PM",
  },
  {
    id: "2",
    practitionerName: "Dr Maya",
    serviceType: "Counseling",
    date: "Jan 15, 2025",
    status: "Completed",
    duration: "60 min",
    price: "2,000",
    time: "11:00 AM",
  },
  {
    id: "3",
    practitionerName: "Arun",
    serviceType: "Financial Guidance",
    date: "Jan 10, 2025",
    status: "Completed",
    duration: "30 min",
    price: "1,200",
    time: "2:00 PM",
  },
  {
    id: "4",
    practitionerName: "Ms Neelam",
    serviceType: "Reiki",
    date: "Upcoming",
    status: "Upcoming",
    duration: "45 min",
    price: "1,500",
    time: "3:00 PM",
  },
  {
    id: "5",
    practitionerName: "Priya",
    serviceType: "Meditation",
    date: "Dec 28, 2024",
    status: "Cancelled",
    duration: "30 min",
    price: "800",
    time: "10:00 AM",
  },
];

type RootStackParamList = {
  SessionDetail: { sessionId: string };
};

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

function getStatusColor(status: SessionData["status"]): string {
  switch (status) {
    case "Completed":
      return Colors.light.accent;
    case "Upcoming":
      return "#E5A93B";
    case "Cancelled":
      return "#D4534A";
    default:
      return Colors.light.textSecondary;
  }
}

function SessionCard({ session, onPress }: { session: SessionData; onPress: () => void }) {
  return (
    <Pressable style={styles.card} onPress={onPress} testID={`session-card-${session.id}`}>
      <View style={styles.cardTop}>
        <View style={styles.cardInfo}>
          <ThemedText style={styles.practitionerName}>{session.practitionerName}</ThemedText>
          <ThemedText style={styles.serviceType}>{session.serviceType}</ThemedText>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: `${getStatusColor(session.status)}15` }]}>
          <ThemedText style={[styles.statusText, { color: getStatusColor(session.status) }]}>
            {session.status}
          </ThemedText>
        </View>
      </View>
      <View style={styles.cardBottom}>
        <ThemedText style={styles.cardDetail}>{session.date}</ThemedText>
        <ThemedText style={styles.cardDot}> </ThemedText>
        <ThemedText style={styles.cardDetail}>{session.duration}</ThemedText>
      </View>
    </Pressable>
  );
}

export default function SessionHistoryScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();
  const [drawerVisible, setDrawerVisible] = useState(false);

  return (
    <View style={styles.container}>
      <ProfileDrawer visible={drawerVisible} onClose={() => setDrawerVisible(false)} />
      <AppHeader
        showBack
        title="Session History"
        onProfilePress={() => setDrawerVisible(true)}
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 24 }]}
        showsVerticalScrollIndicator={false}
      >
        {mockSessions.map((session) => (
          <SessionCard
            key={session.id}
            session={session}
            onPress={() => navigation.navigate("SessionDetail", { sessionId: session.id })}
          />
        ))}
      </ScrollView>
    </View>
  );
}

export { mockSessions };

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.backgroundRoot,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    gap: 10,
  },
  card: {
    backgroundColor: Colors.light.cardBackground,
    borderRadius: BorderRadius.sm,
    padding: Spacing.lg,
  },
  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: Spacing.sm,
  },
  cardInfo: {
    flex: 1,
  },
  practitionerName: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.light.text,
    marginBottom: 2,
  },
  serviceType: {
    fontSize: 14,
    color: Colors.light.accent,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 12,
    fontWeight: "600",
  },
  cardBottom: {
    flexDirection: "row",
    alignItems: "center",
  },
  cardDetail: {
    fontSize: 13,
    color: Colors.light.textSecondary,
  },
  cardDot: {
    fontSize: 13,
    color: Colors.light.textSecondary,
    marginHorizontal: 4,
  },
});
