import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import Screen from "../components/Screen";
import Header from "../components/Header";
import SectionCard from "../components/SectionCard";
import { colors, radius, spacing } from "../constants/theme";

export default function PaymentMethodScreen() {
  return (
    <Screen>
      <Header title="Payment Method" />
      <SectionCard>
        <View style={styles.field}>
          <Text style={styles.label}>Email</Text>
          <Text style={styles.placeholder}>Email address</Text>
        </View>
        <View style={styles.optionHeader}>
          <Ionicons name="checkmark-circle" size={22} color={colors.primaryDark} />
          <MaterialCommunityIcons name="credit-card-outline" size={22} color={colors.primaryDark} />
          <Text style={styles.optionTitle}>Card</Text>
        </View>
        <View style={styles.rowField}>
          <Text style={styles.label}>Card number</Text>
          <Text style={styles.placeholder}>1234 1234 1234 1234</Text>
        </View>
        <View style={styles.inline}>
          <View style={[styles.rowField, styles.half]}>
            <Text style={styles.label}>Expiration</Text>
            <Text style={styles.placeholder}>MM/YY</Text>
          </View>
          <View style={[styles.rowField, styles.half]}>
            <Text style={styles.label}>CVC</Text>
            <Text style={styles.placeholder}>CVC</Text>
          </View>
        </View>
        <View style={styles.rowField}>
          <Text style={styles.label}>Country</Text>
          <Text style={styles.placeholder}>United Kingdom</Text>
        </View>
        <View style={styles.optionRow}>
          <Ionicons name="ellipse-outline" size={22} color={colors.textMuted} />
          <Text style={styles.optionTitle}>Klarna</Text>
        </View>
        <TouchableOpacity style={styles.doneButton}>
          <Text style={styles.doneText}>Done</Text>
        </TouchableOpacity>
      </SectionCard>
    </Screen>
  );
}

const styles = StyleSheet.create({
  field: {
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  label: {
    color: colors.primaryDark,
    fontWeight: "700",
    marginBottom: 6,
  },
  placeholder: {
    color: colors.textMuted,
    fontSize: 18,
  },
  optionHeader: {
    flexDirection: "row",
    alignItems: "center",
    paddingBottom: spacing.md,
  },
  optionTitle: {
    marginLeft: spacing.sm,
    color: colors.text,
    fontSize: 18,
    fontWeight: "700",
  },
  rowField: {
    borderTopWidth: 1,
    borderColor: colors.border,
    paddingVertical: spacing.md,
  },
  inline: {
    flexDirection: "row",
  },
  half: {
    flex: 1,
  },
  optionRow: {
    borderTopWidth: 1,
    borderColor: colors.border,
    paddingTop: spacing.md,
    flexDirection: "row",
    alignItems: "center",
  },
  doneButton: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: spacing.lg,
  },
  doneText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 22,
  },
});
