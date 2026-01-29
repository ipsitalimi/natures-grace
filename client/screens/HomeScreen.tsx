import React from "react";
import { View, StyleSheet, Pressable, Image, Dimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { Feather } from "@expo/vector-icons";
import Svg, { Path, Circle, Rect, G, Line } from "react-native-svg";

import { ThemedText } from "@/components/ThemedText";
import { Colors, Spacing, BorderRadius, Shadows } from "@/constants/theme";

const { width: screenWidth } = Dimensions.get("window");

function LotusIcon({ size = 24, color = Colors.light.accent }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 2C12 2 8 6 8 10C8 14 12 16 12 16C12 16 16 14 16 10C16 6 12 2 12 2Z"
        fill={color}
        opacity={0.8}
      />
      <Path
        d="M6 8C6 8 2 10 2 14C2 18 6 20 6 20C6 20 8 18 8 14C8 10 6 8 6 8Z"
        fill={color}
        opacity={0.6}
      />
      <Path
        d="M18 8C18 8 22 10 22 14C22 18 18 20 18 20C18 20 16 18 16 14C16 10 18 8 18 8Z"
        fill={color}
        opacity={0.6}
      />
    </Svg>
  );
}

function SessionIcon({ size = 28, color = Colors.light.accent }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 28 28" fill="none">
      <Path
        d="M14 4C14 4 9 8 9 13C9 18 14 21 14 21C14 21 19 18 19 13C19 8 14 4 14 4Z"
        fill={color}
        opacity={0.8}
      />
      <Path
        d="M7 9C7 9 3 11 3 15C3 19 7 22 7 22C7 22 9 19 9 15C9 11 7 9 7 9Z"
        fill={color}
        opacity={0.5}
      />
      <Path
        d="M21 9C21 9 25 11 25 15C25 19 21 22 21 22C21 22 19 19 19 15C19 11 21 9 21 9Z"
        fill={color}
        opacity={0.5}
      />
    </Svg>
  );
}

function JournalIcon({ size = 28, color = Colors.light.accent }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 28 28" fill="none">
      <Rect x="5" y="4" width="14" height="20" rx="2" stroke={color} strokeWidth="1.5" fill="none" />
      <Line x1="8" y1="9" x2="16" y2="9" stroke={color} strokeWidth="1.5" />
      <Line x1="8" y1="13" x2="16" y2="13" stroke={color} strokeWidth="1.5" />
      <Line x1="8" y1="17" x2="13" y2="17" stroke={color} strokeWidth="1.5" />
      <Path
        d="M18 8L23 3L25 5L20 10L18 10.5L18 8Z"
        fill={color}
        opacity={0.7}
      />
    </Svg>
  );
}

function CompassIcon({ size = 28, color = Colors.light.accent }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 28 28" fill="none">
      <Circle cx="14" cy="14" r="11" stroke={color} strokeWidth="1.5" fill="none" />
      <Path
        d="M14 6L15 8L14 7L13 8L14 6Z"
        fill={color}
      />
      <Path
        d="M10 10L18 18L14 14L10 10Z"
        fill={color}
        opacity={0.8}
      />
      <Path
        d="M18 10L10 18L14 14L18 10Z"
        fill={color}
        opacity={0.4}
      />
      <Circle cx="14" cy="14" r="2" fill={color} opacity={0.6} />
      <Path
        d="M14 3L15.5 6H12.5L14 3Z"
        fill={color}
        opacity={0.5}
      />
    </Svg>
  );
}

interface ActionCardProps {
  icon: React.ReactNode;
  label: string;
  onPress?: () => void;
}

function ActionCard({ icon, label, onPress }: ActionCardProps) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.actionCard,
        pressed && styles.actionCardPressed,
      ]}
      onPress={onPress}
    >
      <View style={styles.actionIconContainer}>{icon}</View>
      <ThemedText style={styles.actionLabel}>{label}</ThemedText>
    </Pressable>
  );
}

interface InfoCardProps {
  title: string;
  children: React.ReactNode;
  style?: object;
}

function InfoCard({ title, children, style }: InfoCardProps) {
  return (
    <View style={[styles.infoCard, style]}>
      <ThemedText style={styles.infoCardTitle}>{title}</ThemedText>
      {children}
    </View>
  );
}

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const tabBarHeight = useBottomTabBarHeight();
  const userName = "Sarah";

  return (
    <View style={[styles.container, { paddingTop: insets.top + Spacing.md }]}>
      <View style={[styles.content, { paddingBottom: tabBarHeight + Spacing.md }]}>
        <View style={styles.topBar}>
          <View style={styles.logoContainer}>
            <LotusIcon size={28} color={Colors.light.accent} />
            <ThemedText style={styles.logoText}>Nature's Grace</ThemedText>
          </View>
          <Pressable style={styles.bellButton}>
            <Feather name="bell" size={22} color={Colors.light.accent} />
          </Pressable>
        </View>

        <View style={styles.greetingSection}>
          <ThemedText style={styles.greetingText}>
            Welcome back, <ThemedText style={styles.userName}>{userName}</ThemedText>
          </ThemedText>
          <ThemedText style={styles.subGreeting}>How are you feeling today?</ThemedText>
        </View>

        <View style={styles.actionsRow}>
          <ActionCard
            icon={<SessionIcon size={32} color={Colors.light.accent} />}
            label="Start a Session"
          />
          <ActionCard
            icon={<JournalIcon size={32} color={Colors.light.accent} />}
            label="Reflect & Journal"
          />
          <ActionCard
            icon={<CompassIcon size={32} color={Colors.light.accent} />}
            label="Explore Wellness"
          />
        </View>

        <View style={styles.affirmationSection}>
          <ThemedText style={styles.affirmationText}>
            Take a deep breath. You are here now.
          </ThemedText>
          <View style={styles.divider} />
        </View>

        <View style={styles.infoCardsRow}>
          <InfoCard title="Your Next Session" style={styles.infoCardLeft}>
            <ThemedText style={styles.sessionName}>Reiki with Anna</ThemedText>
            <ThemedText style={styles.sessionTime}>Today at 3:00 PM</ThemedText>
            <Pressable style={styles.viewDetailsButton}>
              <ThemedText style={styles.viewDetailsText}>View Details</ThemedText>
              <Feather name="chevron-right" size={14} color={Colors.light.text} />
            </Pressable>
          </InfoCard>

          <InfoCard title="Daily Inspiration" style={styles.infoCardRight}>
            <ThemedText style={styles.quoteText}>
              "Be gentle with yourself today."
            </ThemedText>
            <Pressable style={styles.openWellnessButton}>
              <ThemedText style={styles.openWellnessText}>Open Wellness</ThemedText>
              <Feather name="chevron-right" size={14} color="#FFFFFF" />
            </Pressable>
          </InfoCard>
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
  content: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
  },
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.xl,
  },
  logoContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  logoText: {
    fontSize: 20,
    fontWeight: "500",
    color: Colors.light.text,
    fontFamily: "ui-serif",
  },
  bellButton: {
    padding: Spacing.xs,
  },
  greetingSection: {
    alignItems: "center",
    marginBottom: Spacing.xl,
  },
  greetingText: {
    fontSize: 22,
    color: Colors.light.text,
    fontFamily: "ui-serif",
    marginBottom: Spacing.xs,
  },
  userName: {
    fontWeight: "600",
    fontStyle: "italic",
  },
  subGreeting: {
    fontSize: 16,
    color: Colors.light.textSecondary,
  },
  actionsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: Spacing.sm,
    marginBottom: Spacing.xl,
  },
  actionCard: {
    flex: 1,
    backgroundColor: Colors.light.cardBackground,
    borderRadius: BorderRadius.md,
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.sm,
    alignItems: "center",
    ...Shadows.soft,
  },
  actionCardPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },
  actionIconContainer: {
    marginBottom: Spacing.sm,
  },
  actionLabel: {
    fontSize: 12,
    color: Colors.light.text,
    textAlign: "center",
    fontWeight: "500",
  },
  affirmationSection: {
    alignItems: "center",
    marginBottom: Spacing.xl,
  },
  affirmationText: {
    fontSize: 15,
    color: Colors.light.text,
    fontFamily: "ui-serif",
    fontStyle: "italic",
    marginBottom: Spacing.md,
    textAlign: "center",
  },
  divider: {
    width: 60,
    height: 1,
    backgroundColor: Colors.light.divider,
  },
  infoCardsRow: {
    flexDirection: "row",
    gap: Spacing.md,
    flex: 1,
  },
  infoCard: {
    flex: 1,
    backgroundColor: Colors.light.cardBackground,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    ...Shadows.soft,
  },
  infoCardLeft: {},
  infoCardRight: {},
  infoCardTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.light.text,
    marginBottom: Spacing.sm,
  },
  sessionName: {
    fontSize: 15,
    fontWeight: "500",
    color: Colors.light.text,
    marginBottom: Spacing.xs,
  },
  sessionTime: {
    fontSize: 13,
    color: Colors.light.textSecondary,
    marginBottom: Spacing.md,
  },
  viewDetailsButton: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: "auto",
  },
  viewDetailsText: {
    fontSize: 13,
    color: Colors.light.text,
    fontWeight: "500",
  },
  quoteText: {
    fontSize: 14,
    color: Colors.light.textSecondary,
    fontStyle: "italic",
    marginBottom: Spacing.md,
    lineHeight: 20,
  },
  openWellnessButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.light.accent,
    borderRadius: BorderRadius.sm,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    marginTop: "auto",
    gap: Spacing.xs,
  },
  openWellnessText: {
    fontSize: 13,
    color: "#FFFFFF",
    fontWeight: "500",
  },
});
