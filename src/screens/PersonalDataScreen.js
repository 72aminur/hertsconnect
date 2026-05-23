import React from "react";
import { StyleSheet, Switch, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Screen from "../components/Screen";
import Header from "../components/Header";
import Pill from "../components/Pill";
import SectionCard from "../components/SectionCard";
import { categories } from "../data/mockData";
import { colors, spacing } from "../constants/theme";
import { useApp } from "../contexts/AppContext";

export default function PersonalDataScreen() {
  const { calendarSyncSettings, selectedInterests, toggleCalendarSync, toggleInterest } = useApp();

  return (
    <Screen>
      <Header title="Personal Data" />
      <SectionCard>
        <Text style={styles.sectionTitle}>Details</Text>
        <View style={styles.row}>
          <Text style={styles.label}>Date of Birth</Text>
          <Text style={styles.value}>01/01/2004</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Email</Text>
          <Text style={styles.value}>Jh23jjz@herts.ac.uk</Text>
        </View>
      </SectionCard>
      <SectionCard>
        <View style={[styles.row, { marginBottom: spacing.sm }]}>
          <Text style={styles.sectionTitle}>Interest</Text>
          <Ionicons name="add" size={28} color={colors.textMuted} />
        </View>
        <View style={styles.tags}>
          {categories.slice(0, 6).map((item) => (
            <TouchableOpacity key={item.label} style={styles.tagButton} onPress={() => toggleInterest(item.label)}>
              <Pill
                label={selectedInterests.includes(item.label) ? `${item.label} on` : item.label}
                color={selectedInterests.includes(item.label) ? item.color : colors.surfaceMuted}
                textColor={selectedInterests.includes(item.label) ? colors.dark : colors.text}
              />
            </TouchableOpacity>
          ))}
        </View>
      </SectionCard>
      <SectionCard>
        <Text style={styles.sectionTitle}>Calendar</Text>
        <Text style={styles.helper}>Sync your calendar to get events available to your schedule</Text>
        {Object.entries(calendarSyncSettings).map(([label, value]) => (
          <View key={label} style={styles.row}>
            <Text style={styles.label}>{label}</Text>
            <View style={styles.syncWrap}>
              <Text style={styles.syncText}>{value ? "Synced" : "Sync"}</Text>
              <Switch
                value={value}
                onValueChange={() => toggleCalendarSync(label)}
                thumbColor="#fff"
                trackColor={{ true: colors.primary, false: "#8E8CA8" }}
              />
            </View>
          </View>
        ))}
      </SectionCard>
    </Screen>
  );
}

const styles = StyleSheet.create({
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.text,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: spacing.sm,
  },
  label: {
    color: colors.text,
    fontSize: 16,
  },
  value: {
    color: colors.textMuted,
    fontSize: 16,
  },
  helper: {
    color: colors.textMuted,
    marginTop: 4,
    marginBottom: spacing.sm,
  },
  tags: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  tagButton: {
    marginRight: spacing.xs,
    marginBottom: spacing.xs,
  },
  syncWrap: {
    flexDirection: "row",
    alignItems: "center",
  },
  syncText: {
    color: colors.textMuted,
    marginRight: spacing.sm,
  },
});
