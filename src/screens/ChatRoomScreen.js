import React, { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Screen from "../components/Screen";
import Header from "../components/Header";
import ChatBubble from "../components/ChatBubble";
import SectionCard from "../components/SectionCard";
import { colors, radius, spacing } from "../constants/theme";
import { useApp } from "../contexts/AppContext";

export default function ChatRoomScreen() {
  const [draft, setDraft] = useState("");
  const { getActiveChatThread, navigate, sendChatMessage } = useApp();
  const thread = getActiveChatThread();

  function handleSend() {
    sendChatMessage(thread.id, draft);
    setDraft("");
  }

  return (
    <Screen>
      <Header title={thread.title} />
      {thread.messages.map((message) => (
        <ChatBubble key={message.id} message={message} />
      ))}
      <SectionCard style={styles.groupCard}>
        <Text style={styles.groupTitle}>Scuderia Ferrari</Text>
        <Text style={styles.groupText}>
          Tifosi, join us in this race weekend to see if Ferrari bottled race strategy
        </Text>
        <View style={styles.groupFooter}>
          <Ionicons name="chevron-back" size={24} color="#fff" />
          <Text style={styles.groupFooterText}>9+ messages</Text>
        </View>
      </SectionCard>
      <SectionCard style={styles.groupCardSmall}>
        <Text style={styles.groupTitle}>Oscar Piastry</Text>
        <Text style={styles.groupText}>Will his car not blow up before the race again. Join us to find out.</Text>
        <View style={styles.groupFooter}>
          <Ionicons name="chevron-back" size={24} color="#fff" />
          <Text style={styles.groupFooterText}>5 messages</Text>
        </View>
      </SectionCard>
      <TouchableOpacity style={styles.createButton} onPress={() => navigate("CreateSocialGroup")}>
        <Text style={styles.createText}>Create a Social group</Text>
      </TouchableOpacity>
      <View style={styles.inputRow}>
        <TextInput
          value={draft}
          onChangeText={setDraft}
          placeholder="Type Text to Chat"
          placeholderTextColor={colors.textMuted}
          style={styles.input}
        />
        <TouchableOpacity onPress={handleSend}>
          <Ionicons name="send-outline" size={28} color={colors.text} />
        </TouchableOpacity>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  groupCard: {
    overflow: "hidden",
  },
  groupCardSmall: {
    overflow: "hidden",
    width: "74%",
  },
  groupTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: colors.text,
    textAlign: "center",
    marginBottom: 8,
  },
  groupText: {
    fontSize: 16,
    color: colors.text,
    lineHeight: 24,
    textAlign: "center",
    marginBottom: spacing.sm,
  },
  groupFooter: {
    backgroundColor: colors.primary,
    marginHorizontal: -spacing.md,
    marginBottom: -spacing.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  groupFooterText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 20,
  },
  createButton: {
    alignSelf: "flex-start",
    backgroundColor: colors.primary,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    marginBottom: spacing.sm,
  },
  createText: {
    color: "#fff",
    fontSize: 20,
  },
  inputRow: {
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    borderRadius: radius.pill,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.md,
  },
  input: {
    flex: 1,
    height: 46,
    fontSize: 18,
    color: colors.text,
  },
});
