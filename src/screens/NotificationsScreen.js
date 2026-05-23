import React from "react";
import { StyleSheet, Switch, Text, View } from "react-native";
import Screen from "../components/Screen";
import Header from "../components/Header";
import SectionCard from "../components/SectionCard";
import { colors, spacing } from "../constants/theme";
import { useApp } from "../contexts/AppContext";

export default function NotificationsScreen() {
  const { notificationSettings, toggleNotificationSetting } = useApp();

  return (
    <Screen>
      <Header title="Notifications" />
      <SectionCard>
        {Object.entries(notificationSettings).map(([label, value]) => (
          <View key={label} style={styles.row}>
            <Text style={styles.text}>{label}</Text>
            <Switch
              value={value}
              onValueChange={() => toggleNotificationSetting(label)}
              thumbColor="#fff"
              trackColor={{ true: colors.primary, false: "#8E8CA8" }}
            />
          </View>
        ))}
      </SectionCard>
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.sm,
  },
  text: {
    fontSize: 17,
    color: colors.text,
    fontWeight: "600",
  },
});
