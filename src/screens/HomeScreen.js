import React from "react";
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Screen from "../components/Screen";
import EventCarouselCard from "../components/EventCarouselCard";
import BottomTabBar from "../components/BottomTabBar";
import { colors, spacing, typography } from "../constants/theme";
import { useApp } from "../contexts/AppContext";
import { homeSections } from "../data/mockData";
import { appAssets } from "../assets";

export default function HomeScreen() {
  const { enrichedEvents, navigate, openEvent, openHomeSection } = useApp();

  return (
    <View style={{ flex: 1 }}>
      <Screen>
        <View style={styles.headerRow}>
          <Image source={appAssets.logo} style={styles.logo} resizeMode="contain" />
          <TouchableOpacity style={styles.filterButton} onPress={() => navigate("EventsList")}>
            <Ionicons name="filter-outline" size={18} color="#fff" />
            <Text style={styles.filterText}>Browse events</Text>
          </TouchableOpacity>
        </View>
        {homeSections.map((section) => (
          <View key={section.title} style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>{section.title}</Text>
              <TouchableOpacity onPress={() => openHomeSection(section.title)}>
                <Text style={styles.viewAll}>View all</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.helper}>Swipe left or right to explore more</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {section.itemIds.map((itemId) => {
                const item = enrichedEvents.find((entry) => entry.id === itemId);
                if (!item) {
                  return null;
                }

                return (
                  <EventCarouselCard
                    key={item.id}
                    item={{ ...item, tone: item.cardTone || item.heroTone, date: item.shortDate }}
                    onPress={() => openEvent(item.id)}
                  />
                );
              })}
            </ScrollView>
          </View>
        ))}
      </Screen>
      <BottomTabBar />
    </View>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.lg,
  },
  logo: {
    width: 168,
    height: 34,
  },
  filterButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.primary,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 20,
    shadowColor: colors.shadowStrong,
    shadowOpacity: 0.14,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
  },
  filterText: {
    color: "#fff",
    fontWeight: "700",
    marginLeft: 6,
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  sectionTitle: {
    ...typography.title,
    fontSize: 21,
  },
  viewAll: {
    color: colors.primary,
    fontWeight: "800",
  },
  helper: {
    color: colors.textSoft,
    fontSize: 12,
    marginBottom: spacing.md,
  },
});
