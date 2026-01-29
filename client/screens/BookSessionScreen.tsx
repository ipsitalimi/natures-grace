import React, { useState } from "react";
import { View, StyleSheet, ScrollView, Pressable, Image } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";
import Svg, { Path } from "react-native-svg";

import { ThemedText } from "@/components/ThemedText";
import { Colors, Spacing, BorderRadius } from "@/constants/theme";
import { getPractitionerById } from "@/data/practitioners";

type RootStackParamList = {
  BookSession: { practitionerId: string };
  Placeholder: { title: string };
};

type BookSessionRouteProp = RouteProp<RootStackParamList, "BookSession">;
type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

function StarFilled({ size = 12, color = "#E5A93B" }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <Path d="M12 2L14.5 9H22L16 14L18 21L12 17L6 21L8 14L2 9H9.5L12 2Z" />
    </Svg>
  );
}

function CalendarIcon({ size = 20, color = Colors.light.accent }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M19 4H5C3.89543 4 3 4.89543 3 6V20C3 21.1046 3.89543 22 5 22H19C20.1046 22 21 21.1046 21 20V6C21 4.89543 20.1046 4 19 4Z"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <Path d="M16 2V6M8 2V6M3 10H21" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    </Svg>
  );
}

function ClockIcon({ size = 20, color = Colors.light.accent }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
        stroke={color}
        strokeWidth="1.8"
      />
      <Path d="M12 6V12L16 14" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    </Svg>
  );
}

function getCategoryLabel(category: string): string {
  switch (category) {
    case "Healings":
      return "Healing Practitioner";
    case "Counseling":
      return "Counselor";
    case "Therapies":
      return "Therapist";
    case "Spiritual Guidance":
      return "Spiritual Guide";
    case "Financial Guidance":
      return "Financial Advisor";
    default:
      return "Practitioner";
  }
}

function getNextSevenDays(): { date: Date; dayName: string; dayNum: number; monthName: string }[] {
  const days = [];
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  
  for (let i = 0; i < 7; i++) {
    const date = new Date();
    date.setDate(date.getDate() + i);
    days.push({
      date,
      dayName: dayNames[date.getDay()],
      dayNum: date.getDate(),
      monthName: monthNames[date.getMonth()],
    });
  }
  return days;
}

const timeSlots = [
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
  "5:00 PM",
];

export default function BookSessionScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<BookSessionRouteProp>();
  const { practitionerId } = route.params;

  const [selectedDateIndex, setSelectedDateIndex] = useState<number | null>(null);
  const [selectedTimeIndex, setSelectedTimeIndex] = useState<number | null>(null);

  const practitioner = getPractitionerById(practitionerId);
  const dates = getNextSevenDays();

  if (!practitioner) {
    return (
      <View style={[styles.container, { paddingTop: insets.top + 12 }]}>
        <ThemedText style={styles.errorText}>Practitioner not found</ThemedText>
      </View>
    );
  }

  const canConfirm = selectedDateIndex !== null && selectedTimeIndex !== null;
  const selectedDate = selectedDateIndex !== null ? dates[selectedDateIndex] : null;
  const selectedTime = selectedTimeIndex !== null ? timeSlots[selectedTimeIndex] : null;

  const handleConfirmBooking = () => {
    navigation.navigate("Placeholder", { title: "Booking Confirmed" });
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top + 12 }]}>
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
          <Feather name="arrow-left" size={22} color={Colors.light.accent} />
        </Pressable>
        <ThemedText style={styles.headerTitle}>Book Session</ThemedText>
        <View style={styles.placeholder} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 100 }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.practitionerCard}>
          <Image source={{ uri: practitioner.photo }} style={styles.practitionerPhoto} />
          <View style={styles.practitionerInfo}>
            <ThemedText style={styles.practitionerName}>{practitioner.name}</ThemedText>
            <ThemedText style={styles.practitionerCategory}>
              {getCategoryLabel(practitioner.category)}
            </ThemedText>
            <View style={styles.ratingRow}>
              <StarFilled size={12} />
              <ThemedText style={styles.ratingText}>
                {practitioner.rating} ({practitioner.reviewCount} reviews)
              </ThemedText>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <CalendarIcon size={18} />
            <ThemedText style={styles.sectionTitle}>Select Date</ThemedText>
          </View>
          <ThemedText style={styles.sectionSubtitle}>
            Choose a day that works for you
          </ThemedText>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.datesContainer}
          >
            {dates.map((day, index) => (
              <Pressable
                key={index}
                style={[
                  styles.dateCard,
                  selectedDateIndex === index && styles.dateCardSelected,
                ]}
                onPress={() => setSelectedDateIndex(index)}
              >
                <ThemedText
                  style={[
                    styles.dateDayName,
                    selectedDateIndex === index && styles.dateTextSelected,
                  ]}
                >
                  {day.dayName}
                </ThemedText>
                <ThemedText
                  style={[
                    styles.dateDayNum,
                    selectedDateIndex === index && styles.dateTextSelected,
                  ]}
                >
                  {day.dayNum}
                </ThemedText>
                <ThemedText
                  style={[
                    styles.dateMonth,
                    selectedDateIndex === index && styles.dateTextSelected,
                  ]}
                >
                  {day.monthName}
                </ThemedText>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <ClockIcon size={18} />
            <ThemedText style={styles.sectionTitle}>Select Time</ThemedText>
          </View>
          <ThemedText style={styles.sectionSubtitle}>
            Available time slots
          </ThemedText>
          <View style={styles.timeSlotsGrid}>
            {timeSlots.map((time, index) => (
              <Pressable
                key={index}
                style={[
                  styles.timeSlot,
                  selectedTimeIndex === index && styles.timeSlotSelected,
                ]}
                onPress={() => setSelectedTimeIndex(index)}
              >
                <ThemedText
                  style={[
                    styles.timeSlotText,
                    selectedTimeIndex === index && styles.timeSlotTextSelected,
                  ]}
                >
                  {time}
                </ThemedText>
              </Pressable>
            ))}
          </View>
        </View>

        <View style={styles.summaryCard}>
          <ThemedText style={styles.summaryTitle}>Session Summary</ThemedText>
          
          <View style={styles.summaryRow}>
            <ThemedText style={styles.summaryLabel}>Session Type</ThemedText>
            <ThemedText style={styles.summaryValue}>One-on-One Session</ThemedText>
          </View>
          
          <View style={styles.summaryRow}>
            <ThemedText style={styles.summaryLabel}>Duration</ThemedText>
            <ThemedText style={styles.summaryValue}>60 minutes</ThemedText>
          </View>
          
          <View style={styles.summaryRow}>
            <ThemedText style={styles.summaryLabel}>Date</ThemedText>
            <ThemedText style={styles.summaryValue}>
              {selectedDate 
                ? `${selectedDate.dayName}, ${selectedDate.dayNum} ${selectedDate.monthName}`
                : "Not selected"}
            </ThemedText>
          </View>
          
          <View style={styles.summaryRow}>
            <ThemedText style={styles.summaryLabel}>Time</ThemedText>
            <ThemedText style={styles.summaryValue}>
              {selectedTime || "Not selected"}
            </ThemedText>
          </View>
          
          <View style={styles.divider} />
          
          <View style={styles.summaryRow}>
            <ThemedText style={styles.totalLabel}>Total</ThemedText>
            <ThemedText style={styles.totalValue}>
              ₹{practitioner.pricePerSession.toLocaleString()}
            </ThemedText>
          </View>
        </View>
      </ScrollView>

      <View style={[styles.bottomBar, { paddingBottom: insets.bottom + 16 }]}>
        <Pressable
          style={[styles.confirmButton, !canConfirm && styles.confirmButtonDisabled]}
          onPress={canConfirm ? handleConfirmBooking : undefined}
          disabled={!canConfirm}
          testID={canConfirm ? "confirm-booking-enabled" : "confirm-booking-disabled"}
        >
          <ThemedText style={[styles.confirmButtonText, !canConfirm && styles.confirmButtonTextDisabled]}>
            {canConfirm ? "Confirm Booking" : "Select Date & Time"}
          </ThemedText>
        </Pressable>
        <ThemedText style={styles.bottomNote}>
          You can cancel up to 24 hours before the session
        </ThemedText>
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
    marginBottom: Spacing.md,
  },
  backButton: {
    padding: 6,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: Colors.light.accent,
    fontFamily: "ui-serif",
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
  errorText: {
    fontSize: 16,
    color: Colors.light.textSecondary,
    textAlign: "center",
    marginTop: 40,
  },
  practitionerCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.light.cardBackground,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.xl,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  practitionerPhoto: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.light.backgroundRoot,
  },
  practitionerInfo: {
    marginLeft: Spacing.md,
    flex: 1,
  },
  practitionerName: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.light.text,
    marginBottom: 2,
  },
  practitionerCategory: {
    fontSize: 13,
    color: Colors.light.accent,
    marginBottom: 4,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  ratingText: {
    fontSize: 12,
    color: Colors.light.textSecondary,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 4,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.light.text,
  },
  sectionSubtitle: {
    fontSize: 13,
    color: Colors.light.textSecondary,
    marginBottom: Spacing.md,
  },
  datesContainer: {
    gap: 10,
    paddingVertical: 4,
  },
  dateCard: {
    width: 70,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.light.cardBackground,
    borderRadius: BorderRadius.md,
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: "transparent",
  },
  dateCardSelected: {
    backgroundColor: Colors.light.accent,
    borderColor: Colors.light.accent,
  },
  dateDayName: {
    fontSize: 12,
    color: Colors.light.textSecondary,
    marginBottom: 2,
  },
  dateDayNum: {
    fontSize: 20,
    fontWeight: "600",
    color: Colors.light.text,
    marginBottom: 2,
  },
  dateMonth: {
    fontSize: 11,
    color: Colors.light.textSecondary,
  },
  dateTextSelected: {
    color: "#FFFFFF",
  },
  timeSlotsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  timeSlot: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: Colors.light.cardBackground,
    borderRadius: BorderRadius.md,
    borderWidth: 1.5,
    borderColor: "transparent",
  },
  timeSlotSelected: {
    backgroundColor: Colors.light.accent,
    borderColor: Colors.light.accent,
  },
  timeSlotText: {
    fontSize: 14,
    color: Colors.light.text,
    fontWeight: "500",
  },
  timeSlotTextSelected: {
    color: "#FFFFFF",
  },
  summaryCard: {
    backgroundColor: Colors.light.cardBackground,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.light.text,
    marginBottom: Spacing.md,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  summaryLabel: {
    fontSize: 14,
    color: Colors.light.textSecondary,
  },
  summaryValue: {
    fontSize: 14,
    color: Colors.light.text,
    fontWeight: "500",
  },
  divider: {
    height: 1,
    backgroundColor: Colors.light.divider,
    marginVertical: Spacing.md,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.light.text,
  },
  totalValue: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.light.accent,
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
  confirmButton: {
    backgroundColor: Colors.light.accent,
    borderRadius: BorderRadius.md,
    paddingVertical: 16,
    alignItems: "center",
    marginBottom: 8,
  },
  confirmButtonDisabled: {
    backgroundColor: "#A8C4A6",
    opacity: 0.6,
  },
  confirmButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  confirmButtonTextDisabled: {
    opacity: 0.8,
  },
  bottomNote: {
    fontSize: 12,
    color: Colors.light.textSecondary,
    textAlign: "center",
  },
});
