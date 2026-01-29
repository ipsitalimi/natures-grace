import React, { useState, useRef } from "react";
import { View, StyleSheet, Pressable, Dimensions, ScrollView, NativeSyntheticEvent, NativeScrollEvent } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { Feather } from "@expo/vector-icons";
import Svg, { Path, Circle, Rect, Line } from "react-native-svg";

import { ThemedText } from "@/components/ThemedText";
import { Colors, Spacing, BorderRadius } from "@/constants/theme";

const { height: screenHeight } = Dimensions.get("window");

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

function ResourcesIcon({ size = 28, color = Colors.light.accent }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 28 28" fill="none">
      <Rect x="4" y="3" width="9" height="12" rx="1.5" stroke={color} strokeWidth="1.5" fill="none" />
      <Rect x="15" y="3" width="9" height="12" rx="1.5" stroke={color} strokeWidth="1.5" fill="none" />
      <Rect x="4" y="17" width="20" height="8" rx="1.5" stroke={color} strokeWidth="1.5" fill="none" />
      <Line x1="7" y1="21" x2="21" y2="21" stroke={color} strokeWidth="1.5" opacity={0.5} />
    </Svg>
  );
}

function HistoryIcon({ size = 28, color = Colors.light.accent }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 28 28" fill="none">
      <Circle cx="14" cy="14" r="11" stroke={color} strokeWidth="1.5" fill="none" />
      <Path
        d="M14 7V14L18 18"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M6 14C6 9.58172 9.58172 6 14 6"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity={0.5}
      />
    </Svg>
  );
}

function WriteFreelyIcon({ size = 28, color = Colors.light.accent }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 28 28" fill="none">
      <Path
        d="M5 22L8 21L22 7L21 6L7 20L5 22Z"
        fill={color}
        opacity={0.3}
      />
      <Path
        d="M19.5 4.5L23.5 8.5L8 24H4V20L19.5 4.5Z"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <Line x1="16" y1="7" x2="21" y2="12" stroke={color} strokeWidth="1.5" />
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

const CARD_WIDTH = 150;
const SESSION_CARD_HEIGHT = 180;
const CAROUSEL_SECTION_HEIGHT = SESSION_CARD_HEIGHT / 2;
const CAROUSEL_GAP = 6;
const DOTS_HEIGHT = 12;
const CAROUSEL_CARD_HEIGHT = CAROUSEL_SECTION_HEIGHT - DOTS_HEIGHT;

function PaginationDots({ count, activeIndex }: { count: number; activeIndex: number }) {
  return (
    <View style={styles.dotsContainer}>
      {Array.from({ length: count }).map((_, index) => (
        <View
          key={index}
          style={[
            styles.dot,
            index === activeIndex && styles.dotActive,
          ]}
        />
      ))}
    </View>
  );
}

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const tabBarHeight = useBottomTabBarHeight();
  const userName = "Limi";
  const [affirmationIndex, setAffirmationIndex] = useState(0);
  const [breathingIndex, setBreathingIndex] = useState(0);

  const handleAffirmationScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const index = Math.round(event.nativeEvent.contentOffset.x / CARD_WIDTH);
    setAffirmationIndex(index);
  };

  const handleBreathingScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const index = Math.round(event.nativeEvent.contentOffset.x / CARD_WIDTH);
    setBreathingIndex(index);
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top + 12 }]}>
      <View style={[styles.content, { paddingBottom: 6 }]}>
        <View style={styles.topBar}>
          <Pressable style={styles.bellButton}>
            <Feather name="bell" size={22} color={Colors.light.accent} />
          </Pressable>
        </View>

        <View style={styles.titleSection}>
          <ThemedText style={styles.appTitle}>Nature's Grace</ThemedText>
        </View>

        <View style={styles.greetingSection}>
          <ThemedText style={styles.greetingText}>
            Welcome back, <ThemedText style={styles.userName}>{userName}</ThemedText>
          </ThemedText>
          <ThemedText style={styles.subGreeting}>How are you feeling today?</ThemedText>
        </View>

        <View style={styles.actionsGrid}>
          <View style={styles.actionsRow}>
            <ActionCard
              icon={<SessionIcon size={28} color={Colors.light.accent} />}
              label="Book a Session"
            />
            <ActionCard
              icon={<JournalIcon size={28} color={Colors.light.accent} />}
              label="Reflect & Journal"
            />
            <ActionCard
              icon={<CompassIcon size={28} color={Colors.light.accent} />}
              label="Explore Wellness"
            />
          </View>
          <View style={styles.actionsRow}>
            <ActionCard
              icon={<ResourcesIcon size={28} color={Colors.light.accent} />}
              label="Resources"
            />
            <ActionCard
              icon={<HistoryIcon size={28} color={Colors.light.accent} />}
              label="Session History"
            />
            <ActionCard
              icon={<WriteFreelyIcon size={28} color={Colors.light.accent} />}
              label="Write Freely"
            />
          </View>
        </View>

        <View style={styles.affirmationSection}>
          <ThemedText style={styles.affirmationText}>
            Take a deep breath. You are here now.
          </ThemedText>
          <View style={styles.divider} />
        </View>

        <View style={styles.infoCardsRow}>
          <View style={styles.sessionCard}>
            <ThemedText style={styles.infoCardTitle}>Your Next Session</ThemedText>
            <ThemedText style={styles.sessionName}>Reiki with Ms Neelam</ThemedText>
            <ThemedText style={styles.sessionTime}>Today at 3:00 PM</ThemedText>
            <View style={styles.placeholderImage}>
              <Feather name="image" size={32} color={Colors.light.divider} />
            </View>
            <Pressable style={styles.openWellnessButton}>
              <ThemedText style={styles.openWellnessText}>View Details</ThemedText>
              <Feather name="chevron-right" size={12} color="#FFFFFF" />
            </Pressable>
          </View>

          <View style={styles.rightCardsColumn}>
            <View style={styles.carouselSection}>
              <ScrollView
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                style={styles.carouselWrapper}
                contentContainerStyle={styles.carouselWrapperContent}
                onScroll={handleAffirmationScroll}
                scrollEventThrottle={16}
                snapToInterval={CARD_WIDTH}
                decelerationRate="fast"
              >
                <View style={styles.fullCarouselCard}>
                  <ThemedText style={styles.carouselTitle}>Daily Affirmations</ThemedText>
                  <ThemedText style={styles.quoteText}>
                    "I am worthy of love and happiness."
                  </ThemedText>
                </View>
                <View style={styles.fullCarouselCard}>
                  <ThemedText style={styles.carouselTitle}>Daily Affirmations</ThemedText>
                  <ThemedText style={styles.quoteText}>
                    "I trust the journey of my life."
                  </ThemedText>
                </View>
                <View style={styles.fullCarouselCard}>
                  <ThemedText style={styles.carouselTitle}>Daily Affirmations</ThemedText>
                  <ThemedText style={styles.quoteText}>
                    "I am at peace with who I am."
                  </ThemedText>
                </View>
              </ScrollView>
              <PaginationDots count={3} activeIndex={affirmationIndex} />
            </View>

            <View style={styles.carouselSection}>
              <ScrollView
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                style={styles.carouselWrapper}
                contentContainerStyle={styles.carouselWrapperContent}
                onScroll={handleBreathingScroll}
                scrollEventThrottle={16}
                snapToInterval={CARD_WIDTH}
                decelerationRate="fast"
              >
                <View style={styles.fullCarouselCard}>
                  <ThemedText style={styles.carouselTitle}>Breathing Exercises</ThemedText>
                  <ThemedText style={styles.exerciseName}>Box Breathing</ThemedText>
                  <Pressable style={styles.getStartedButton}>
                    <ThemedText style={styles.getStartedText}>Get Started</ThemedText>
                  </Pressable>
                </View>
                <View style={styles.fullCarouselCard}>
                  <ThemedText style={styles.carouselTitle}>Breathing Exercises</ThemedText>
                  <ThemedText style={styles.exerciseName}>4-7-8 Relaxation</ThemedText>
                  <Pressable style={styles.getStartedButton}>
                    <ThemedText style={styles.getStartedText}>Get Started</ThemedText>
                  </Pressable>
                </View>
                <View style={styles.fullCarouselCard}>
                  <ThemedText style={styles.carouselTitle}>Breathing Exercises</ThemedText>
                  <ThemedText style={styles.exerciseName}>Deep Belly Breath</ThemedText>
                  <Pressable style={styles.getStartedButton}>
                    <ThemedText style={styles.getStartedText}>Get Started</ThemedText>
                  </Pressable>
                </View>
              </ScrollView>
              <PaginationDots count={3} activeIndex={breathingIndex} />
            </View>
          </View>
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
    justifyContent: "flex-end",
    alignItems: "center",
    marginBottom: Spacing.xs,
  },
  bellButton: {
    padding: 6,
  },
  titleSection: {
    alignItems: "center",
    marginBottom: Spacing["2xl"],
  },
  appTitle: {
    fontSize: 34,
    fontWeight: "600",
    color: Colors.light.accent,
    fontFamily: "ui-serif",
    letterSpacing: 0.5,
  },
  greetingSection: {
    alignItems: "center",
    marginBottom: Spacing.lg,
  },
  greetingText: {
    fontSize: 20,
    color: Colors.light.text,
    fontFamily: "ui-serif",
    marginBottom: 2,
  },
  userName: {
    fontWeight: "600",
    fontStyle: "italic",
    color: Colors.light.accent,
    fontSize: 20,
  },
  subGreeting: {
    fontSize: 15,
    color: Colors.light.textSecondary,
  },
  actionsGrid: {
    gap: 10,
    marginBottom: Spacing.lg,
  },
  actionsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 8,
  },
  actionCard: {
    flex: 1,
    backgroundColor: Colors.light.cardBackground,
    borderRadius: 14,
    paddingVertical: 18,
    paddingHorizontal: 10,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 2,
    elevation: 1,
  },
  actionCardPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },
  actionIconContainer: {
    marginBottom: 8,
  },
  actionLabel: {
    fontSize: 11,
    color: Colors.light.text,
    textAlign: "center",
    fontWeight: "500",
  },
  affirmationSection: {
    alignItems: "center",
    marginBottom: Spacing.lg,
  },
  affirmationText: {
    fontSize: 14,
    color: Colors.light.text,
    fontFamily: "ui-serif",
    fontStyle: "italic",
    marginBottom: 6,
    textAlign: "center",
  },
  divider: {
    width: 50,
    height: 1,
    backgroundColor: Colors.light.divider,
  },
  infoCardsRow: {
    flexDirection: "row",
    gap: 12,
    height: SESSION_CARD_HEIGHT,
  },
  sessionCard: {
    flex: 1,
    height: SESSION_CARD_HEIGHT,
    backgroundColor: Colors.light.cardBackground,
    borderRadius: 16,
    padding: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 2,
    elevation: 1,
  },
  rightCardsColumn: {
    flex: 1,
    height: SESSION_CARD_HEIGHT,
    justifyContent: "space-between",
  },
  carouselSection: {
    height: CAROUSEL_SECTION_HEIGHT - (CAROUSEL_GAP / 2),
  },
  carouselWrapper: {
    height: CAROUSEL_CARD_HEIGHT,
  },
  carouselWrapperContent: {
    alignItems: "center",
  },
  fullCarouselCard: {
    width: CARD_WIDTH,
    height: CAROUSEL_CARD_HEIGHT,
    backgroundColor: Colors.light.cardBackground,
    borderRadius: 14,
    paddingVertical: 6,
    paddingHorizontal: 10,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 2,
    elevation: 1,
  },
  carouselTitle: {
    fontSize: 11,
    fontWeight: "600",
    color: Colors.light.text,
    marginBottom: 4,
    textAlign: "center",
  },
  dotsContainer: {
    height: DOTS_HEIGHT,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 4,
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.light.divider,
  },
  dotActive: {
    backgroundColor: Colors.light.accent,
  },
  exerciseName: {
    fontSize: 11,
    fontWeight: "500",
    color: Colors.light.text,
    textAlign: "center",
    marginBottom: 4,
  },
  getStartedButton: {
    backgroundColor: Colors.light.accent,
    borderRadius: 6,
    paddingVertical: 4,
    paddingHorizontal: 10,
  },
  getStartedText: {
    fontSize: 9,
    color: "#FFFFFF",
    fontWeight: "500",
  },
  placeholderImage: {
    flex: 1,
    backgroundColor: Colors.light.backgroundSecondary,
    borderRadius: 10,
    marginVertical: 10,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 60,
  },
  infoCardTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.light.text,
    marginBottom: 4,
  },
  sessionName: {
    fontSize: 14,
    fontWeight: "500",
    color: Colors.light.text,
    marginBottom: 2,
  },
  sessionTime: {
    fontSize: 12,
    color: Colors.light.textSecondary,
  },
  cardSpacer: {
    flex: 1,
  },
  quoteText: {
    fontSize: 11,
    color: Colors.light.textSecondary,
    fontStyle: "italic",
    lineHeight: 15,
    textAlign: "center",
  },
  openWellnessButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.light.accent,
    borderRadius: 10,
    paddingVertical: 7,
    paddingHorizontal: 10,
    gap: 4,
  },
  openWellnessText: {
    fontSize: 12,
    color: "#FFFFFF",
    fontWeight: "500",
  },
});
