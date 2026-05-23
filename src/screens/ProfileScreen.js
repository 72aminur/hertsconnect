import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Screen from "../components/Screen";
import BottomTabBar from "../components/BottomTabBar";
import ProfileAccordion from "../components/ProfileAccordion";
import { colors, radius, spacing } from "../constants/theme";
import { useApp } from "../contexts/AppContext";
import { profileSections } from "../data/mockData";

export default function ProfileScreen() {
  const { navigate, profileAccordionState, reset, role, savedEventIds, setRole, toggleProfileAccordion } = useApp();
  const accordionState = profileAccordionState || {
    account: true,
    settings: true,
    help: true,
  };

  function onItemPress(item) {
    const routes = {
      "Personal Data": "PersonalData",
      Events: "EventsList",
      "My Events": "MyEvents",
      Saved: "Saved",
      Notifications: "Notifications",
      Payment: "PaymentMethod",
    };

    if (routes[item]) {
      navigate(routes[item]);
    }
  }

  const accountItems = role === "staff" ? profileSections.staffAccount : profileSections.studentAccount;

  return (
    <View style={{ flex: 1 }}>
      <Screen>
        <View style={styles.hero}>
          <View style={styles.topActions}>
            {role === "staff" ? (
              <TouchableOpacity style={styles.smallButton} onPress={() => navigate("AddEvent")}>
                <Ionicons name="add" size={18} color={colors.primary} />
                <Text style={styles.smallButtonText}>Create</Text>
              </TouchableOpacity>
            ) : (
              <View />
            )}
            <TouchableOpacity
              style={styles.smallButton}
              onPress={() => setRole(role === "staff" ? "student" : "staff")}
            >
              <Ionicons name="create-outline" size={18} color={colors.primary} />
              <Text style={styles.smallButtonText}>
                {role === "staff" ? "Student view" : "Staff view"}
              </Text>
            </TouchableOpacity>
          </View>
          <View style={styles.avatar}>
            <Ionicons name="person-outline" size={90} color="#fff" />
          </View>
          <Text style={styles.name}>Jhon Doe</Text>
          <Text style={styles.role}>{role === "staff" ? "Society Admin" : "Student"}</Text>
          <Text style={styles.meta}>{savedEventIds.length} saved events</Text>
          <TouchableOpacity style={styles.logout} onPress={() => reset("Landing")}>
            <Ionicons name="log-out-outline" size={20} color={colors.primary} />
            <Text style={styles.logoutText}>Log out</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.identityCard}>
          <Text style={styles.identityTitle}>Your space</Text>
          <Text style={styles.identityBody}>
            Manage your activity, keep track of saved events, and switch between student and staff views.
          </Text>
        </View>

        <ProfileAccordion
          title="Account"
          items={accountItems}
          expanded={accordionState.account}
          onItemPress={(item) => (item === "__toggle__" ? toggleProfileAccordion("account") : onItemPress(item))}
        />
        <ProfileAccordion
          title={role === "student" ? "Settings and privacy" : "Settings"}
          items={profileSections.settings}
          expanded={accordionState.settings}
          onItemPress={(item) => (item === "__toggle__" ? toggleProfileAccordion("settings") : onItemPress(item))}
        />
        <ProfileAccordion
          title="Help and support"
          items={profileSections.help}
          expanded={accordionState.help}
          onItemPress={(item) => (item === "__toggle__" ? toggleProfileAccordion("help") : onItemPress(item))}
        />
      </Screen>
      <BottomTabBar />
    </View>
  );
}

const styles = StyleSheet.create({
  hero: {
    backgroundColor: colors.primary,
    marginHorizontal: -spacing.md,
    marginTop: -spacing.md,
    padding: spacing.md,
    paddingBottom: spacing.xl,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    marginBottom: spacing.lg,
  },
  topActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: spacing.md,
  },
  smallButton: {
    backgroundColor: colors.surface,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    flexDirection: "row",
    alignItems: "center",
  },
  smallButtonText: {
    color: colors.primary,
    fontWeight: "700",
    marginLeft: 6,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
  },
  name: {
    fontSize: 30,
    fontWeight: "900",
    color: "#000",
    textAlign: "center",
    marginTop: spacing.md,
  },
  role: {
    fontSize: 18,
    color: "#fff",
    textAlign: "center",
    marginTop: 4,
  },
  meta: {
    color: "#EDEBFF",
    textAlign: "center",
    marginTop: 6,
  },
  logout: {
    backgroundColor: colors.surface,
    alignSelf: "center",
    marginTop: spacing.md,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    flexDirection: "row",
    alignItems: "center",
  },
  logoutText: {
    color: colors.primary,
    fontWeight: "700",
    marginLeft: 6,
  },
  identityCard: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  identityTitle: {
    color: colors.text,
    fontSize: 20,
    fontWeight: "800",
    marginBottom: 6,
  },
  identityBody: {
    color: colors.textMuted,
    lineHeight: 21,
  },
});
