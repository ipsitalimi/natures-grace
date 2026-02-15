import React, { useState } from "react";
import { View, ScrollView, StyleSheet, Pressable, TextInput } from "react-native";
import { Feather } from "@expo/vector-icons";
import { ThemedText } from "@/components/ThemedText";
import { Colors, Spacing, BorderRadius } from "@/constants/theme";
import { adminResources, type AdminResource } from "@/data/adminMockData";

type ResourceType = "Article" | "Practice" | "Audio Session";

const typeIcons: Record<ResourceType, keyof typeof Feather.glyphMap> = {
  "Article": "file-text",
  "Practice": "activity",
  "Audio Session": "headphones",
};

function getTypeBadgeColor(type: ResourceType) {
  switch (type) {
    case "Article":
      return Colors.light.accent;
    case "Audio Session":
      return Colors.light.brownDark;
    case "Practice":
      return "#4A5A2B";
    default:
      return Colors.light.accent;
  }
}

function ResourceRow({ resource }: { resource: AdminResource }) {
  return (
    <View style={styles.resourceCard}>
      <View style={styles.resourceInfo}>
        <ThemedText style={styles.resourceTitle} numberOfLines={1}>{resource.title}</ThemedText>
        <View style={styles.resourceMeta}>
          <View style={[styles.typeBadge, { backgroundColor: getTypeBadgeColor(resource.type) }]}>
            <ThemedText style={styles.typeBadgeText}>{resource.type}</ThemedText>
          </View>
          {resource.duration ? (
            <ThemedText style={styles.resourceDuration}>{resource.duration}</ThemedText>
          ) : null}
          <ThemedText style={styles.resourceDate}>{resource.date}</ThemedText>
        </View>
      </View>
      <Pressable style={styles.editIconButton} testID={`button-edit-resource-${resource.id}`}>
        <Feather name="edit-2" size={16} color={Colors.light.textSecondary} />
      </Pressable>
    </View>
  );
}

export default function AdminResourcesScreen() {
  const [selectedType, setSelectedType] = useState<ResourceType | null>(null);
  const [formTitle, setFormTitle] = useState("");
  const [formDuration, setFormDuration] = useState("");
  const [formContent, setFormContent] = useState("");
  const [saved, setSaved] = useState(false);

  const articles = adminResources.filter((r) => r.type === "Article");
  const audioSessions = adminResources.filter((r) => r.type === "Audio Session");
  const practices = adminResources.filter((r) => r.type === "Practice");

  const handleTypeSelect = (type: ResourceType) => {
    setSelectedType(type);
    setFormTitle("");
    setFormDuration("");
    setFormContent("");
    setSaved(false);
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      <ThemedText style={styles.sectionTitle}>Resources Management</ThemedText>

      <View style={styles.actionButtonsRow}>
        <Pressable
          style={[styles.actionButton, selectedType === "Article" ? styles.actionButtonActive : null]}
          onPress={() => handleTypeSelect("Article")}
          testID="button-add-article"
        >
          <Feather name="file-text" size={16} color={selectedType === "Article" ? "#FFFFFF" : Colors.light.accent} />
          <ThemedText style={[styles.actionButtonText, selectedType === "Article" ? styles.actionButtonTextActive : null]}>
            Add Article
          </ThemedText>
        </Pressable>
        <Pressable
          style={[styles.actionButton, selectedType === "Practice" ? styles.actionButtonActive : null]}
          onPress={() => handleTypeSelect("Practice")}
          testID="button-add-practice"
        >
          <Feather name="activity" size={16} color={selectedType === "Practice" ? "#FFFFFF" : Colors.light.accent} />
          <ThemedText style={[styles.actionButtonText, selectedType === "Practice" ? styles.actionButtonTextActive : null]}>
            Add Practice
          </ThemedText>
        </Pressable>
        <Pressable
          style={[styles.actionButton, selectedType === "Audio Session" ? styles.actionButtonActive : null]}
          onPress={() => handleTypeSelect("Audio Session")}
          testID="button-add-audio"
        >
          <Feather name="headphones" size={16} color={selectedType === "Audio Session" ? "#FFFFFF" : Colors.light.accent} />
          <ThemedText style={[styles.actionButtonText, selectedType === "Audio Session" ? styles.actionButtonTextActive : null]}>
            Add Audio Session
          </ThemedText>
        </Pressable>
      </View>

      <ThemedText style={styles.subSectionTitle}>Articles</ThemedText>
      {articles.map((resource) => (
        <ResourceRow key={resource.id} resource={resource} />
      ))}

      <ThemedText style={styles.subSectionTitle}>Audio Sessions</ThemedText>
      {audioSessions.map((resource) => (
        <ResourceRow key={resource.id} resource={resource} />
      ))}

      <ThemedText style={styles.subSectionTitle}>Practices</ThemedText>
      {practices.map((resource) => (
        <ResourceRow key={resource.id} resource={resource} />
      ))}

      {selectedType ? (
        <>
          <ThemedText style={styles.subSectionTitle}>Add Resource</ThemedText>
          <View style={styles.formCard}>
            <ThemedText style={styles.inputLabel}>Title</ThemedText>
            <TextInput
              style={styles.input}
              value={formTitle}
              onChangeText={setFormTitle}
              placeholder="Resource title"
              placeholderTextColor={Colors.light.textSecondary}
              testID="input-resource-title"
            />

            <ThemedText style={styles.inputLabel}>Type</ThemedText>
            <View style={styles.typeDisplay}>
              <Feather name={typeIcons[selectedType]} size={16} color={Colors.light.accent} />
              <ThemedText style={styles.typeDisplayText}>{selectedType}</ThemedText>
            </View>

            {selectedType === "Audio Session" ? (
              <>
                <ThemedText style={styles.inputLabel}>Duration</ThemedText>
                <TextInput
                  style={styles.input}
                  value={formDuration}
                  onChangeText={setFormDuration}
                  placeholder="e.g. 10 min"
                  placeholderTextColor={Colors.light.textSecondary}
                  testID="input-resource-duration"
                />
              </>
            ) : null}

            <ThemedText style={styles.inputLabel}>Content / Description</ThemedText>
            <TextInput
              style={[styles.input, styles.textArea]}
              value={formContent}
              onChangeText={setFormContent}
              placeholder="Resource content or description"
              placeholderTextColor={Colors.light.textSecondary}
              multiline
              numberOfLines={4}
              testID="input-resource-content"
            />

            <Pressable style={styles.saveButton} onPress={handleSave} testID="button-save-resource">
              <ThemedText style={styles.saveButtonText}>Save Resource</ThemedText>
            </Pressable>

            {saved ? (
              <View style={styles.confirmationBanner}>
                <Feather name="check-circle" size={16} color="#4A5A2B" />
                <ThemedText style={styles.confirmationText}>Resource saved successfully</ThemedText>
              </View>
            ) : null}
          </View>
        </>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.backgroundRoot,
  },
  contentContainer: {
    padding: Spacing.lg,
    paddingBottom: Spacing["3xl"],
  },
  sectionTitle: {
    fontSize: 22,
    fontFamily: "Nunito_700Bold",
    color: Colors.light.text,
    marginBottom: Spacing.lg,
  },
  subSectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    fontFamily: "Nunito_700Bold",
    color: Colors.light.accent,
    marginTop: Spacing.xl,
    marginBottom: Spacing.md,
  },
  actionButtonsRow: {
    flexDirection: "row",
    gap: Spacing.sm,
    flexWrap: "wrap",
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: Colors.light.accent,
    borderRadius: BorderRadius.sm,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    gap: Spacing.xs,
  },
  actionButtonActive: {
    backgroundColor: Colors.light.accent,
  },
  actionButtonText: {
    fontSize: 12,
    fontFamily: "Nunito_700Bold",
    color: Colors.light.accent,
  },
  actionButtonTextActive: {
    color: "#FFFFFF",
  },
  resourceCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.light.cardBackground,
    borderRadius: BorderRadius.sm,
    padding: Spacing.lg,
    marginBottom: Spacing.sm,
  },
  resourceInfo: {
    flex: 1,
  },
  resourceTitle: {
    fontSize: 15,
    fontFamily: "Nunito_700Bold",
    color: Colors.light.text,
    marginBottom: Spacing.xs,
  },
  resourceMeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    flexWrap: "wrap",
  },
  typeBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.xs,
  },
  typeBadgeText: {
    fontSize: 11,
    fontFamily: "Nunito_700Bold",
    color: "#FFFFFF",
  },
  resourceDuration: {
    fontSize: 12,
    fontFamily: "Nunito_400Regular",
    color: Colors.light.textSecondary,
  },
  resourceDate: {
    fontSize: 12,
    fontFamily: "Nunito_400Regular",
    color: Colors.light.textSecondary,
  },
  editIconButton: {
    padding: Spacing.sm,
  },
  formCard: {
    backgroundColor: Colors.light.cardBackground,
    borderRadius: BorderRadius.sm,
    padding: Spacing.lg,
  },
  inputLabel: {
    fontSize: 13,
    fontFamily: "Nunito_700Bold",
    color: Colors.light.text,
    marginBottom: Spacing.xs,
  },
  input: {
    backgroundColor: Colors.light.backgroundRoot,
    borderRadius: BorderRadius.xs,
    padding: Spacing.md,
    fontSize: 14,
    fontFamily: "Nunito_400Regular",
    color: Colors.light.text,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.light.divider,
  },
  textArea: {
    minHeight: 100,
    textAlignVertical: "top",
  },
  typeDisplay: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    backgroundColor: Colors.light.backgroundRoot,
    borderRadius: BorderRadius.xs,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.light.divider,
  },
  typeDisplayText: {
    fontSize: 14,
    fontFamily: "Nunito_400Regular",
    color: Colors.light.text,
  },
  saveButton: {
    backgroundColor: Colors.light.button,
    borderRadius: BorderRadius.sm,
    paddingVertical: Spacing.md,
    alignItems: "center",
    marginTop: Spacing.sm,
  },
  saveButtonText: {
    fontSize: 15,
    fontFamily: "Nunito_700Bold",
    color: "#FFFFFF",
  },
  confirmationBanner: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(74, 90, 43, 0.15)",
    borderRadius: BorderRadius.xs,
    padding: Spacing.md,
    marginTop: Spacing.md,
    gap: Spacing.sm,
  },
  confirmationText: {
    fontSize: 13,
    fontFamily: "Nunito_400Regular",
    color: "#4A5A2B",
  },
});
