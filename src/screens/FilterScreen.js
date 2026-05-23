import React from "react";
import { StyleSheet, Switch, Text, TouchableOpacity, View } from "react-native";
import Screen from "../components/Screen";
import Header from "../components/Header";
import EventListItem from "../components/EventListItem";
import { colors, radius, spacing, typography } from "../constants/theme";
import { useApp } from "../contexts/AppContext";
import { applyEventFilters, filterOptions, groupEventsByHeading } from "../data/eventUtils.js";

export default function FilterScreen() {
  const { enrichedEvents, eventFilters, navigate, openEvent, resetEventFilters, setEventFilters } = useApp();
  const previewSections = groupEventsByHeading(applyEventFilters(enrichedEvents, eventFilters));

  function cycleOption(key, options) {
    const currentIndex = options.indexOf(eventFilters[key]);
    const nextValue = options[(currentIndex + 1) % options.length];
    setEventFilters((prev) => ({ ...prev, [key]: nextValue }));
  }

  function toggleType(typeKey) {
    setEventFilters((prev) => ({
      ...prev,
      types: {
        ...prev.types,
        [typeKey]: !prev.types[typeKey],
      },
    }));
  }

  return (
    <Screen>
      <Header title="Filter events" />
      <View style={styles.filters}>
        <TouchableOpacity style={styles.filterChip} onPress={() => cycleOption("location", filterOptions.locations)}>
          <Text>{eventFilters.location}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterChip} onPress={() => cycleOption("date", filterOptions.dates)}>
          <Text>{eventFilters.date}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterChip} onPress={() => cycleOption("category", filterOptions.categories)}>
          <Text>{eventFilters.category}</Text>
        </TouchableOpacity>
        <View style={styles.typeBox}>
          <Text style={styles.typeTitle}>All types</Text>
          {filterOptions.types.map((toggle) => (
            <View key={toggle.label} style={styles.toggleRow}>
              <Text style={styles.toggleLabel}>{toggle.label}</Text>
              <Switch
                value={eventFilters.types[toggle.key]}
                onValueChange={() => toggleType(toggle.key)}
                thumbColor="#fff"
                trackColor={{ true: colors.primary, false: "#8E8CA8" }}
              />
            </View>
          ))}
        </View>
        <View style={styles.actionsRow}>
          <TouchableOpacity style={styles.resetButton} onPress={resetEventFilters}>
            <Text style={styles.resetText}>Reset</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.doneButton} onPress={() => navigate("EventsList")}>
            <Text style={styles.doneText}>See events</Text>
          </TouchableOpacity>
        </View>
      </View>
      {previewSections.map((section) => (
        <View key={section.heading}>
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
      {!previewSections.length ? <Text style={styles.empty}>No events match the current filters.</Text> : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  filters: {
    marginBottom: spacing.md,
  },
  filterChip: {
    alignSelf: "flex-start",
    backgroundColor: colors.primarySoft,
    paddingHorizontal: spacing.md,
    paddingVertical: 8,
    borderRadius: radius.md,
    marginRight: spacing.sm,
    marginBottom: spacing.sm,
  },
  typeBox: {
    alignSelf: "flex-end",
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: spacing.md,
    width: 180,
  },
  typeTitle: {
    ...typography.subtitle,
    marginBottom: spacing.sm,
  },
  toggleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: spacing.sm,
  },
  toggleLabel: {
    color: colors.text,
    fontSize: 15,
  },
  heading: {
    ...typography.title,
    fontSize: 18,
    marginBottom: spacing.sm,
  },
  actionsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: spacing.sm,
    marginBottom: spacing.md,
  },
  resetButton: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: 10,
  },
  resetText: {
    color: colors.text,
    fontWeight: "700",
  },
  doneButton: {
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: 10,
  },
  doneText: {
    color: "#fff",
    fontWeight: "700",
  },
  empty: {
    color: colors.textMuted,
    fontSize: 16,
  },
});
