import React from "react";
import { View, ScrollView, StyleSheet, Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";
import { ThemedText } from "@/components/ThemedText";
import { Colors, Spacing, BorderRadius } from "@/constants/theme";
import {
  adminEvents,
  adminDiscussions,
  type AdminEvent,
  type AdminDiscussion,
} from "@/data/adminMockData";

function getModeBadgeStyle(mode: string) {
  if (mode === "Online") {
    return { backgroundColor: Colors.light.accent };
  }
  return { backgroundColor: Colors.light.brownDark };
}

function getStatusBadgeStyle(status: AdminEvent["status"]) {
  switch (status) {
    case "Active":
      return { backgroundColor: "#4A5A2B" };
    case "Draft":
      return { backgroundColor: "#AAB494" };
    case "Ended":
      return { backgroundColor: Colors.light.brownDark };
    default:
      return { backgroundColor: Colors.light.accent };
  }
}

function EventCard({ event }: { event: AdminEvent }) {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <ThemedText style={styles.cardTitle} numberOfLines={1}>{event.title}</ThemedText>
        <View style={[styles.badge, getStatusBadgeStyle(event.status)]}>
          <ThemedText style={styles.badgeText}>{event.status}</ThemedText>
        </View>
      </View>
      <ThemedText style={styles.cardDate}>{event.date}</ThemedText>
      <View style={styles.cardRow}>
        <View style={[styles.badge, getModeBadgeStyle(event.mode)]}>
          <ThemedText style={styles.badgeText}>{event.mode}</ThemedText>
        </View>
        <ThemedText style={styles.cardPrice}>{event.price}</ThemedText>
      </View>
    </View>
  );
}

function DiscussionCard({ discussion }: { discussion: AdminDiscussion }) {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <ThemedText style={styles.cardTitle} numberOfLines={1}>{discussion.title}</ThemedText>
        {discussion.flagged ? (
          <View style={styles.flaggedBadge}>
            <ThemedText style={styles.flaggedBadgeText}>Flagged</ThemedText>
          </View>
        ) : null}
      </View>
      <ThemedText style={styles.cardMeta}>By {discussion.author}</ThemedText>
      <View style={styles.cardRow}>
        <ThemedText style={styles.cardMeta}>
          {discussion.repliesCount} {discussion.repliesCount === 1 ? "reply" : "replies"}
        </ThemedText>
        <ThemedText style={styles.cardDate}>{discussion.date}</ThemedText>
      </View>
      <Pressable
        style={styles.reviewButton}
        testID={`button-review-discussion-${discussion.id}`}
      >
        <Feather name="eye" size={14} color={Colors.light.textSecondary} />
        <ThemedText style={styles.reviewButtonText}>Review</ThemedText>
      </Pressable>
    </View>
  );
}

export default function AdminCommunityScreen() {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      <ThemedText style={styles.sectionTitle}>Community Management</ThemedText>

      <View style={styles.subHeaderRow}>
        <ThemedText style={styles.subSectionTitle}>Events</ThemedText>
        <Pressable style={styles.addButton} testID="button-create-event">
          <Feather name="plus" size={16} color="#FFFFFF" />
          <ThemedText style={styles.addButtonText}>Create Event</ThemedText>
        </Pressable>
      </View>

      {adminEvents.map((event) => (
        <EventCard key={event.id} event={event} />
      ))}

      <ThemedText style={styles.subSectionTitle}>Discussion Moderation</ThemedText>

      {adminDiscussions.map((discussion) => (
        <DiscussionCard key={discussion.id} discussion={discussion} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.backgroundRoot,
  },
  contentContainer: {
    padding: Spacing.lg,
    paddingBottom: Spacing["3xl"],
  },
  sectionTitle: {
    fontSize: 22,
    fontFamily: "Nunito_700Bold",
    color: Colors.light.text,
    marginBottom: Spacing.lg,
  },
  subHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.md,
  },
  subSectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    fontFamily: "Nunito_700Bold",
    color: Colors.light.accent,
    marginTop: Spacing.xl,
    marginBottom: Spacing.md,
  },
  addButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.light.accent,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.sm,
    gap: Spacing.xs,
  },
  addButtonText: {
    fontSize: 13,
    fontFamily: "Nunito_700Bold",
    color: "#FFFFFF",
  },
  card: {
    backgroundColor: Colors.light.cardBackground,
    borderRadius: BorderRadius.sm,
    padding: Spacing.lg,
    marginBottom: Spacing.sm,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.xs,
  },
  cardTitle: {
    fontSize: 15,
    fontFamily: "Nunito_700Bold",
    color: Colors.light.text,
    flex: 1,
    marginRight: Spacing.sm,
  },
  cardDate: {
    fontSize: 12,
    fontFamily: "Nunito_400Regular",
    color: Colors.light.textSecondary,
    marginBottom: Spacing.xs,
  },
  cardMeta: {
    fontSize: 13,
    fontFamily: "Nunito_400Regular",
    color: Colors.light.textSecondary,
  },
  cardRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    marginTop: Spacing.xs,
  },
  cardPrice: {
    fontSize: 13,
    fontFamily: "Nunito_700Bold",
    color: Colors.light.text,
  },
  badge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.xs,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: "700",
    fontFamily: "Nunito_700Bold",
    color: "#FFFFFF",
  },
  flaggedBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.xs,
    backgroundColor: "#D4850F",
  },
  flaggedBadgeText: {
    fontSize: 11,
    fontWeight: "700",
    fontFamily: "Nunito_700Bold",
    color: "#FFFFFF",
  },
  reviewButton: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: Colors.light.textSecondary,
    borderRadius: BorderRadius.xs,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    alignSelf: "flex-start",
    gap: Spacing.xs,
    marginTop: Spacing.sm,
  },
  reviewButtonText: {
    fontSize: 12,
    fontFamily: "Nunito_400Regular",
    color: Colors.light.textSecondary,
  },
});
