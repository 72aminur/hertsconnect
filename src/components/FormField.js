import React from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";
import { colors, radius, spacing } from "../constants/theme";

export default function FormField({ label, placeholder, multiline = false, height }) {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        placeholder={placeholder}
        placeholderTextColor={colors.textMuted}
        multiline={multiline}
        style={[
          styles.input,
          multiline ? styles.multiline : null,
          height ? { height } : null,
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: spacing.md,
  },
  label: {
    color: colors.primaryDark,
    fontWeight: "600",
    marginBottom: 6,
    marginLeft: 6,
  },
  input: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: "#9A9CB6",
    borderRadius: 8,
    minHeight: 58,
    paddingHorizontal: spacing.md,
    color: colors.text,
  },
  multiline: {
    textAlignVertical: "top",
    minHeight: 88,
    paddingTop: spacing.sm,
  },
});
