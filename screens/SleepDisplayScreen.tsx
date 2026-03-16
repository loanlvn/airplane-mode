import React from "react";
import { colors } from "../constants/colors";
import {
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
} from "react-native";

type SleepDisplayScreenProps = {
  displayEmoji: string;
  displayText: string;
  onBack: () => void;
};

export function SleepDisplayScreen({
  displayEmoji,
  displayText,
  onBack,
}: SleepDisplayScreenProps) {
  return (
    <TouchableOpacity
      activeOpacity={1}
      style={styles.sleepScreen}
      onPress={onBack}
    >
      <StatusBar hidden />
      <Text style={styles.sleepEmoji}>😴</Text>
      <Text style={styles.sleepTopText}>PLEASE DO NOT WAKE ME</Text>
      <Text style={styles.sleepMealText}>
        {displayEmoji} {displayText}
      </Text>
      <Text style={styles.sleepBottomText}>THANK YOU</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  sleepScreen: {
    flex: 1,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  sleepEmoji: {
    fontSize: 90,
    marginBottom: 18,
  },
  sleepTopText: {
    color: colors.white,
    fontSize: 34,
    fontWeight: "900",
    textAlign: "center",
    marginBottom: 24,
    letterSpacing: 1,
  },
  sleepMealText: {
    color: colors.white,
    fontSize: 54,
    fontWeight: "900",
    textAlign: "center",
    marginBottom: 24,
  },
  sleepBottomText: {
    color: colors.textSecondary,
    fontSize: 26,
    fontWeight: "700",
    textAlign: "center",
    letterSpacing: 1,
  },
});