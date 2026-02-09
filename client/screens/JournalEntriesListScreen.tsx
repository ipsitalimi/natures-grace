import React, { useState } from "react";
import { View, StyleSheet, Pressable, ScrollView } from "react-native";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";

import { ThemedText } from "@/components/ThemedText";
import { Colors, Spacing, BorderRadius } from "@/constants/theme";
import ProfileDrawer from "@/components/ProfileDrawer";
import AppHeader from "@/components/AppHeader";
import { mockJournalEntries } from "@/data/mockJournalEntries";

type RootStackParamList = {
  JournalEntryView: { entryId: string };
};

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

interface EntryCardProps {
  date: string;
  preview: string;
  onPress: () => void;
}

function EntryCard({ date, preview, onPress }: EntryCardProps) {
  return (
    <Pressable style={styles.entryCard} onPress={onPress}>
      <ThemedText style={styles.entryDate}>{date}</ThemedText>
      <ThemedText style={styles.entryPreview} numberOfLines={2}>
        {preview}
      </ThemedText>
      <Feather name="chevron-right" size={18} color={Colors.light.textSecondary} style={styles.chevron} />
    </Pressable>
  );
}

export default function JournalEntriesListScreen() {
  const tabBarHeight = useBottomTabBarHeight();
  const navigation = useNavigation<NavigationProp>();
  const [drawerVisible, setDrawerVisible] = useState(false);
  const entries = mockJournalEntries;

  return (
    <View style={styles.container}>
      <ProfileDrawer visible={drawerVisible} onClose={() => setDrawerVisible(false)} />
      <AppHeader
        showBack
        title="Recent Entries"
        onProfilePress={() => setDrawerVisible(true)}
      />

      {entries.length > 0 ? (
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={[styles.scrollContent, { paddingBottom: tabBarHeight + 20 }]}
          showsVerticalScrollIndicator={false}
        >
          <ThemedText style={styles.subtitle}>Your past reflections</ThemedText>

          {entries.map((entry) => (
            <EntryCard
              key={entry.id}
              date={entry.date}
              preview={entry.preview}
              onPress={() => navigation.navigate("JournalEntryView", { entryId: entry.id })}
            />
          ))}
        </ScrollView>
      ) : (
        <View style={styles.emptyState}>
          <Feather name="book-open" size={36} color={Colors.light.textSecondary} />
          <ThemedText style={styles.emptyText}>Nothing here yet.</ThemedText>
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
  },
  subtitle: {
    fontSize: 14,
    color: Colors.light.textSecondary,
    marginBottom: Spacing.lg,
  },
  entryCard: {
    backgroundColor: Colors.light.cardBackground,
    borderRadius: BorderRadius.sm,
    padding: Spacing.lg,
    marginBottom: 12,
    position: "relative",
  },
  entryDate: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.light.accent,
    marginBottom: 6,
  },
  entryPreview: {
    fontSize: 14,
    lineHeight: 20,
    color: Colors.light.text,
    paddingRight: 24,
  },
  chevron: {
    position: "absolute",
    right: 16,
    top: "50%",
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
