import React, { useState } from "react";
import { View, StyleSheet, Pressable, TextInput } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { Feather } from "@expo/vector-icons";
import Svg, { Path } from "react-native-svg";

import { ThemedText } from "@/components/ThemedText";
import { Colors, Spacing } from "@/constants/theme";

function HeartIcon({ size, color }: { size: number; color: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 21C12 21 3 13.5 3 8.5C3 5.42 5.42 3 8.5 3C10.24 3 11.91 3.81 12 5.08C12.09 3.81 13.76 3 15.5 3C18.58 3 21 5.42 21 8.5C21 13.5 12 21 12 21Z"
        fill={color}
        opacity={0.2}
      />
      <Path
        d="M12 21C12 21 3 13.5 3 8.5C3 5.42 5.42 3 8.5 3C10.24 3 11.91 3.81 12 5.08C12.09 3.81 13.76 3 15.5 3C18.58 3 21 5.42 21 8.5C21 13.5 12 21 12 21Z"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export default function AddGratitudeScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const [gratitudeText, setGratitudeText] = useState("");
  const [saved, setSaved] = useState(false);

  const handleSubmit = () => {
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
        <ThemedText style={styles.headerTitle}>Add Gratitude</ThemedText>
        <View style={styles.placeholder} />
      </View>

      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <HeartIcon size={40} color={Colors.light.accent} />
        </View>

        <ThemedText style={styles.prompt}>
          What are you grateful for today?
        </ThemedText>

        <TextInput
          style={styles.textInput}
          placeholder="I'm thankful for..."
          placeholderTextColor={Colors.light.textSecondary}
          multiline
          textAlignVertical="top"
          value={gratitudeText}
          onChangeText={setGratitudeText}
          autoFocus
        />

        {saved ? (
          <View style={styles.successMessage}>
            <Feather name="check-circle" size={20} color={Colors.light.accent} />
            <ThemedText style={styles.successText}>Gratitude added</ThemedText>
          </View>
        ) : (
          <Pressable
            style={[styles.submitButton, !gratitudeText.trim() && styles.submitButtonDisabled]}
            onPress={handleSubmit}
            disabled={!gratitudeText.trim()}
          >
            <ThemedText style={styles.submitButtonText}>Save Gratitude</ThemedText>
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
  iconContainer: {
    alignItems: "center",
    marginBottom: Spacing.md,
  },
  prompt: {
    fontSize: 18,
    fontWeight: "500",
    color: Colors.light.text,
    textAlign: "center",
    marginBottom: Spacing.lg,
  },
  textInput: {
    flex: 1,
    backgroundColor: Colors.light.cardBackground,
    borderRadius: 14,
    padding: 16,
    fontSize: 16,
    lineHeight: 24,
    color: Colors.light.text,
    maxHeight: 200,
  },
  submitButton: {
    backgroundColor: Colors.light.accent,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: Spacing.lg,
    marginBottom: Spacing.xl,
  },
  submitButtonDisabled: {
    opacity: 0.5,
  },
  submitButtonText: {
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
    marginTop: Spacing.lg,
    marginBottom: Spacing.xl,
  },
  successText: {
    fontSize: 16,
    fontWeight: "500",
    color: Colors.light.accent,
  },
});
