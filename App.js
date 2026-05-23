import React from "react";
import { SafeAreaView, StatusBar } from "react-native";
import { AppProvider } from "./src/contexts/AppContext";
import AppShell from "./src/screens";
import { colors } from "./src/constants/theme";

export default function App() {
  return (
    <AppProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
        <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
        <AppShell />
      </SafeAreaView>
    </AppProvider>
  );
}
