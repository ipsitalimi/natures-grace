import React from "react";
import { View, StyleSheet, Pressable, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";

import { ThemedText } from "@/components/ThemedText";
import { Colors, Spacing } from "@/constants/theme";

type RootStackParamList = {
  JournalEntryView: { entryId: string };
};

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const mockEntries = [
  {
    id: "1",
    date: "January 28, 2026",
    preview: "Today was a peaceful day. I spent time in the garden and felt truly connected to nature...",
  },
  {
    id: "2",
    date: "January 25, 2026",
    preview: "Reflecting on the week, I'm grateful for the small moments of joy that brightened each day...",
  },
  {
    id: "3",
    date: "January 22, 2026",
    preview: "Started my morning meditation practice again. It's amazing how 10 minutes can shift my entire perspective...",
  },
  {
    id: "4",
    date: "January 18, 2026",
    preview: "Had a wonderful conversation with an old friend. Sometimes reconnecting with people reminds us of who we are...",
  },
  {
    id: "5",
    date: "January 15, 2026",
    preview: "The rain today felt cleansing. I sat by the window and let my thoughts flow freely without judgment...",
  },
];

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
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();

  return (
    <View style={[styles.container, { paddingTop: insets.top + 12 }]}>
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
          <Feather name="arrow-left" size={24} color={Colors.light.accent} />
        </Pressable>
        <ThemedText style={styles.headerTitle}>Recent Entries</ThemedText>
        <View style={styles.placeholder} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 20 }]}
        showsVerticalScrollIndicator={false}
      >
        <ThemedText style={styles.subtitle}>Your past reflections</ThemedText>

        {mockEntries.map((entry) => (
          <EntryCard
            key={entry.id}
            date={entry.date}
            preview={entry.preview}
            onPress={() => navigation.navigate("JournalEntryView", { entryId: entry.id })}
          />
        ))}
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
    marginBottom: Spacing.md,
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
  subtitle: {
    fontSize: 14,
    color: Colors.light.textSecondary,
    marginBottom: Spacing.lg,
  },
  entryCard: {
    backgroundColor: Colors.light.cardBackground,
    borderRadius: 14,
    padding: 16,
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
});
