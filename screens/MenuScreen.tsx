import React from "react";
import { SafeAreaView, StatusBar, StyleSheet, Text, View, 
    KeyboardAvoidingView, Platform } from "react-native";
import { colors } from "../constants/colors";
import type { MealMode } from "../constants/MealOptions";
import { MealButton } from "../components/MealButton";
import { ModeSwitchButton } from "../components/ModeSwitchButton";
import { CustomTextField } from "../components/CustomTextField";
import { UpgradeCard } from "../components/UpgradeCard";

type DisplayMode = "scroll" | "sleep";

type MenuScreenProps = {
  displayMode: DisplayMode;
  setDisplayMode: (mode: DisplayMode) => void;
  customText: string;
  setCustomText: (text: string) => void;
  onSelectMode: (mode: MealMode) => void;
};

export function MenuScreen({
  displayMode,
  setDisplayMode,
  customText,
  setCustomText,
  onSelectMode,
}: MenuScreenProps) {
  return (
    <SafeAreaView style={styles.menuContainer}>
  <KeyboardAvoidingView
    style={{ flex: 1 }}
    behavior={Platform.OS === "ios" ? "padding" : "height"}
  >
      <StatusBar hidden />
      <View style={styles.menuContent}>
        <Text style={styles.menuTitle}>Airplane mode</Text>
        <Text style={styles.menuSubtitle}>choose meal + display mode</Text>

        <View style={styles.modeSwitcher}>
          <ModeSwitchButton
            label="SCROLL"
            isActive={displayMode === "scroll"}
            onPress={() => setDisplayMode("scroll")}
          />

          <ModeSwitchButton
            label="SLEEP"
            isActive={displayMode === "sleep"}
            onPress={() => setDisplayMode("sleep")}
          />
        </View>

        <MealButton
          label="BEEF"
          emoji="🥩"
          onPress={() => onSelectMode("beef")}
        />

        <MealButton
          label="CHICKEN"
          emoji="🍗"
          onPress={() => onSelectMode("chicken")}
        />

        <MealButton
          label="VEGETARIAN"
          emoji="🥗"
          onPress={() => onSelectMode("vegetarian")}
        />

        <MealButton
          label="FISH"
          emoji="🐟"
          onPress={() => onSelectMode("fish")}
        />

        <MealButton
          label="HALAL"
          emoji="🍽️"
          onPress={() => onSelectMode("halal")}
        />

        <View style={styles.customBlock}>
          <CustomTextField value={customText} onChangeText={setCustomText} />

          <MealButton
            label="CUSTOM TEXT"
            emoji="💬"
            style={styles.launchButton}
            textStyle={styles.launchButtonText}
            onPress={() => onSelectMode("custom")}
          />
        </View>

        <UpgradeCard title="First Class" subtitle="coming soon" emoji="✈️" />
      </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  menuContainer: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  menuContent: {
    flex: 1,
    justifyContent: "center",
  },
  menuTitle: {
    color: colors.textPrimary,
    fontSize: 34,
    fontWeight: "800",
    textTransform: "uppercase",
    textAlign: "center",
    marginBottom: 8,
  },
  menuSubtitle: {
    color: colors.textMuted,
    fontSize: 16,
    textAlign: "center",
    marginBottom: 24,
  },
  modeSwitcher: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 20,
  },
  customBlock: {
    marginTop: 10,
  },
  launchButton: {
    backgroundColor: colors.textPrimary,
    borderColor: colors.textPrimary,
  },
  launchButtonText: {
    color: colors.textDark,
  },
});
