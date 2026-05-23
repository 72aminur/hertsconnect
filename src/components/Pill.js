import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { colors, radius, spacing } from "../constants/theme";

export default function Pill({ label, color, textColor = colors.text, filled = true }) {
  return (
    <View
      style={[
        styles.pill,
        {
          backgroundColor: filled ? color || colors.primarySoft : "transparent",
          borderColor: filled ? "transparent" : colors.border,
        },
      ]}
    >
      <Text style={[styles.text, { color: filled ? textColor : colors.text }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radius.pill,
    borderWidth: 1,
    marginRight: spacing.xs,
    marginBottom: spacing.xs,
  },
  text: {
    fontSize: 12,
    fontWeight: "700",
  },
});
