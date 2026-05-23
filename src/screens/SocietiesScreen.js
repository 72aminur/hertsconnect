import React from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Screen from "../components/Screen";
import BottomTabBar from "../components/BottomTabBar";
import Pill from "../components/Pill";
import SectionCard from "../components/SectionCard";
import { categories, societies } from "../data/mockData";
import { colors, spacing, typography } from "../constants/theme";
import { useApp } from "../contexts/AppContext";

export default function SocietiesScreen() {
  const { navigate } = useApp();
  return (
    <View style={{ flex: 1 }}>
      <Screen>
        <View style={styles.header}>
          <Text style={styles.title}>Societies</Text>
          <TouchableOpacity style={styles.filterChip}>
            <Text style={styles.filterText}>All categories</Text>
          </TouchableOpacity>
        </View>
        {societies.map((society) => (
          <TouchableOpacity key={society.id} activeOpacity={0.9} onPress={() => navigate("SocietyDetail")}>
            <SectionCard style={styles.card}>
              <View style={[styles.thumb, { backgroundColor: society.tone }]} />
              <View style={styles.content}>
                <Text style={styles.cardTitle}>{society.title}</Text>
                <Text style={styles.subtitle}>{society.subtitle}</Text>
                <View style={styles.tags}>
                  {society.categories.map((tag) => {
                    const match = categories.find((item) => item.label === tag);
                    return <Pill key={tag} label={tag} color={match?.color || colors.primarySoft} />;
                  })}
                </View>
              </View>
            </SectionCard>
          </TouchableOpacity>
        ))}
      </Screen>
      <BottomTabBar />
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.md,
  },
  title: {
    ...typography.title,
  },
  filterChip: {
    backgroundColor: colors.primarySoft,
    borderRadius: 14,
    paddingHorizontal: spacing.md,
    paddingVertical: 8,
  },
  filterText: {
    color: colors.text,
    fontWeight: "600",
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
  },
  thumb: {
    width: 140,
    height: 90,
    borderRadius: 12,
  },
  content: {
    flex: 1,
    marginLeft: spacing.md,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.text,
  },
  subtitle: {
    color: colors.textMuted,
    lineHeight: 19,
    marginTop: 4,
  },
  tags: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: spacing.sm,
  },
});
