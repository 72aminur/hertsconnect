import React, { useMemo, useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Screen from "../components/Screen";
import Header from "../components/Header";
import EventListItem from "../components/EventListItem";
import BottomTabBar from "../components/BottomTabBar";
import { colors, spacing, typography } from "../constants/theme";
import { homeSections } from "../data/mockData";
import { useApp } from "../contexts/AppContext";
import { applyEventFilters, groupEventsByHeading } from "../data/eventUtils.js";

export default function EventsScreen({ myEvents = false }) {
  const [searchValue, setSearchValue] = useState("");
  const { currentRouteParams, enrichedEvents, eventFilters, navigate, openEvent } = useApp();
  const sectionTitle = currentRouteParams.sectionTitle;

  const baseSections = useMemo(() => {
    if (myEvents) {
      return [
        {
          heading: "Upcoming",
          items: enrichedEvents.filter((event) => ["miami", "sim-racing"].includes(event.id)),
        },
        {
          heading: "Past",
          items: enrichedEvents.filter((event) => ["picnic"].includes(event.id)),
        },
      ];
    }

    if (sectionTitle) {
      const section = homeSections.find((item) => item.title === sectionTitle);
      const sectionItems = (section?.itemIds || [])
        .map((id) => enrichedEvents.find((event) => event.id === id))
        .filter(Boolean);

      return [{ heading: sectionTitle, items: sectionItems }];
    }

    return groupEventsByHeading(applyEventFilters(enrichedEvents, eventFilters));
  }, [enrichedEvents, eventFilters, myEvents, sectionTitle]);

  const sections = useMemo(
    () =>
      baseSections
        .map((section) => ({
          ...section,
          items: section.items.filter((item) => {
            const query = searchValue.trim().toLowerCase();
            if (!query) {
              return true;
            }

            return [item.title, item.host, item.location, item.category]
              .join(" ")
              .toLowerCase()
              .includes(query);
          }),
        }))
        .filter((section) => section.items.length),
    [baseSections, searchValue]
  );

  return (
    <View style={{ flex: 1 }}>
      <Screen>
        <Header title={myEvents ? "My Events" : "Events"} />
        {!myEvents ? (
          <View style={styles.searchRow}>
            <Ionicons name="search-outline" size={18} color={colors.textMuted} />
            <TextInput
              value={searchValue}
              onChangeText={setSearchValue}
              placeholder={sectionTitle ? `Search in ${sectionTitle}` : "Search events, host, or location"}
              placeholderTextColor={colors.textMuted}
              style={styles.searchInput}
            />
            <TouchableOpacity onPress={() => navigate("Filter")}>
              <Ionicons name="options-outline" size={20} color={colors.primary} />
            </TouchableOpacity>
          </View>
        ) : null}
        {!myEvents ? (
          <View style={styles.summaryRow}>
            <Text style={styles.summaryText}>
              {sections.reduce((count, section) => count + section.items.length, 0)} events found
            </Text>
            <Text style={styles.summaryText}>
              {sectionTitle ||
                (eventFilters.category === "All categories"
                  ? "All categories"
                  : eventFilters.category)}
            </Text>
          </View>
        ) : null}
        {sections.map((section) => (
          <View key={section.heading} style={{ marginBottom: spacing.md }}>
            <Text style={styles.heading}>{section.heading}</Text>
            {section.items.map((item) => (
              <EventListItem
                key={item.id}
                item={item}
                onPress={() => openEvent(item.id)}
              />
            ))}
          </View>
        ))}
        {!sections.length ? <Text style={styles.empty}>No events match the current filters.</Text> : null}
      </Screen>
      <BottomTabBar />
    </View>
  );
}

const styles = StyleSheet.create({
  heading: {
    ...typography.title,
    fontSize: 20,
    marginBottom: spacing.sm,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: spacing.md,
  },
  summaryText: {
    color: colors.primaryDark,
    fontWeight: "700",
  },
  empty: {
    color: colors.textMuted,
    fontSize: 16,
    marginTop: spacing.md,
  },
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 18,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.md,
    shadowColor: colors.shadow,
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  searchInput: {
    flex: 1,
    height: 48,
    marginHorizontal: spacing.sm,
    color: colors.text,
  },
});
