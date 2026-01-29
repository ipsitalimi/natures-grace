import React from "react";
import { View, StyleSheet, ScrollView, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";
import Svg, { Path, Circle } from "react-native-svg";

import { ThemedText } from "@/components/ThemedText";
import { Colors, Spacing, BorderRadius } from "@/constants/theme";

type RootStackParamList = {
  EventDetail: { eventId: string };
  Placeholder: { title: string };
};

type EventDetailRouteProp = RouteProp<RootStackParamList, "EventDetail">;
type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

interface EventData {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  whatToExpect: string[];
  ctaText: string;
}

const eventsData: Record<string, EventData> = {
  "har-ghar-dhyan": {
    id: "har-ghar-dhyan",
    title: "Har Ghar Dhyan",
    description: "A complimentary guided meditation session by Dr. Neelam Parwani. This weekly event brings the community together for collective healing and inner peace.",
    date: "Every Sunday",
    time: "7:00 AM - 8:00 AM",
    whatToExpect: [
      "Guided meditation for 30-40 minutes",
      "Energy healing and chakra balancing",
      "Group sharing and reflection",
      "Simple breathing exercises for daily practice",
    ],
    ctaText: "Join Event",
  },
  "listening-ear": {
    id: "listening-ear",
    title: "Listening Ear (Suno - Sunao)",
    description: "A supportive sharing circle where you can speak freely and be heard without judgment. A safe space for emotional expression and community connection.",
    date: "Every Wednesday",
    time: "6:00 PM - 7:30 PM",
    whatToExpect: [
      "Confidential, judgment-free environment",
      "Opportunity to share or simply listen",
      "Facilitated by trained wellness guides",
      "Small group setting for comfort",
    ],
    ctaText: "Register Interest",
  },
};

function CalendarIcon({ size = 20, color = Colors.light.accent }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M19 4H5C3.89543 4 3 4.89543 3 6V20C3 21.1046 3.89543 22 5 22H19C20.1046 22 21 21.1046 21 20V6C21 4.89543 20.1046 4 19 4Z"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <Path d="M16 2V6M8 2V6M3 10H21" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    </Svg>
  );
}

function ClockIcon({ size = 20, color = Colors.light.accent }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.8" />
      <Path d="M12 7V12L15 14" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    </Svg>
  );
}

function CheckIcon({ size = 16, color = Colors.light.accent }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M5 12L10 17L20 7"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export default function EventDetailScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<EventDetailRouteProp>();
  const { eventId } = route.params;

  const event = eventsData[eventId];

  if (!event) {
    return (
      <View style={[styles.container, { paddingTop: insets.top + 12 }]}>
        <View style={styles.header}>
          <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
            <Feather name="arrow-left" size={22} color={Colors.light.accent} />
          </Pressable>
          <ThemedText style={styles.headerTitle}>Event</ThemedText>
          <View style={styles.placeholder} />
        </View>
        <View style={styles.emptyState}>
          <ThemedText style={styles.emptyText}>Event details not available.</ThemedText>
        </View>
      </View>
    );
  }

  const handleJoin = () => {
    const confirmationTitle = event.ctaText === "Join Event" 
      ? "You're Registered" 
      : "Interest Registered";
    navigation.navigate("Placeholder", { title: confirmationTitle });
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top + 12 }]}>
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
          <Feather name="arrow-left" size={22} color={Colors.light.accent} />
        </Pressable>
        <ThemedText style={styles.headerTitle}>Event Details</ThemedText>
        <View style={styles.placeholder} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 100 }]}
        showsVerticalScrollIndicator={false}
      >
        <ThemedText style={styles.eventTitle}>{event.title}</ThemedText>
        <ThemedText style={styles.eventDescription}>{event.description}</ThemedText>

        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <CalendarIcon size={20} />
            <View style={styles.infoContent}>
              <ThemedText style={styles.infoLabel}>Date</ThemedText>
              <ThemedText style={styles.infoValue}>{event.date}</ThemedText>
            </View>
          </View>
          <View style={styles.infoDivider} />
          <View style={styles.infoRow}>
            <ClockIcon size={20} />
            <View style={styles.infoContent}>
              <ThemedText style={styles.infoLabel}>Time</ThemedText>
              <ThemedText style={styles.infoValue}>{event.time}</ThemedText>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>What to Expect</ThemedText>
          {event.whatToExpect.map((item, index) => (
            <View key={index} style={styles.expectItem}>
              <View style={styles.checkContainer}>
                <CheckIcon size={14} />
              </View>
              <ThemedText style={styles.expectText}>{item}</ThemedText>
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={[styles.bottomBar, { paddingBottom: insets.bottom + 16 }]}>
        <Pressable style={styles.ctaButton} onPress={handleJoin}>
          <ThemedText style={styles.ctaButtonText}>{event.ctaText}</ThemedText>
        </Pressable>
        <ThemedText style={styles.bottomNote}>
          Free to attend. No commitment required.
        </ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.backgroundRoot,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  backButton: {
    padding: 6,
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: "600",
    color: Colors.light.text,
  },
  placeholder: {
    width: 34,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
  },
  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    fontSize: 15,
    color: Colors.light.textSecondary,
  },
  eventTitle: {
    fontSize: 26,
    fontWeight: "600",
    color: Colors.light.accent,
    fontFamily: "ui-serif",
    marginBottom: Spacing.md,
  },
  eventDescription: {
    fontSize: 15,
    color: Colors.light.text,
    lineHeight: 24,
    marginBottom: Spacing.xl,
  },
  infoCard: {
    backgroundColor: Colors.light.cardBackground,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.xl,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  infoContent: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 12,
    color: Colors.light.textSecondary,
    marginBottom: 2,
  },
  infoValue: {
    fontSize: 15,
    fontWeight: "500",
    color: Colors.light.text,
  },
  infoDivider: {
    height: 1,
    backgroundColor: Colors.light.divider,
    marginVertical: Spacing.md,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.light.text,
    marginBottom: Spacing.md,
  },
  expectItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  checkContainer: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: `${Colors.light.accent}15`,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  expectText: {
    flex: 1,
    fontSize: 14,
    color: Colors.light.text,
    lineHeight: 22,
    paddingTop: 2,
  },
  bottomBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.light.backgroundRoot,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.light.divider,
  },
  ctaButton: {
    backgroundColor: Colors.light.accent,
    borderRadius: BorderRadius.md,
    paddingVertical: 16,
    alignItems: "center",
    marginBottom: 8,
  },
  ctaButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  bottomNote: {
    fontSize: 12,
    color: Colors.light.textSecondary,
    textAlign: "center",
  },
});
