import React, { useState } from "react";
import { View, StyleSheet, ScrollView, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { ThemedText } from "@/components/ThemedText";
import { Colors, Spacing, BorderRadius } from "@/constants/theme";
import AppHeader from "@/components/AppHeader";
import ProfileDrawer from "@/components/ProfileDrawer";

export interface ResourceItem {
  id: string;
  title: string;
  description: string;
  section: string;
  actionLabel: string;
  duration?: string;
  body: string;
}

export const mockResources: ResourceItem[] = [
  {
    id: "a1",
    title: "Understanding Energy Balance",
    description: "How subtle energy influences your daily wellbeing and emotional state.",
    section: "Articles",
    actionLabel: "Open",
    body: "Energy balance is at the heart of holistic wellness. Our bodies and minds are constantly exchanging energy with our surroundings. When this exchange is harmonious, we feel grounded, calm, and centered.\n\nUnderstanding how energy flows through your body can help you identify areas of tension or blockage. Simple practices like mindful breathing, gentle movement, and spending time in nature can restore balance.\n\nStart by noticing how different environments, people, and activities affect your energy levels throughout the day. This awareness is the first step toward lasting wellbeing.",
  },
  {
    id: "a2",
    title: "Journaling as Reflection",
    description: "Discover how writing helps process emotions and cultivate clarity.",
    section: "Articles",
    actionLabel: "Open",
    body: "Journaling is one of the most accessible tools for self-reflection. By putting thoughts on paper, we create space between ourselves and our experiences, allowing us to see patterns and find meaning.\n\nYou don't need to write perfectly or at length. Even a few sentences each day can help you process emotions, track your moods, and celebrate small victories.\n\nTry starting with a simple prompt: 'What am I grateful for today?' or 'What did I learn about myself this week?' Let the words flow without judgment.",
  },
  {
    id: "a3",
    title: "Breathing for Calm",
    description: "Simple techniques to activate your body's natural relaxation response.",
    section: "Articles",
    actionLabel: "Open",
    body: "Conscious breathing is a bridge between your body and mind. When you slow your breath, you signal to your nervous system that it is safe to relax.\n\nTry this simple technique: breathe in gently for 4 counts, hold for 4 counts, and exhale slowly for 6 counts. Repeat this cycle five times and notice how your body begins to soften.\n\nYou can practice this anywhere — at your desk, before sleep, or during a moment of stress. Over time, it becomes a natural tool you carry with you always.",
  },
  {
    id: "b1",
    title: "5-minute grounding",
    description: "A short audio practice to help you feel present and connected to the earth.",
    section: "Audio Sessions",
    actionLabel: "Play",
    duration: "5 min",
    body: "This grounding practice is designed to bring you back to the present moment. Find a comfortable seated position and close your eyes.\n\nBegin by feeling the weight of your body against the chair or floor. Notice the points of contact. Imagine roots growing from the base of your spine, reaching deep into the earth.\n\nWith each breath, feel yourself becoming more stable, more connected, more present. Let any racing thoughts simply pass like clouds in the sky.\n\nAudio playback is coming soon. For now, try reading through this practice slowly and following along.",
  },
  {
    id: "b2",
    title: "Evening reset",
    description: "Wind down your day with this gentle guided audio session.",
    section: "Audio Sessions",
    actionLabel: "Play",
    duration: "10 min",
    body: "The evening reset is a gentle transition from the busyness of your day to restful stillness. This practice helps release the accumulated tension in your body and mind.\n\nStart by scanning your body from head to toe. Notice any areas holding tightness. With each exhale, imagine that tension dissolving.\n\nReflect briefly on one thing that went well today, no matter how small. Let that feeling of gratitude settle into your body as you prepare for rest.\n\nAudio playback is coming soon. For now, try reading through this practice slowly and following along.",
  },
  {
    id: "b3",
    title: "Body awareness",
    description: "Tune into your body's signals with this mindful listening exercise.",
    section: "Audio Sessions",
    actionLabel: "Play",
    duration: "8 min",
    body: "Body awareness is the practice of listening to the messages your body sends you. Too often, we push past discomfort or ignore subtle signals of fatigue, hunger, or stress.\n\nIn this practice, you will gently scan each part of your body, from your feet to the crown of your head, simply noticing what is there without trying to change anything.\n\nThis kind of mindful attention builds a deeper relationship with your physical self and helps you respond to your needs with kindness.\n\nAudio playback is coming soon. For now, try reading through this practice slowly and following along.",
  },
  {
    id: "c1",
    title: "Morning intention",
    description: "Set a clear, gentle intention to guide your day with purpose.",
    section: "Practices",
    actionLabel: "Start",
    body: "Setting a morning intention is a simple yet powerful way to shape your day. Before reaching for your phone or starting your routine, take a moment to be still.\n\nAsk yourself: 'What quality do I want to bring into today?' It might be patience, openness, courage, or kindness. Let this intention sit in your heart.\n\nThroughout the day, gently return to this intention. It is not a goal to achieve, but a compass to guide your choices and responses.",
  },
  {
    id: "c2",
    title: "Gratitude pause",
    description: "A moment to notice and appreciate the good in your life.",
    section: "Practices",
    actionLabel: "Start",
    body: "The gratitude pause is a brief practice you can do anytime. Simply stop what you are doing, take a slow breath, and name three things you are grateful for in this moment.\n\nThey can be small: the warmth of sunlight, a kind word from someone, the taste of your morning tea. The practice is not about finding extraordinary things, but about noticing the ordinary with fresh eyes.\n\nOver time, this practice rewires your mind to notice abundance rather than scarcity, fostering a deep sense of contentment.",
  },
  {
    id: "c3",
    title: "Gentle breathing",
    description: "A calming breath practice to ease tension and restore peace.",
    section: "Practices",
    actionLabel: "Start",
    body: "This gentle breathing practice is designed to be done in just a few minutes. Find a comfortable position, close your eyes if you wish, and bring your attention to your breath.\n\nBreathe in slowly through your nose for a count of four. Let the breath fill your lungs gently, like water filling a cup. Then exhale through your mouth for a count of six, releasing any tension.\n\nRepeat for five to ten cycles. With each breath, imagine you are breathing in calm and breathing out anything that no longer serves you.",
  },
];

type RootStackParamList = {
  ResourceDetail: { resourceId: string };
};

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

function ResourceCard({ resource, onPress }: { resource: ResourceItem; onPress: () => void }) {
  return (
    <Pressable style={styles.card} onPress={onPress} testID={`resource-card-${resource.id}`}>
      <View style={styles.cardContent}>
        <View style={styles.cardText}>
          <ThemedText style={styles.cardTitle}>{resource.title}</ThemedText>
          {resource.duration ? (
            <ThemedText style={styles.cardDuration}>{resource.duration}</ThemedText>
          ) : null}
          <ThemedText style={styles.cardDescription} numberOfLines={2}>{resource.description}</ThemedText>
        </View>
        <Pressable style={styles.actionButton} onPress={onPress}>
          <ThemedText style={styles.actionButtonText}>{resource.actionLabel}</ThemedText>
        </Pressable>
      </View>
    </Pressable>
  );
}

export default function ResourcesScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();
  const [drawerVisible, setDrawerVisible] = useState(false);

  const articles = mockResources.filter((r) => r.section === "Articles");
  const audioSessions = mockResources.filter((r) => r.section === "Audio Sessions");
  const practices = mockResources.filter((r) => r.section === "Practices");

  const openResource = (resourceId: string) => {
    navigation.navigate("ResourceDetail", { resourceId });
  };

  return (
    <View style={styles.container}>
      <ProfileDrawer visible={drawerVisible} onClose={() => setDrawerVisible(false)} />
      <AppHeader
        showBack
        title="Resources"
        onProfilePress={() => setDrawerVisible(true)}
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 24 }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>Articles</ThemedText>
          {articles.map((resource) => (
            <ResourceCard
              key={resource.id}
              resource={resource}
              onPress={() => openResource(resource.id)}
            />
          ))}
        </View>

        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>Audio Sessions</ThemedText>
          {audioSessions.map((resource) => (
            <ResourceCard
              key={resource.id}
              resource={resource}
              onPress={() => openResource(resource.id)}
            />
          ))}
        </View>

        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>Practices</ThemedText>
          {practices.map((resource) => (
            <ResourceCard
              key={resource.id}
              resource={resource}
              onPress={() => openResource(resource.id)}
            />
          ))}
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: Colors.light.text,
    marginBottom: Spacing.md,
  },
  card: {
    backgroundColor: Colors.light.cardBackground,
    borderRadius: BorderRadius.sm,
    padding: Spacing.lg,
    marginBottom: 10,
  },
  cardContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  cardText: {
    flex: 1,
    marginRight: Spacing.md,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: Colors.light.text,
    marginBottom: 2,
  },
  cardDuration: {
    fontSize: 12,
    color: Colors.light.accent,
    fontWeight: "500",
    marginBottom: 2,
  },
  cardDescription: {
    fontSize: 13,
    color: Colors.light.textSecondary,
    lineHeight: 18,
  },
  actionButton: {
    backgroundColor: Colors.light.accent,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  actionButtonText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#FFFFFF",
  },
});
