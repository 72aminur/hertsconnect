import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { colors, radius, spacing } from "../constants/theme";

export default function ChatBubble({ message }) {
  const outgoing = message.type === "outgoing";
  return (
    <View style={[styles.wrapper, outgoing ? styles.wrapperOutgoing : null]}>
      {!outgoing ? <Text style={styles.author}>{message.author}</Text> : null}
      <View style={[styles.bubble, outgoing ? styles.outgoing : styles.incoming]}>
        <Text style={styles.text}>{message.text}</Text>
        <Text style={styles.time}>{message.time}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: spacing.sm,
    alignSelf: "flex-start",
    maxWidth: "88%",
  },
  wrapperOutgoing: {
    alignSelf: "flex-end",
  },
  author: {
    color: colors.textMuted,
    marginBottom: 4,
  },
  bubble: {
    borderRadius: radius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    flexDirection: "row",
    alignItems: "flex-end",
  },
  incoming: {
    backgroundColor: "#DCD3FF",
  },
  outgoing: {
    backgroundColor: "#D9E7FF",
  },
  text: {
    flex: 1,
    color: colors.text,
    fontSize: 16,
    marginRight: spacing.sm,
  },
  time: {
    color: colors.textMuted,
    fontSize: 12,
  },
});
