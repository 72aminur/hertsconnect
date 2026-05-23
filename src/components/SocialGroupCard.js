import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { colors, radius, spacing } from "../constants/theme";

export default function SocialGroupCard({ item, wide = false }) {
  return (
    <View style={[styles.card, wide && styles.wide]}>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.body}>{item.summary}</Text>
      <View style={styles.footer}>
        <View style={styles.people}>
          <Ionicons name="people-outline" size={18} color={colors.primaryDark} />
          <Text style={styles.extra}>{item.extra}</Text>
        </View>
        <TouchableOpacity style={styles.join}>
          <Text style={styles.joinText}>Join</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 220,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: spacing.md,
    marginRight: spacing.sm,
  },
  wide: {
    width: "100%",
    marginRight: 0,
    marginBottom: spacing.sm,
  },
  title: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.text,
    marginBottom: 4,
  },
  body: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.text,
    minHeight: 58,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: spacing.sm,
  },
  people: {
    flexDirection: "row",
    alignItems: "center",
  },
  extra: {
    marginLeft: 6,
    color: colors.text,
  },
  join: {
    backgroundColor: colors.primarySoft,
    borderRadius: radius.pill,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  joinText: {
    color: colors.primaryDark,
    fontWeight: "700",
  },
});
