import React from "react";
import { View, StyleSheet, Pressable, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
import { Feather } from "@expo/vector-icons";

import { ThemedText } from "@/components/ThemedText";
import { Colors, Spacing } from "@/constants/theme";

type RouteParams = {
  JournalEntryView: { entryId: string };
};

const mockEntriesContent: Record<string, { date: string; fullText: string }> = {
  "1": {
    date: "January 28, 2026",
    fullText:
      "Today was a peaceful day. I spent time in the garden and felt truly connected to nature. The winter sun was gentle, and I could hear birds singing in the distance.\n\nI realized that these simple moments are what life is really about. Not the busy schedules or the endless to-do lists, but the quiet appreciation of what's right in front of us.\n\nI want to carry this feeling with me throughout the week. To remember that peace isn't something we find – it's something we create in how we choose to see the world.",
  },
  "2": {
    date: "January 25, 2026",
    fullText:
      "Reflecting on the week, I'm grateful for the small moments of joy that brightened each day. A warm cup of tea in the morning. A kind word from a colleague. The way the light fell through my window at sunset.\n\nIt's easy to overlook these things when we're rushing through life. But today I choose to pause and acknowledge them.\n\nEach small joy is a thread in the fabric of a meaningful life.",
  },
  "3": {
    date: "January 22, 2026",
    fullText:
      "Started my morning meditation practice again. It's amazing how 10 minutes can shift my entire perspective for the day.\n\nI've been resisting this for weeks, telling myself I don't have time. But the truth is, I don't have time NOT to do it. The clarity and calm it brings is invaluable.\n\nNote to self: consistency over perfection. Even 5 minutes is better than nothing.",
  },
  "4": {
    date: "January 18, 2026",
    fullText:
      "Had a wonderful conversation with an old friend. Sometimes reconnecting with people reminds us of who we are – or who we were, and how far we've come.\n\nWe talked about our dreams from years ago, some achieved, some transformed, some gently released. There's wisdom in knowing when to let go.\n\nI'm grateful for friendships that transcend time and distance.",
  },
  "5": {
    date: "January 15, 2026",
    fullText:
      "The rain today felt cleansing. I sat by the window and let my thoughts flow freely without judgment.\n\nThere's something about watching rain that invites reflection. Each drop seems to carry away a little of the mental clutter we accumulate.\n\nI emerged from that quiet hour feeling lighter, more present. Sometimes doing nothing is exactly what we need.",
  },
};

export default function JournalEntryViewScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const route = useRoute<RouteProp<RouteParams, "JournalEntryView">>();
  const { entryId } = route.params;

  const entry = mockEntriesContent[entryId] || mockEntriesContent["1"];

  return (
    <View style={[styles.container, { paddingTop: insets.top + 12 }]}>
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
          <Feather name="arrow-left" size={24} color={Colors.light.accent} />
        </Pressable>
        <ThemedText style={styles.headerTitle}>Entry</ThemedText>
        <View style={styles.placeholder} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 20 }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.dateContainer}>
          <Feather name="calendar" size={16} color={Colors.light.accent} />
          <ThemedText style={styles.dateText}>{entry.date}</ThemedText>
        </View>

        <View style={styles.contentCard}>
          <ThemedText style={styles.entryText}>{entry.fullText}</ThemedText>
        </View>
      </ScrollView>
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
    fontSize: 18,
    fontWeight: "600",
    color: Colors.light.text,
  },
  placeholder: {
    width: 36,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
  },
  dateContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: Spacing.lg,
  },
  dateText: {
    fontSize: 15,
    fontWeight: "500",
    color: Colors.light.accent,
  },
  contentCard: {
    backgroundColor: Colors.light.cardBackground,
    borderRadius: 16,
    padding: 20,
  },
  entryText: {
    fontSize: 16,
    lineHeight: 26,
    color: Colors.light.text,
  },
});
