import React from "react";
import { colors } from "../constants/colors";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
  StyleProp,
  ViewStyle,
  TextStyle,
} from "react-native";

type MealButtonProps = TouchableOpacityProps & {
  label: string;
  emoji?: string;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
};

export function MealButton({
  label,
  emoji,
  style,
  textStyle,
  ...touchableProps
}: MealButtonProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      style={[styles.button, style]}
      {...touchableProps}
    >
      <Text style={[styles.buttonText, textStyle]}>
        {emoji ? `${emoji} ` : ""}
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.surfaceDark,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: 16,
    paddingHorizontal: 18,
    borderRadius: 16,
    marginBottom: 12,
    alignItems: "center",
  },
  buttonText: {
    color: colors.textPrimary,
    fontSize: 18,
    fontWeight: "800",
    letterSpacing: 1,
  },
});