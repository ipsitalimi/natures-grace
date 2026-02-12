import React, { useState } from "react";
import { View, StyleSheet, Pressable, TextInput } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { useNavigation } from "@react-navigation/native";
import { Feather } from "@expo/vector-icons";

import { ThemedText } from "@/components/ThemedText";
import { Colors, Spacing } from "@/constants/theme";
import ProfileDrawer from "@/components/ProfileDrawer";

export default function JournalEditorScreen() {
  const insets = useSafeAreaInsets();
  const tabBarHeight = useBottomTabBarHeight();
  const navigation = useNavigation();
  const [entryText, setEntryText] = useState("");
  const [saved, setSaved] = useState(false);
  const [drawerVisible, setDrawerVisible] = useState(false);

  const todayDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => {
      navigation.goBack();
    }, 1000);
  };

  return (
    <View style={styles.container}>
      <ProfileDrawer visible={drawerVisible} onClose={() => setDrawerVisible(false)} />
      <View style={[styles.headerRow, { paddingTop: insets.top + 8 }]}>
        <Pressable style={styles.headerIconButton} onPress={() => navigation.goBack()}>
          <Feather name="arrow-left" size={22} color={Colors.light.accent} />
        </Pressable>
        <View style={styles.headerCenter} />
        <Pressable style={styles.headerIconButton} onPress={() => navigation.navigate("Notifications" as never)} testID="button-notifications">
          <Feather name="bell" size={22} color={Colors.light.accent} />
        </Pressable>
      </View>

      <View style={styles.titleSection}>
        <ThemedText style={styles.pageTitle}>New Entry</ThemedText>
      </View>

      <View style={styles.content}>
        <View style={styles.dateContainer}>
          <ThemedText style={styles.dateText}>{todayDate}</ThemedText>
        </View>
        
        <View style={styles.divider} />

        <View style={styles.writingContainer}>
          <TextInput
            style={styles.textInput}
            placeholder="Let whatever needs to come out, come out."
            placeholderTextColor={`${Colors.light.textSecondary}99`}
            multiline
            textAlignVertical="top"
            value={entryText}
            onChangeText={setEntryText}
          />
        </View>

        <View style={[styles.bottomArea, { paddingBottom: tabBarHeight + 16 }]}>
          {saved ? (
            <View style={styles.successMessage}>
              <Feather name="check" size={18} color={Colors.light.accent} />
              <ThemedText style={styles.successText}>Saved</ThemedText>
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
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.backgroundRoot,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: Spacing.lg,
    paddingBottom: 8,
    backgroundColor: Colors.light.backgroundRoot,
  },
  headerIconButton: {
    padding: 8,
  },
  headerCenter: {
    flex: 1,
  },
  titleSection: {
    alignItems: "center",
    marginBottom: Spacing.lg,
    paddingHorizontal: Spacing.lg,
  },
  pageTitle: {
    fontSize: 34,
    fontWeight: "600",
    color: Colors.light.accent,
    fontFamily: "ui-serif",
    letterSpacing: 0.5,
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
  },
  dateContainer: {
    alignItems: "center",
    marginBottom: Spacing.md,
  },
  dateText: {
    fontSize: 13,
    color: Colors.light.textSecondary,
    fontWeight: "400",
  },
  divider: {
    height: 1,
    backgroundColor: Colors.light.divider,
    marginBottom: Spacing.lg,
    opacity: 0.6,
  },
  writingContainer: {
    flex: 1,
    backgroundColor: Colors.light.cardBackground,
    borderRadius: 16,
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 20,
  },
  textInput: {
    flex: 1,
    fontSize: 17,
    lineHeight: 28,
    color: Colors.light.text,
    paddingTop: 0,
    letterSpacing: 0.2,
  },
  bottomArea: {
    paddingTop: Spacing.lg,
  },
  saveButton: {
    backgroundColor: Colors.light.button,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: "center",
    shadowColor: Colors.light.accent,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  saveButtonDisabled: {
    opacity: 0.4,
    shadowOpacity: 0,
    elevation: 0,
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFFFFF",
    letterSpacing: 0.3,
  },
  successMessage: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 16,
  },
  successText: {
    fontSize: 16,
    fontWeight: "500",
    color: Colors.light.accent,
  },
});
