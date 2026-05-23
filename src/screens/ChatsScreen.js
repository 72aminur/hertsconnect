import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import Screen from "../components/Screen";
import BottomTabBar from "../components/BottomTabBar";
import SectionCard from "../components/SectionCard";
import { chats } from "../data/mockData";
import { colors, radius, spacing } from "../constants/theme";
import { useApp } from "../contexts/AppContext";
import { appAssets } from "../assets";

export default function ChatsScreen() {
  const { chatTab, enrichedEvents, getActiveChatThread, openChat, setChatTab } = useApp();
  const eventMode = chatTab === "Events";
  const list = eventMode
    ? chats.events.map((chat) => {
        const thread = getActiveChatThread(chat.id);
        const event = enrichedEvents.find((item) => item.id === chat.id);
        const lastMessage = thread?.messages?.[thread.messages.length - 1];
        return {
          ...chat,
          title: event?.title || chat.title,
          preview: lastMessage ? `${lastMessage.author}: ${lastMessage.text}` : chat.preview,
          tone: event?.cardTone || chat.tone,
        };
      })
    : chats.shared;

  return (
    <View style={{ flex: 1 }}>
      <Screen>
        <Image source={appAssets.logo} style={styles.logo} resizeMode="contain" />
        <View style={styles.switcher}>
          <TouchableOpacity
            style={[styles.switchTab, eventMode && styles.switchTabActive]}
            onPress={() => setChatTab("Events")}
          >
            <Text style={[styles.switchText, eventMode && styles.switchTextActive]}>Events</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.switchTab, !eventMode && styles.switchTabActive]}
            onPress={() => setChatTab("Shared")}
          >
            <Text style={[styles.switchText, !eventMode && styles.switchTextActive]}>Shared Interests</Text>
          </TouchableOpacity>
        </View>
        {list.map((item) => (
          <TouchableOpacity
            key={item.id}
            onPress={() => (eventMode ? openChat(item.id) : null)}
            activeOpacity={0.9}
          >
            <SectionCard style={styles.chatCard}>
              <View style={[styles.avatar, { backgroundColor: item.tone || colors.primarySoft }]}>
                {eventMode ? (
                  <Text style={styles.avatarText}>{item.title.slice(0, 2).toUpperCase()}</Text>
                ) : (
                  <MaterialCommunityIcons name={item.icon} size={28} color={colors.text} />
                )}
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.preview} numberOfLines={1}>
                  {item.preview || item.subtitle}
                </Text>
              </View>
              {!eventMode && item.subtitle === "Join" ? <Text style={styles.join}>Join</Text> : null}
            </SectionCard>
          </TouchableOpacity>
        ))}
      </Screen>
      <BottomTabBar />
    </View>
  );
}

const styles = StyleSheet.create({
  logo: {
    width: 180,
    height: 36,
    alignSelf: "center",
    marginBottom: spacing.md,
  },
  switcher: {
    flexDirection: "row",
    backgroundColor: colors.primarySoft,
    borderRadius: radius.pill,
    marginBottom: spacing.md,
    overflow: "hidden",
  },
  switchTab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: "center",
  },
  switchTabActive: {
    backgroundColor: colors.primary,
  },
  switchText: {
    color: colors.primaryDark,
    fontWeight: "700",
  },
  switchTextActive: {
    color: "#fff",
  },
  chatCard: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
    marginRight: spacing.md,
  },
  avatarText: {
    color: "#fff",
    fontWeight: "800",
  },
  title: {
    fontSize: 17,
    fontWeight: "700",
    color: colors.text,
  },
  preview: {
    color: colors.textMuted,
    marginTop: 4,
  },
  join: {
    color: colors.primary,
    fontWeight: "700",
  },
});
