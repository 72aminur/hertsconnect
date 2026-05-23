import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, radius, spacing, typography } from "../constants/theme";

export default function ProfileAccordion({ title, items = [], expanded = true, onItemPress }) {
  return (
    <View style={styles.wrapper}>
      <TouchableOpacity style={styles.header} activeOpacity={0.8} onPress={() => onItemPress?.("__toggle__")}>
        <Text style={styles.title}>{title}</Text>
        <Ionicons name={expanded ? "chevron-up" : "chevron-down"} size={24} color={colors.text} />
      </TouchableOpacity>
      {expanded ? (
        <View>
          {items.map((item) => (
            <TouchableOpacity key={item} style={styles.row} onPress={() => onItemPress?.(item)}>
              <Text style={styles.item}>{item}</Text>
              <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
            </TouchableOpacity>
          ))}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: colors.surfaceLavender,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    ...typography.subtitle,
    fontSize: 19,
  },
  row: {
    paddingTop: spacing.md,
    paddingBottom: 2,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  item: {
    fontSize: 16,
    color: colors.text,
    fontWeight: "500",
  },
});
