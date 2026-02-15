import React from "react";
import { View, ScrollView, StyleSheet } from "react-native";
import { Feather } from "@expo/vector-icons";
import { ThemedText } from "@/components/ThemedText";
import { Colors, Spacing, BorderRadius } from "@/constants/theme";
import {
  adminStats,
  adminSessions,
  adminActivities,
  type AdminSession,
  type AdminActivity,
} from "@/data/adminMockData";

const statCards = [
  { label: "Total Users", value: adminStats.totalUsers, icon: "users" as const },
  { label: "Practitioners", value: adminStats.practitioners, icon: "heart" as const },
  { label: "Bookings", value: adminStats.bookings, icon: "calendar" as const },
  { label: "Products", value: adminStats.products, icon: "shopping-bag" as const },
  { label: "Community Posts", value: adminStats.communityPosts, icon: "message-circle" as const },
];

const activityIcons: Record<AdminActivity["type"], keyof typeof Feather.glyphMap> = {
  booking: "calendar",
  user: "user-plus",
  review: "star",
  event: "map-pin",
  store: "package",
};

function getStatusBadgeStyle(status: AdminSession["status"]) {
  switch (status) {
    case "Upcoming":
      return { backgroundColor: Colors.light.accent };
    case "Completed":
      return { backgroundColor: "#4A5A2B" };
    case "Cancelled":
      return { backgroundColor: Colors.light.brownDark };
    default:
      return { backgroundColor: Colors.light.accent };
  }
}

export default function AdminDashboardScreen() {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      <ThemedText
        style={styles.sectionTitle}
      >
        Dashboard
      </ThemedText>

      <View style={styles.statsRow}>
        {statCards.map((card) => (
          <View key={card.label} style={styles.statCard}>
            <View style={styles.statIconCircle}>
              <Feather name={card.icon} size={18} color={Colors.light.accent} />
            </View>
            <ThemedText style={styles.statValue}>{card.value}</ThemedText>
            <ThemedText style={styles.statLabel}>{card.label}</ThemedText>
          </View>
        ))}
      </View>

      <ThemedText style={styles.subSectionTitle}>Upcoming Sessions</ThemedText>
      {adminSessions.slice(0, 5).map((session) => (
        <View key={session.id} style={styles.sessionCard}>
          <View style={styles.sessionHeader}>
            <ThemedText style={styles.sessionUser}>{session.userName}</ThemedText>
            <View style={[styles.statusBadge, getStatusBadgeStyle(session.status)]}>
              <ThemedText style={styles.statusBadgeText}>{session.status}</ThemedText>
            </View>
          </View>
          <ThemedText style={styles.sessionPractitioner}>
            {session.practitionerName}
          </ThemedText>
          <ThemedText style={styles.sessionService}>{session.service}</ThemedText>
          <ThemedText style={styles.sessionDateTime}>
            {session.date} at {session.time}
          </ThemedText>
        </View>
      ))}

      <ThemedText style={styles.subSectionTitle}>Recent Activity</ThemedText>
      {adminActivities.map((activity) => (
        <View key={activity.id} style={styles.activityRow}>
          <View style={styles.activityIconCircle}>
            <Feather
              name={activityIcons[activity.type]}
              size={14}
              color={Colors.light.accent}
            />
          </View>
          <ThemedText style={styles.activityDescription} numberOfLines={2}>
            {activity.description}
          </ThemedText>
          <ThemedText style={styles.activityTime}>{activity.timeAgo}</ThemedText>
        </View>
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
    fontWeight: "700",
    fontFamily: "Nunito_700Bold",
    color: Colors.light.accent,
    marginBottom: Spacing.lg,
  },
  subSectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    fontFamily: "Nunito_700Bold",
    color: Colors.light.accent,
    marginTop: Spacing.xl,
    marginBottom: Spacing.md,
  },
  statsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.md,
  },
  statCard: {
    backgroundColor: Colors.light.cardBackground,
    borderRadius: BorderRadius.sm,
    padding: Spacing.lg,
    width: "47%",
    flexGrow: 1,
  },
  statIconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(27, 46, 20, 0.1)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.sm,
  },
  statValue: {
    fontSize: 28,
    fontWeight: "700",
    fontFamily: "Nunito_700Bold",
    color: Colors.light.text,
  },
  statLabel: {
    fontSize: 13,
    fontFamily: "Nunito_400Regular",
    color: Colors.light.textSecondary,
    marginTop: Spacing.xs,
  },
  sessionCard: {
    backgroundColor: Colors.light.cardBackground,
    borderRadius: BorderRadius.sm,
    padding: Spacing.lg,
    marginBottom: Spacing.sm,
  },
  sessionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.xs,
  },
  sessionUser: {
    fontSize: 15,
    fontWeight: "700",
    fontFamily: "Nunito_700Bold",
    color: Colors.light.text,
  },
  sessionPractitioner: {
    fontSize: 13,
    fontFamily: "Nunito_400Regular",
    color: Colors.light.textSecondary,
    marginBottom: 2,
  },
  sessionService: {
    fontSize: 13,
    fontFamily: "Nunito_400Regular",
    color: Colors.light.textSecondary,
    marginBottom: 2,
  },
  sessionDateTime: {
    fontSize: 12,
    fontFamily: "Nunito_400Regular",
    color: Colors.light.textMuted,
    marginTop: Spacing.xs,
  },
  statusBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.xs,
  },
  statusBadgeText: {
    fontSize: 11,
    fontWeight: "700",
    fontFamily: "Nunito_700Bold",
    color: "#FFFFFF",
  },
  activityRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.light.cardBackground,
    borderRadius: BorderRadius.sm,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
  },
  activityIconCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "rgba(27, 46, 20, 0.1)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.md,
  },
  activityDescription: {
    flex: 1,
    fontSize: 13,
    fontFamily: "Nunito_400Regular",
    color: Colors.light.text,
  },
  activityTime: {
    fontSize: 11,
    fontFamily: "Nunito_400Regular",
    color: Colors.light.textSecondary,
    marginLeft: Spacing.sm,
  },
});
