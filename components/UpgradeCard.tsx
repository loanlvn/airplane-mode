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

type UpgradeCardProps = TouchableOpacityProps & {
  title: string;
  subtitle: string;
  emoji?: string;
  style?: StyleProp<ViewStyle>;
  titleStyle?: StyleProp<TextStyle>;
  subtitleStyle?: StyleProp<TextStyle>;
};

export function UpgradeCard({
  title,
  subtitle,
  emoji,
  style,
  titleStyle,
  subtitleStyle,
  ...touchableProps
}: UpgradeCardProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      style={[styles.card, style]}
      {...touchableProps}
    >
      <Text style={[styles.title, titleStyle]}>
        {emoji ? `${emoji} ` : ""}
        {title}
      </Text>
      <Text style={[styles.subtitle, subtitleStyle]}>{subtitle}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    marginTop: 10,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 18,
    alignItems: "center",
  },
  title: {
    color: colors.white,
    fontSize: 18,
    fontWeight: "800",
    marginBottom: 4,
  },
  subtitle: {
    color: colors.textMutedAlt,
    fontSize: 14,
    fontWeight: "600",
  },
});