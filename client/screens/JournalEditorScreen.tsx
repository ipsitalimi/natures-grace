import React, { useState } from "react";
import { View, StyleSheet, Pressable, TextInput } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { Feather } from "@expo/vector-icons";
import Svg, { Path } from "react-native-svg";

import { ThemedText } from "@/components/ThemedText";
import { Colors, Spacing } from "@/constants/theme";

function PenIcon({ size, color }: { size: number; color: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M16 3L21 8L8 21H3V16L16 3Z"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path d="M14 5L19 10" stroke={color} strokeWidth="1.5" />
    </Svg>
  );
}

export default function JournalEditorScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const [entryText, setEntryText] = useState("");
  const [saved, setSaved] = useState(false);

  const todayDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => {
      navigation.goBack();
    }, 1000);
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top + 12 }]}>
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
          <Feather name="arrow-left" size={24} color={Colors.light.accent} />
        </Pressable>
        <ThemedText style={styles.headerTitle}>New Entry</ThemedText>
        <View style={styles.placeholder} />
      </View>

      <View style={styles.content}>
        <View style={styles.dateRow}>
          <PenIcon size={18} color={Colors.light.accent} />
          <ThemedText style={styles.dateText}>{todayDate}</ThemedText>
        </View>

        <TextInput
          style={styles.textInput}
          placeholder="Write your thoughts here..."
          placeholderTextColor={Colors.light.textSecondary}
          multiline
          textAlignVertical="top"
          value={entryText}
          onChangeText={setEntryText}
          autoFocus
        />

        {saved ? (
          <View style={styles.successMessage}>
            <Feather name="check-circle" size={20} color={Colors.light.accent} />
            <ThemedText style={styles.successText}>Entry saved</ThemedText>
          </View>
        ) : (
          <Pressable
            style={[styles.saveButton, !entryText.trim() && styles.saveButtonDisabled]}
            onPress={handleSave}
            disabled={!entryText.trim()}
          >
            <ThemedText style={styles.saveButtonText}>Save Entry</ThemedText>
          </Pressable>
        )}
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
    fontSize: 18,
    fontWeight: "600",
    color: Colors.light.text,
  },
  placeholder: {
    width: 36,
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
  },
  dateRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: Spacing.md,
    paddingBottom: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.divider,
  },
  dateText: {
    fontSize: 15,
    color: Colors.light.text,
    fontWeight: "500",
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    lineHeight: 24,
    color: Colors.light.text,
    paddingTop: 0,
  },
  saveButton: {
    backgroundColor: Colors.light.accent,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
    marginBottom: Spacing.xl,
  },
  saveButtonDisabled: {
    opacity: 0.5,
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  successMessage: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 14,
    marginBottom: Spacing.xl,
  },
  successText: {
    fontSize: 16,
    fontWeight: "500",
    color: Colors.light.accent,
  },
});
