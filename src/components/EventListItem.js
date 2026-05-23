import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { colors, radius, spacing } from "../constants/theme";
import { appAssets } from "../assets";

export default function EventListItem({ item, onPress }) {
  const imageSource = item.assetKey ? appAssets[item.assetKey] : null;

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.9}>
      {imageSource ? (
        <Image source={imageSource} style={styles.thumb} resizeMode="cover" />
      ) : (
        <View style={[styles.thumb, { backgroundColor: item.tone }]}>
          <Text style={styles.thumbText}>{item.title.split(" ")[0]}</Text>
        </View>
      )}
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>
          {item.title}
        </Text>
        {item.access ? <Text style={styles.access}>{item.access}</Text> : null}
        <View style={styles.metaRow}>
          <Text style={styles.meta}>{item.date}</Text>
          <Text style={styles.meta}>{item.time}</Text>
        </View>
        <Text style={styles.location}>{item.location}</Text>
        <View style={styles.hostRow}>
          <View style={styles.hostBadge}>
            <Text style={styles.hostBadgeText}>{item.host.slice(0, 2).toUpperCase()}</Text>
          </View>
          <Text style={styles.host} numberOfLines={1}>
            {item.host}
          </Text>
          {item.isJoined ? (
            <MaterialCommunityIcons
              name="check-decagram"
              size={18}
              color={colors.success}
              style={styles.statusIcon}
            />
          ) : null}
          {item.isSaved ? (
            <MaterialCommunityIcons
              name="bookmark"
              size={18}
              color={colors.primary}
              style={styles.statusIcon}
            />
          ) : null}
          <MaterialCommunityIcons name="card-account-details-outline" size={20} color={colors.text} />
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    padding: 12,
    flexDirection: "row",
    marginBottom: spacing.md,
    shadowColor: colors.shadowStrong,
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 2,
  },
  thumb: {
    width: 126,
    height: 88,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.sm,
  },
  thumbText: {
    color: "#fff",
    fontWeight: "800",
    textAlign: "center",
  },
  info: {
    flex: 1,
    paddingLeft: spacing.sm,
  },
  title: {
    fontSize: 17,
    fontWeight: "800",
    color: colors.text,
  },
  metaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 4,
  },
  access: {
    fontSize: 12,
    color: colors.primaryDark,
    marginTop: 3,
    fontWeight: "700",
  },
  meta: {
    fontSize: 13,
    color: colors.text,
    fontWeight: "600",
  },
  location: {
    fontSize: 13,
    color: colors.textMuted,
    marginTop: 2,
  },
  hostRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: colors.surfaceMuted,
  },
  hostBadge: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: colors.dark,
    marginRight: 6,
    alignItems: "center",
    justifyContent: "center",
  },
  hostBadgeText: {
    color: "#fff",
    fontSize: 9,
    fontWeight: "700",
  },
  host: {
    flex: 1,
    fontSize: 12,
    color: colors.text,
  },
  statusIcon: {
    marginRight: 6,
  },
});
