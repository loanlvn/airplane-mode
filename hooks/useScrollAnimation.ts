import { useEffect, useRef } from "react";
import { Animated, Easing, Dimensions } from "react-native";

const { width } = Dimensions.get("window");

export function useScrollAnimation(
  displayText: string,
  screen: "menu" | "display",
  displayMode: "scroll" | "sleep"
) {
  const translateX = useRef(new Animated.Value(width)).current;

  useEffect(() => {
    if (screen !== "display" || displayMode !== "scroll") return;

    translateX.stopAnimation();
    translateX.setValue(width);

    const textLengthFactor = Math.max(displayText.length, 8);
    const duration = Math.min(Math.max(textLengthFactor * 650, 12000), 45000);

    const animation = Animated.loop(
      Animated.timing(translateX, {
        toValue: -(width * 1.8),
        duration,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    );

    animation.start();

    return () => {
      animation.stop();
    };
  }, [displayText, screen, displayMode, translateX]);

  return translateX;
}