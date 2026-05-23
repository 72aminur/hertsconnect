import React, { useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Screen from "../components/Screen";
import Header from "../components/Header";
import EventCarouselCard from "../components/EventCarouselCard";
import Pill from "../components/Pill";
import SectionCard from "../components/SectionCard";
import { categories, homeSections, societies } from "../data/mockData";
import { colors, radius, spacing, typography } from "../constants/theme";
import { useApp } from "../contexts/AppContext";

export default function SocietyDetailScreen() {
  const [joined, setJoined] = useState(false);
  const [saved, setSaved] = useState(false);
  const [membershipBought, setMembershipBought] = useState(false);
  const { enrichedEvents, openEvent } = useApp();
  const society = societies[0];
  const events = homeSections[1].itemIds
    .map((id) => enrichedEvents.find((event) => event.id === id))
    .filter(Boolean);

  return (
    <Screen>
      <Header
        useLogo
        rightIcon={saved ? "bookmark" : "bookmark-outline"}
        onRightPress={() => setSaved((prev) => !prev)}
      />
      <View style={[styles.hero, { backgroundColor: society.tone }]}>
        <Text style={styles.heroText}>{society.title}</Text>
      </View>
      <View style={styles.row}>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>{society.title}</Text>
          <View style={styles.tags}>
            {society.categories.map((tag) => {
              const match = categories.find((item) => item.label === tag);
              return <Pill key={tag} label={tag} color={match?.color || colors.primarySoft} />;
            })}
          </View>
        </View>
        <TouchableOpacity style={[styles.joinButton, joined && styles.joinButtonJoined]} onPress={() => setJoined((prev) => !prev)}>
          <Ionicons name={joined ? "checkmark-circle-outline" : "add-circle-outline"} size={20} color="#fff" />
          <Text style={styles.joinText}>{joined ? "Joined" : "Join"}</Text>
        </TouchableOpacity>
      </View>
      <SectionCard>
        <Text style={styles.description}>
          Hello everyone, welcome to the Nintendo Society! Do you need a break from the stresses of uni life? Interested in making friends and meeting new people? This is the place for you.
        </Text>
      </SectionCard>
      <Text style={styles.sectionTitle}>Upcoming Events</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: spacing.lg }}>
        {events.map((item) => (
          <EventCarouselCard
            key={item.id}
            item={{ ...item, tone: item.cardTone || item.heroTone, date: item.shortDate }}
            compact
            onPress={() => openEvent(item.id)}
          />
        ))}
      </ScrollView>
      <Text style={styles.sectionTitle}>Memberships</Text>
      <SectionCard style={styles.membershipRow}>
        <Text style={styles.membershipTitle}>Membership - Semester A+B</Text>
        <Text style={styles.price}>£3.00</Text>
        <TouchableOpacity
          style={[styles.buyButton, membershipBought && styles.buyButtonBought]}
          onPress={() => setMembershipBought((prev) => !prev)}
        >
          <Text style={styles.buyText}>{membershipBought ? "Owned" : "Buy"}</Text>
        </TouchableOpacity>
      </SectionCard>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    height: 180,
    borderRadius: radius.lg,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.md,
  },
  heroText: {
    color: "#fff",
    fontWeight: "900",
    fontSize: 26,
    textAlign: "center",
    paddingHorizontal: spacing.md,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: spacing.sm,
  },
  title: {
    ...typography.title,
    fontSize: 20,
  },
  tags: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: spacing.sm,
  },
  joinButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.primary,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  joinButtonJoined: {
    backgroundColor: colors.success,
  },
  joinText: {
    color: "#fff",
    fontWeight: "700",
    marginLeft: 4,
  },
  description: {
    color: colors.text,
    lineHeight: 26,
    fontSize: 16,
  },
  sectionTitle: {
    ...typography.title,
    fontSize: 18,
    marginBottom: spacing.sm,
  },
  membershipRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  membershipTitle: {
    flex: 1,
    fontSize: 16,
    color: colors.text,
  },
  price: {
    width: 60,
    fontWeight: "700",
    color: colors.text,
    fontSize: 20,
  },
  buyButton: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  buyButtonBought: {
    backgroundColor: colors.success,
  },
  buyText: {
    color: "#fff",
    fontWeight: "700",
  },
});
