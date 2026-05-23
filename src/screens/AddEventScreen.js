import React, { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Screen from "../components/Screen";
import Header from "../components/Header";
import Pill from "../components/Pill";
import SectionCard from "../components/SectionCard";
import { colors, radius, spacing, typography } from "../constants/theme";
import { useApp } from "../contexts/AppContext";

const tagPresets = ["Social", "Gaming", "Sports", "Music"];
const typePresets = [
  { label: "Free to join", value: "free" },
  { label: "Society only", value: "member" },
  { label: "Ticket required", value: "ticket" },
];

export default function AddEventScreen() {
  const { addEvent } = useApp();
  const [title, setTitle] = useState("");
  const [detail, setDetail] = useState("");
  const [date, setDate] = useState("17 August 2026");
  const [shortDate, setShortDate] = useState("17 August");
  const [time, setTime] = useState("6pm - 9pm");
  const [location, setLocation] = useState("The Forum");
  const [selectedTags, setSelectedTags] = useState(["Social"]);
  const [type, setType] = useState("free");

  function toggleTag(tag) {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag]
    );
  }

  function handleCreate() {
    if (!title.trim() || !detail.trim()) {
      return;
    }

    addEvent({
      title: title.trim(),
      detail: detail.trim(),
      date,
      shortDate,
      time,
      location,
      tags: selectedTags,
      type,
      heroTone:
        type === "ticket" ? "#8F3CFF" : type === "member" ? "#1DB9D8" : "#FF477B",
    });
  }

  return (
    <Screen>
      <Header title="Create an event" />
      <View style={styles.field}>
        <Text style={styles.label}>Event title</Text>
        <TextInput value={title} onChangeText={setTitle} placeholder="Enter event title" style={styles.input} />
      </View>
      <View style={styles.field}>
        <Text style={styles.label}>Event details</Text>
        <TextInput
          value={detail}
          onChangeText={setDetail}
          placeholder="Tell people why they should come"
          style={[styles.input, styles.multiline]}
          multiline
        />
      </View>
      <TouchableOpacity style={styles.bannerRow}>
        <Ionicons name="image-outline" size={26} color={colors.dark} />
        <Text style={styles.bannerText}>Banner placeholder for later</Text>
      </TouchableOpacity>
      <SectionCard style={styles.gridCard}>
        <View style={styles.gridRow}>
          <View style={styles.halfField}>
            <Text style={styles.label}>Date</Text>
            <TextInput value={date} onChangeText={setDate} style={styles.input} />
          </View>
          <View style={styles.halfField}>
            <Text style={styles.label}>Short date</Text>
            <TextInput value={shortDate} onChangeText={setShortDate} style={styles.input} />
          </View>
        </View>
        <View style={styles.gridRow}>
          <View style={styles.halfField}>
            <Text style={styles.label}>Time</Text>
            <TextInput value={time} onChangeText={setTime} style={styles.input} />
          </View>
          <View style={styles.halfField}>
            <Text style={styles.label}>Location</Text>
            <TextInput value={location} onChangeText={setLocation} style={styles.input} />
          </View>
        </View>
      </SectionCard>
      <Text style={styles.sectionTitle}>Access type</Text>
      <View style={styles.selectionRow}>
        {typePresets.map((option) => (
          <TouchableOpacity
            key={option.value}
            style={[styles.choice, type === option.value && styles.choiceActive]}
            onPress={() => setType(option.value)}
          >
            <Text style={[styles.choiceText, type === option.value && styles.choiceTextActive]}>
              {option.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      <Text style={styles.sectionTitle}>Tags</Text>
      <View style={styles.tagsWrap}>
        {tagPresets.map((tag) => (
          <TouchableOpacity key={tag} onPress={() => toggleTag(tag)}>
            <Pill
              label={selectedTags.includes(tag) ? `${tag} selected` : tag}
              color={selectedTags.includes(tag) ? colors.primary : colors.primarySoft}
              textColor={selectedTags.includes(tag) ? "#fff" : colors.text}
            />
          </TouchableOpacity>
        ))}
      </View>
      <View style={styles.map}>
        <Text style={styles.mapText}>Map and image upload can be added later</Text>
      </View>
      <TouchableOpacity style={styles.submit} onPress={handleCreate}>
        <Text style={styles.submitText}>Create event</Text>
      </TouchableOpacity>
    </Screen>
  );
}

const styles = StyleSheet.create({
  field: {
    marginBottom: spacing.md,
  },
  label: {
    color: colors.primaryDark,
    fontWeight: "700",
    marginBottom: 6,
  },
  input: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    minHeight: 50,
    paddingHorizontal: spacing.md,
    color: colors.text,
  },
  multiline: {
    minHeight: 100,
    textAlignVertical: "top",
    paddingTop: spacing.sm,
  },
  bannerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: spacing.md,
  },
  bannerText: {
    fontSize: 16,
    color: colors.text,
    marginLeft: spacing.sm,
  },
  gridCard: {
    paddingBottom: spacing.sm,
  },
  gridRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  halfField: {
    width: "48%",
    marginBottom: spacing.sm,
  },
  sectionTitle: {
    ...typography.subtitle,
    marginBottom: spacing.sm,
  },
  selectionRow: {
    marginBottom: spacing.md,
  },
  choice: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: spacing.md,
    paddingVertical: 12,
    marginBottom: spacing.sm,
  },
  choiceActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  choiceText: {
    color: colors.text,
    fontWeight: "600",
  },
  choiceTextActive: {
    color: "#fff",
  },
  tagsWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: spacing.md,
  },
  map: {
    height: 180,
    backgroundColor: "#E0E7D0",
    borderRadius: 12,
    marginBottom: spacing.lg,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing.lg,
  },
  mapText: {
    color: colors.textMuted,
    textAlign: "center",
  },
  submit: {
    backgroundColor: colors.primary,
    borderRadius: radius.pill,
    alignItems: "center",
    paddingVertical: 14,
  },
  submitText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 18,
  },
});
