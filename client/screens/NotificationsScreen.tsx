import React, { useState } from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";

import { ThemedText } from "@/components/ThemedText";
import { Colors, Spacing, BorderRadius } from "@/constants/theme";
import AppHeader from "@/components/AppHeader";
import ProfileDrawer from "@/components/ProfileDrawer";

interface Notification {
  id: string;
  message: string;
  time: string;
  unread: boolean;
}

const mockNotifications: Notification[] = [
  {
    id: "1",
    message: "Your session with Ms Neelam is tomorrow at 3:00 PM",
    time: "2 hours ago",
    unread: true,
  },
  {
    id: "2",
    message: "New Har Ghar Dhyan event is available",
    time: "Yesterday",
    unread: true,
  },
  {
    id: "3",
    message: "You wrote 3 journal entries this week",
    time: "3 days ago",
    unread: false,
  },
  {
    id: "4",
    message: "Welcome to Nature's Grace",
    time: "Last week",
    unread: false,
  },
];

function NotificationCard({ notification }: { notification: Notification }) {
  return (
    <View style={[styles.card, notification.unread && styles.cardUnread]}>
      <View style={styles.cardContent}>
        {notification.unread ? (
          <View style={styles.unreadDot} />
        ) : null}
        <View style={styles.cardText}>
          <ThemedText style={styles.message}>{notification.message}</ThemedText>
          <ThemedText style={styles.time}>{notification.time}</ThemedText>
        </View>
      </View>
    </View>
  );
}

export default function NotificationsScreen() {
  const insets = useSafeAreaInsets();
  const [drawerVisible, setDrawerVisible] = useState(false);
  const notifications = mockNotifications;

  return (
    <View style={styles.container}>
      <ProfileDrawer visible={drawerVisible} onClose={() => setDrawerVisible(false)} />
      <AppHeader
        showBack
        title="Notifications"
        onProfilePress={() => setDrawerVisible(true)}
      />

      {notifications.length > 0 ? (
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 24 }]}
          showsVerticalScrollIndicator={false}
        >
          {notifications.map((notification) => (
            <NotificationCard key={notification.id} notification={notification} />
          ))}
        </ScrollView>
      ) : (
        <View style={styles.emptyState}>
          <Feather name="bell-off" size={40} color={Colors.light.textSecondary} />
          <ThemedText style={styles.emptyText}>No notifications yet.</ThemedText>
        </View>
      )}
    </View>
  );
}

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
  cardUnread: {
    backgroundColor: `${Colors.light.accent}08`,
  },
  cardContent: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.light.accent,
    marginTop: 5,
    marginRight: 10,
  },
  cardText: {
    flex: 1,
  },
  message: {
    fontSize: 15,
    color: Colors.light.text,
    lineHeight: 22,
    marginBottom: 4,
  },
  time: {
    fontSize: 13,
    color: Colors.light.textSecondary,
  },
  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
  },
  emptyText: {
    fontSize: 16,
    color: Colors.light.textSecondary,
  },
});
