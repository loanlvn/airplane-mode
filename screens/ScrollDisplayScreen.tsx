import React from "react";
import {
  Animated,
  Dimensions,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { colors } from "../constants/colors";

const { width } = Dimensions.get("window");

type ScrollDisplayScreenProps = {
  translateX: Animated.Value;
  displayEmoji: string;
  displayText: string;
  onBack: () => void;
};

export function ScrollDisplayScreen({
  translateX,
  displayEmoji,
  displayText,
  onBack,
}: ScrollDisplayScreenProps) {
  return (
    <TouchableOpacity
      activeOpacity={1}
      style={styles.displayScreen}
      onPress={onBack}
    >
      <StatusBar hidden />
      <Animated.View
        style={[
          styles.marqueeTrack,
          {
            transform: [{ translateX }],
          },
        ]}
      >
        <Text
          style={styles.scrollingText}
          numberOfLines={1}
          ellipsizeMode="clip"
        >
          {displayEmoji} {displayText}
        </Text>

        <View style={styles.spacer} />

        <Text
          style={styles.scrollingText}
          numberOfLines={1}
          ellipsizeMode="clip"
        >
          {displayEmoji} {displayText}
        </Text>

        <View style={styles.spacer} />

        <Text
          style={styles.scrollingText}
          numberOfLines={1}
          ellipsizeMode="clip"
        >
          {displayEmoji} {displayText}
        </Text>
      </Animated.View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  displayScreen: {
    flex: 1,
    backgroundColor: colors.surface,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 6,
  },
  marqueeTrack: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "nowrap",
  },
  scrollingText: {
    color: colors.white,
    fontSize: 140,
    fontWeight: "900",
    letterSpacing: 4,
    lineHeight: 150,
    flexShrink: 0,
  },
  spacer: {
    width: width * 1.2,
  },
});