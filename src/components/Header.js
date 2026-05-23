import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, spacing, typography } from "../constants/theme";
import { useApp } from "../contexts/AppContext";
import { appAssets } from "../assets";

export default function Header({
  title,
  centered = true,
  rightIcon,
  onRightPress,
  showBack = true,
  useLogo = false,
}) {
  const { goBack } = useApp();

  return (
    <View style={styles.row}>
      <View style={styles.side}>
        {showBack ? (
          <TouchableOpacity onPress={goBack} hitSlop={10}>
            <Ionicons name="arrow-back" size={30} color={colors.dark} />
          </TouchableOpacity>
        ) : null}
      </View>
      {useLogo ? (
        <View style={styles.logoWrap}>
          <Image source={appAssets.logo} style={styles.logo} resizeMode="contain" />
        </View>
      ) : (
        <Text style={[styles.title, centered ? styles.centered : null]}>{title}</Text>
      )}
      <View style={[styles.side, styles.right]}>
        {rightIcon ? (
          <TouchableOpacity onPress={onRightPress} hitSlop={10}>
            <Ionicons name={rightIcon} size={28} color={colors.text} />
          </TouchableOpacity>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: spacing.lg,
  },
  side: {
    width: 40,
    justifyContent: "center",
  },
  right: {
    alignItems: "flex-end",
  },
  title: {
    flex: 1,
    ...typography.title,
  },
  logoWrap: {
    flex: 1,
    alignItems: "center",
  },
  logo: {
    width: 168,
    height: 34,
  },
  centered: {
    textAlign: "center",
  },
});
