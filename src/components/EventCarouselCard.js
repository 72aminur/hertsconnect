import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, radius, spacing } from "../constants/theme";
import { appAssets } from "../assets";

export default function EventCarouselCard({ item, onPress, compact = false }) {
  const imageSource = item.assetKey ? appAssets[item.assetKey] : null;

  return (
    <TouchableOpacity style={[styles.card, compact && styles.compact]} onPress={onPress} activeOpacity={0.9}>
      {imageSource ? (
        <Image source={imageSource} style={styles.art} resizeMode="cover" />
      ) : (
        <View style={[styles.art, { backgroundColor: item.tone }]} />
      )}
      <View style={styles.topRow}>
        <Text style={styles.access} numberOfLines={1}>
          {item.access}
        </Text>
        {item.isSaved ? <Ionicons name="bookmark" size={14} color={colors.primary} /> : null}
      </View>
      <Text style={styles.title} numberOfLines={2}>
        {item.title}
      </Text>
      <Text style={styles.meta}>
        {item.date} {item.time}
      </Text>
      <Text style={styles.location} numberOfLines={1}>
        {item.location}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 162,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 10,
    marginRight: spacing.md,
    shadowColor: colors.shadowStrong,
    shadowOpacity: 0.1,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 8 },
    elevation: 4,
  },
  compact: {
    width: 184,
  },
  art: {
    height: 118,
    borderRadius: 16,
    marginBottom: 10,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  access: {
    flex: 1,
    fontSize: 11,
    color: colors.primaryDark,
    marginBottom: 6,
    fontWeight: "700",
    textTransform: "uppercase",
  },
  title: {
    fontSize: 15,
    fontWeight: "800",
    color: colors.text,
    minHeight: 38,
  },
  meta: {
    fontSize: 12,
    color: colors.text,
    marginTop: 6,
    fontWeight: "600",
  },
  location: {
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 4,
  },
});
