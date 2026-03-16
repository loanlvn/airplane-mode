import React from "react";
import { colors } from "../constants/colors";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
  TextStyle,
  ViewStyle,
} from "react-native";

type ModeSwitchButtonProps = TouchableOpacityProps & {
  label: string;
  isActive?: boolean;
  style?: ViewStyle | ViewStyle[];
  textStyle?: TextStyle | TextStyle[];
};

export function ModeSwitchButton({
  label,
  isActive = false,
  style,
  textStyle,
  ...touchableProps
}: ModeSwitchButtonProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      style={[styles.button, isActive && styles.buttonActive, style]}
      {...touchableProps}
    >
      <Text
        style={[styles.buttonText, isActive && styles.buttonTextActive, textStyle]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    flex: 1,
    backgroundColor: colors.surfaceDark,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
  },
  buttonActive: {
    backgroundColor: colors.textPrimary,
    borderColor: colors.textPrimary,
  },
  buttonText: {
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: "800",
  },
  buttonTextActive: {
    color: colors.textDark,
  },
});