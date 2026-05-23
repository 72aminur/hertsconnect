import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { colors, spacing } from "../constants/theme";
import { useApp } from "../contexts/AppContext";

const tabs = [
  { name: "Events", icon: "calendar-heart-outline", type: "material" },
  { name: "Society", icon: "people-outline", type: "ion" },
  { name: "Chats", icon: "chatbox-ellipses-outline", type: "ion" },
  { name: "UserProfile", icon: "person-outline", type: "ion", label: "User Profile" },
];

export default function BottomTabBar() {
  const { tab, setTab, reset } = useApp();

  return (
    <View style={styles.bar}>
      {tabs.map((item) => {
        const active = tab === item.name;
        const label = item.label || item.name;
        return (
          <TouchableOpacity
            key={item.name}
            style={styles.item}
            onPress={() => {
              setTab(item.name);
              reset("MainTabs");
            }}
          >
            {item.type === "material" ? (
              <MaterialCommunityIcons
                name={item.icon}
                size={24}
                color={active ? colors.primary : colors.text}
              />
            ) : (
              <Ionicons name={item.icon} size={24} color={active ? colors.primary : colors.text} />
            )}
            <Text style={[styles.label, active && styles.labelActive]}>{label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "#F6F5FF",
    borderTopWidth: 1,
    borderColor: colors.border,
    paddingVertical: spacing.sm,
  },
  item: {
    alignItems: "center",
    justifyContent: "center",
    minWidth: 70,
  },
  label: {
    marginTop: 4,
    fontSize: 11,
    color: colors.text,
    fontWeight: "600",
  },
  labelActive: {
    color: colors.primary,
  },
});
