import React from "react";
import { StyleSheet, Text, View } from "react-native";
import Screen from "../components/Screen";
import Header from "../components/Header";
import EventListItem from "../components/EventListItem";
import Pill from "../components/Pill";
import SectionCard from "../components/SectionCard";
import { categories, societies } from "../data/mockData";
import { colors, spacing, typography } from "../constants/theme";
import { useApp } from "../contexts/AppContext";

export default function SavedScreen() {
  const { getSavedEvents, openEvent } = useApp();
  const savedEvents = getSavedEvents();

  return (
    <Screen>
      <Header title="Saved" />
      <Text style={styles.heading}>Events</Text>
      {savedEvents.length ? (
        savedEvents.map((item) => (
          <EventListItem key={item.id} item={item} onPress={() => openEvent(item.id)} />
        ))
      ) : (
        <Text style={styles.empty}>No saved events yet. Bookmark an event to keep it here.</Text>
      )}
      <Text style={styles.heading}>Society</Text>
      {societies.slice(2, 4).map((society) => (
        <SectionCard key={society.id} style={styles.card}>
          <View style={[styles.thumb, { backgroundColor: society.tone }]} />
          <View style={styles.content}>
            <Text style={styles.title}>{society.title}</Text>
            <Text style={styles.subtitle}>{society.subtitle}</Text>
            <View style={styles.tags}>
              {society.categories.map((tag) => {
                const match = categories.find((item) => item.label === tag);
                return <Pill key={tag} label={tag} color={match?.color || colors.primarySoft} />;
              })}
            </View>
          </View>
        </SectionCard>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  heading: {
    ...typography.title,
    fontSize: 18,
    marginBottom: spacing.sm,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
  },
  thumb: {
    width: 130,
    height: 84,
    borderRadius: 12,
  },
  content: {
    flex: 1,
    marginLeft: spacing.md,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.text,
  },
  subtitle: {
    color: colors.textMuted,
    lineHeight: 20,
    marginTop: 4,
  },
  tags: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: spacing.sm,
  },
  empty: {
    color: colors.textMuted,
    marginBottom: spacing.md,
  },
});
