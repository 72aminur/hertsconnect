import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Screen from "../components/Screen";
import { colors, radius, spacing } from "../constants/theme";
import { useApp } from "../contexts/AppContext";
import { appAssets } from "../assets";

export default function LandingScreen() {
  const { setRole, setTab, reset } = useApp();

  function continueAs(role) {
    setRole(role);
    setTab("Events");
    reset("MainTabs");
  }

  return (
    <Screen contentContainerStyle={styles.content}>
      <Image source={appAssets.logo} style={styles.logo} resizeMode="contain" />
      <View style={styles.actions}>
        <TouchableOpacity style={styles.button} onPress={() => continueAs("student")}>
          <Text style={styles.buttonText}>Student log in</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => continueAs("staff")}>
          <Text style={styles.buttonText}>Staff login</Text>
        </TouchableOpacity>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  logo: {
    width: 280,
    height: 68,
    marginBottom: 180,
  },
  actions: {
    width: "68%",
  },
  button: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    paddingVertical: 14,
    alignItems: "center",
    marginBottom: spacing.lg,
  },
  buttonText: {
    fontSize: 18,
    color: colors.text,
  },
});
