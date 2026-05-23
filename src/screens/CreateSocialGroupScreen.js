import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Screen from "../components/Screen";
import FormField from "../components/FormField";
import { colors, radius, spacing } from "../constants/theme";
import { useApp } from "../contexts/AppContext";

export default function CreateSocialGroupScreen() {
  const { goBack } = useApp();

  return (
    <Screen contentContainerStyle={styles.content}>
      <View style={styles.modal}>
        <Text style={styles.title}>New social group</Text>
        <Text style={styles.subtitle}>Create a group for people attending this event</Text>
        <FormField label="Group Title:" placeholder="Title" />
        <FormField
          label="Description:"
          placeholder="Tell people what's your activity, plans, who's it for"
          multiline
          height={82}
        />
        <TouchableOpacity style={styles.button} onPress={goBack}>
          <Text style={styles.buttonText}>Create</Text>
        </TouchableOpacity>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    justifyContent: "center",
  },
  modal: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.dark,
    borderRadius: radius.lg,
    padding: spacing.xl,
  },
  title: {
    fontSize: 20,
    fontWeight: "800",
    color: colors.text,
  },
  subtitle: {
    color: colors.dark,
    fontSize: 16,
    marginBottom: spacing.md,
  },
  button: {
    alignSelf: "center",
    backgroundColor: colors.primary,
    borderRadius: radius.pill,
    paddingHorizontal: 56,
    paddingVertical: 10,
    marginTop: spacing.sm,
  },
  buttonText: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "700",
  },
});
