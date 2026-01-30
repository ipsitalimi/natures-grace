import React, { useState } from "react";
import { View, StyleSheet, TextInput, Pressable, KeyboardAvoidingView, Platform } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { ThemedText } from "@/components/ThemedText";
import { Colors, Spacing, BorderRadius } from "@/constants/theme";
import ProfileDrawer from "@/components/ProfileDrawer";
import AppHeader from "@/components/AppHeader";

type RootStackParamList = {
  AddReply: { discussionId: string };
  DiscussionThread: { discussionId: string };
};

type AddReplyRouteProp = RouteProp<RootStackParamList, "AddReply">;
type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function AddReplyScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<AddReplyRouteProp>();
  const { discussionId } = route.params;
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [replyText, setReplyText] = useState("");

  const handleSubmit = () => {
    navigation.goBack();
  };

  const canSubmit = replyText.trim().length > 0;

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ProfileDrawer visible={drawerVisible} onClose={() => setDrawerVisible(false)} />
      <AppHeader 
        showBack 
        title="Add Reply" 
        onProfilePress={() => setDrawerVisible(true)} 
      />

      <View style={styles.content}>
        <ThemedText style={styles.prompt}>Share your thoughts with the community</ThemedText>
        
        <TextInput
          style={styles.textInput}
          placeholder="Write your reply here..."
          placeholderTextColor={Colors.light.textSecondary}
          multiline
          value={replyText}
          onChangeText={setReplyText}
          textAlignVertical="top"
        />

        <ThemedText style={styles.hint}>
          Be kind and respectful. Your reply will be visible to everyone.
        </ThemedText>
      </View>

      <View style={[styles.bottomBar, { paddingBottom: insets.bottom + 16 }]}>
        <Pressable
          style={[styles.submitButton, !canSubmit && styles.submitButtonDisabled]}
          onPress={canSubmit ? handleSubmit : undefined}
          disabled={!canSubmit}
        >
          <ThemedText style={styles.submitButtonText}>
            {canSubmit ? "Submit Reply" : "Write something..."}
          </ThemedText>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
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
  prompt: {
    fontSize: 15,
    color: Colors.light.textSecondary,
    marginBottom: Spacing.md,
  },
  textInput: {
    flex: 1,
    backgroundColor: Colors.light.cardBackground,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    fontSize: 15,
    color: Colors.light.text,
    lineHeight: 22,
    maxHeight: 300,
    minHeight: 150,
  },
  hint: {
    fontSize: 12,
    color: Colors.light.textSecondary,
    fontStyle: "italic",
    marginTop: Spacing.md,
    textAlign: "center",
  },
  bottomBar: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.light.divider,
  },
  submitButton: {
    backgroundColor: Colors.light.accent,
    borderRadius: BorderRadius.md,
    paddingVertical: 16,
    alignItems: "center",
  },
  submitButtonDisabled: {
    backgroundColor: "#A8C4A6",
    opacity: 0.6,
  },
  submitButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFFFFF",
  },
});
