import React from "react";
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import Screen from "../components/Screen";
import Header from "../components/Header";
import Pill from "../components/Pill";
import SectionCard from "../components/SectionCard";
import SocialGroupCard from "../components/SocialGroupCard";
import { colors, radius, spacing, typography } from "../constants/theme";
import { useApp } from "../contexts/AppContext";
import { categories } from "../data/mockData";
import { appAssets } from "../assets";

export default function EventDetailScreen() {
  const {
    getEventById,
    openChat,
    selectedEventId,
    toggleJoinedEvent,
    toggleSavedEvent,
    updateTicketQuantity,
  } = useApp();
  const event = getEventById(selectedEventId);
  const totalLabel = `£${event.ticketTotal.toFixed(2)}`;
  const imageSource = event.assetKey ? appAssets[event.assetKey] : null;

  return (
    <Screen>
      <Header
        useLogo
        rightIcon={event.isSaved ? "bookmark" : "bookmark-outline"}
        onRightPress={() => toggleSavedEvent(event.id)}
      />
      {imageSource ? (
        <Image source={imageSource} style={styles.hero} resizeMode="cover" />
      ) : (
        <View style={[styles.hero, { backgroundColor: event.heroTone }]}>
          <Text style={styles.heroText}>{event.heroLabel}</Text>
        </View>
      )}
      <View style={styles.statusRow}>
        <View style={styles.statusBadge}>
          <Text style={styles.statusBadgeText}>{event.category}</Text>
        </View>
        <Text style={styles.statusHint}>
          {event.isJoined ? "You are going to this event" : "Save or join to keep track of this event"}
        </Text>
      </View>
      <View style={styles.titleRow}>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>{event.title}</Text>
          <Text style={styles.access}>{event.access}</Text>
        </View>
        <TouchableOpacity
          style={[styles.joinButton, event.isJoined && styles.joinButtonGreen]}
          onPress={() => toggleJoinedEvent(event.id)}
        >
          <Ionicons
            name={event.isJoined ? "checkmark-circle-outline" : "add-circle-outline"}
            size={20}
            color={event.isJoined ? "#1E5D20" : "#fff"}
          />
          <Text style={[styles.joinText, event.isJoined && { color: "#1E5D20" }]}>
            {event.isJoined ? "Joined" : "Join"}
          </Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.host}>Hosted by: {event.host}</Text>
      <View style={styles.metaRow}>
        <View style={styles.metaItem}>
          <Ionicons name="calendar-outline" size={22} color={colors.text} />
          <Text style={styles.metaText}>{event.date}</Text>
        </View>
        <View style={styles.metaItem}>
          <Ionicons name="time-outline" size={22} color={colors.text} />
          <Text style={styles.metaText}>{event.time}</Text>
        </View>
      </View>
      <View style={styles.metaItem}>
        <Ionicons name="location-outline" size={22} color={colors.text} />
        <Text style={[styles.metaText, styles.link]}>{event.location}</Text>
      </View>
      <Text style={styles.sectionTitle}>Details</Text>
      <SectionCard>
        <View style={styles.tagRow}>
          {event.tags.map((tag) => {
            const match = categories.find((item) => item.label === tag);
            return <Pill key={tag} label={tag} color={match?.color || colors.primarySoft} />;
          })}
        </View>
        <Text style={styles.detailText}>{event.detail} <Text style={styles.seeMore}>See More</Text></Text>
      </SectionCard>
      <View style={styles.communityHeader}>
        <View>
          <Text style={styles.sectionTitle}>Community</Text>
          <Text style={styles.attendees}>{event.attendees}</Text>
        </View>
        <TouchableOpacity style={styles.chatButton} onPress={() => openChat(event.id)}>
          <MaterialCommunityIcons name="message-text-outline" size={18} color="#fff" />
          <Text style={styles.chatButtonText}>{event.chatLabel}</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.subHeading}>Social groups</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: spacing.lg }}>
        {event.socialGroups.map((group) => (
          <SocialGroupCard key={group.id} item={group} />
        ))}
      </ScrollView>
      {event.ticketRows.length ? (
        <>
          <Text style={styles.sectionTitle}>Ticket</Text>
          <SectionCard>
            {event.ticketRows.map((row) => (
            <View key={row.label} style={styles.ticketRow}>
                <Text style={styles.ticketLabel}>{row.label}</Text>
                <Text style={styles.ticketPrice}>{row.price}</Text>
                <View style={styles.counter}>
                  <TouchableOpacity onPress={() => updateTicketQuantity(event.id, row.label, -1)}>
                    <Ionicons name="remove" size={16} color={colors.text} />
                  </TouchableOpacity>
                  <Text style={styles.counterText}>{row.count}</Text>
                  <TouchableOpacity onPress={() => updateTicketQuantity(event.id, row.label, 1)}>
                    <Ionicons name="add" size={16} color={colors.text} />
                  </TouchableOpacity>
                </View>
              </View>
            ))}
            <View style={styles.totalRow}>
              <Text style={styles.ticketLabel}>Total</Text>
              <Text style={styles.totalValue}>{totalLabel}</Text>
              <TouchableOpacity style={styles.buyButton}>
                <Text style={styles.buyText}>Buy</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.ticketNote}>
              Adjust quantities to preview the cost before checkout.
            </Text>
          </SectionCard>
        </>
      ) : null}
      <Text style={styles.sectionTitle}>Map</Text>
      <View style={styles.map}>
        <Text style={styles.mapText}>Map placeholder</Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    height: 194,
    borderRadius: radius.lg,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.md,
    shadowColor: colors.shadowStrong,
    shadowOpacity: 0.16,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 10 },
  },
  heroText: {
    color: "#fff",
    fontWeight: "900",
    fontSize: 34,
    textAlign: "center",
    paddingHorizontal: spacing.md,
  },
  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: spacing.sm,
  },
  statusBadge: {
    backgroundColor: colors.primarySoft,
    borderRadius: radius.pill,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 10,
  },
  statusBadgeText: {
    color: colors.primaryDark,
    fontWeight: "800",
    fontSize: 12,
  },
  statusHint: {
    flex: 1,
    color: colors.textMuted,
    fontSize: 13,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },
  title: {
    ...typography.title,
    fontSize: 24,
  },
  access: {
    color: colors.text,
    textDecorationLine: "underline",
    marginTop: 4,
  },
  joinButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
  },
  joinButtonGreen: {
    backgroundColor: colors.success,
  },
  joinText: {
    color: "#fff",
    fontWeight: "700",
    marginLeft: 4,
  },
  host: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.text,
    marginBottom: spacing.sm,
  },
  metaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: spacing.sm,
  },
  metaText: {
    marginLeft: spacing.sm,
    color: colors.text,
    fontSize: 16,
  },
  link: {
    textDecorationLine: "underline",
  },
  sectionTitle: {
    ...typography.title,
    fontSize: 20,
    marginBottom: spacing.sm,
  },
  tagRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: spacing.sm,
  },
  detailText: {
    color: colors.text,
    lineHeight: 23,
  },
  seeMore: {
    fontWeight: "700",
  },
  communityHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.sm,
  },
  attendees: {
    color: colors.text,
    fontSize: 16,
  },
  chatButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
  },
  chatButtonText: {
    color: "#fff",
    marginLeft: 6,
    fontWeight: "700",
  },
  subHeading: {
    color: colors.textMuted,
    fontSize: 16,
    marginBottom: spacing.sm,
  },
  ticketRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: spacing.sm,
  },
  ticketLabel: {
    flex: 1,
    color: colors.text,
    fontSize: 16,
  },
  ticketPrice: {
    width: 80,
    color: colors.text,
    fontWeight: "700",
  },
  counter: {
    backgroundColor: colors.background,
    borderRadius: 12,
    paddingHorizontal: spacing.sm,
    paddingVertical: 8,
    minWidth: 76,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  counterText: {
    fontWeight: "700",
    color: colors.text,
  },
  totalRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: spacing.md,
  },
  ticketNote: {
    color: colors.textMuted,
    marginTop: spacing.sm,
    fontSize: 13,
  },
  totalValue: {
    width: 80,
    fontSize: 18,
    fontWeight: "700",
    color: colors.text,
  },
  buyButton: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  buyText: {
    color: "#fff",
    fontWeight: "700",
  },
  map: {
    height: 260,
    borderRadius: radius.md,
    backgroundColor: "#E0E7D0",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: colors.border,
  },
  mapText: {
    color: colors.textMuted,
    fontSize: 16,
  },
});
