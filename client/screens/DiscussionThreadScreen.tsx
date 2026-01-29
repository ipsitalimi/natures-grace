import React from "react";
import { View, StyleSheet, ScrollView, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";
import Svg, { Circle, Path } from "react-native-svg";

import { ThemedText } from "@/components/ThemedText";
import { Colors, Spacing, BorderRadius } from "@/constants/theme";

type RootStackParamList = {
  DiscussionThread: { discussionId: string };
  AddReply: { discussionId: string };
};

type DiscussionThreadRouteProp = RouteProp<RootStackParamList, "DiscussionThread">;
type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

interface Reply {
  id: string;
  author: string;
  text: string;
  timeAgo: string;
}

interface Discussion {
  id: string;
  title: string;
  question: string;
  date: string;
  replies: Reply[];
}

const discussionsData: Record<string, Discussion> = {
  "daily-wellness": {
    id: "daily-wellness",
    title: "Daily Wellness Discussion",
    question: "How do you nurture your inner peace in daily life?",
    date: "Today",
    replies: [
      {
        id: "r1",
        author: "Priya",
        text: "I start each morning with 10 minutes of silent meditation before checking my phone. It really sets a calm tone for the day.",
        timeAgo: "2 hours ago",
      },
      {
        id: "r2",
        author: "Arjun",
        text: "Walking in nature helps me the most. Even a short walk in the park during lunch break makes a difference.",
        timeAgo: "3 hours ago",
      },
      {
        id: "r3",
        author: "Meera",
        text: "Gratitude journaling before bed. Writing three things I'm grateful for helps me sleep peacefully.",
        timeAgo: "5 hours ago",
      },
      {
        id: "r4",
        author: "Vikram",
        text: "Deep breathing whenever I feel stressed. Just 5 slow breaths can completely shift my state.",
        timeAgo: "6 hours ago",
      },
      {
        id: "r5",
        author: "Ananya",
        text: "Limiting news and social media consumption. Being mindful about what I let into my mental space.",
        timeAgo: "8 hours ago",
      },
    ],
  },
};

function PersonIcon({ size = 32 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="8" r="4" fill={Colors.light.accent} opacity={0.6} />
      <Path
        d="M4 20C4 16 8 14 12 14C16 14 20 16 20 20"
        fill={Colors.light.accent}
        opacity={0.3}
      />
    </Svg>
  );
}

export default function DiscussionThreadScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<DiscussionThreadRouteProp>();
  const { discussionId } = route.params;

  const discussion = discussionsData[discussionId];

  if (!discussion) {
    return (
      <View style={[styles.container, { paddingTop: insets.top + 12 }]}>
        <View style={styles.header}>
          <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
            <Feather name="arrow-left" size={22} color={Colors.light.accent} />
          </Pressable>
          <ThemedText style={styles.headerTitle}>Discussion</ThemedText>
          <View style={styles.placeholder} />
        </View>
        <View style={styles.emptyState}>
          <ThemedText style={styles.emptyText}>Discussion not found.</ThemedText>
        </View>
      </View>
    );
  }

  const handleAddReply = () => {
    navigation.navigate("AddReply", { discussionId });
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top + 12 }]}>
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
          <Feather name="arrow-left" size={22} color={Colors.light.accent} />
        </Pressable>
        <ThemedText style={styles.headerTitle}>Discussion</ThemedText>
        <View style={styles.placeholder} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 100 }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.questionCard}>
          <ThemedText style={styles.questionTitle}>{discussion.title}</ThemedText>
          <ThemedText style={styles.questionDate}>{discussion.date}</ThemedText>
          <ThemedText style={styles.questionText}>{discussion.question}</ThemedText>
        </View>

        <View style={styles.repliesSection}>
          <ThemedText style={styles.repliesHeader}>
            {discussion.replies.length} {discussion.replies.length === 1 ? "Reply" : "Replies"}
          </ThemedText>

          {discussion.replies.map((reply) => (
            <View key={reply.id} style={styles.replyCard}>
              <View style={styles.replyHeader}>
                <View style={styles.avatarContainer}>
                  <PersonIcon size={32} />
                </View>
                <View style={styles.replyMeta}>
                  <ThemedText style={styles.replyAuthor}>{reply.author}</ThemedText>
                  <ThemedText style={styles.replyTime}>{reply.timeAgo}</ThemedText>
                </View>
              </View>
              <ThemedText style={styles.replyText}>{reply.text}</ThemedText>
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={[styles.bottomBar, { paddingBottom: insets.bottom + 16 }]}>
        <Pressable style={styles.addReplyButton} onPress={handleAddReply}>
          <Feather name="message-circle" size={18} color="#FFFFFF" />
          <ThemedText style={styles.addReplyText}>Add Reply</ThemedText>
        </Pressable>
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
    fontSize: 17,
    fontWeight: "600",
    color: Colors.light.text,
  },
  placeholder: {
    width: 34,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
  },
  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    fontSize: 15,
    color: Colors.light.textSecondary,
  },
  questionCard: {
    backgroundColor: Colors.light.cardBackground,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.xl,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  questionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: Colors.light.text,
    marginBottom: 4,
  },
  questionDate: {
    fontSize: 12,
    color: Colors.light.textSecondary,
    marginBottom: Spacing.md,
  },
  questionText: {
    fontSize: 16,
    color: Colors.light.accent,
    fontWeight: "500",
    lineHeight: 24,
    fontStyle: "italic",
  },
  repliesSection: {
    marginBottom: Spacing.lg,
  },
  repliesHeader: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.light.textSecondary,
    marginBottom: Spacing.md,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  replyCard: {
    backgroundColor: Colors.light.cardBackground,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginBottom: 10,
  },
  replyHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  avatarContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: `${Colors.light.accent}10`,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  replyMeta: {
    flex: 1,
  },
  replyAuthor: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.light.text,
  },
  replyTime: {
    fontSize: 12,
    color: Colors.light.textSecondary,
  },
  replyText: {
    fontSize: 14,
    color: Colors.light.text,
    lineHeight: 21,
  },
  bottomBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.light.backgroundRoot,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.light.divider,
  },
  addReplyButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.light.accent,
    borderRadius: BorderRadius.md,
    paddingVertical: 14,
    gap: 8,
  },
  addReplyText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#FFFFFF",
  },
});
