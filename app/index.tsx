import React, { useState } from "react";

import { useDisplayText } from "../hooks/useDisplayText";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { useDisplayOrientation } from "../hooks/useDisplayOrientation";
import { useSleepMode } from "../hooks/useSleepMode";

import { MenuScreen } from "../screens/MenuScreen";
import { SleepDisplayScreen } from "../screens/SleepDisplayScreen";
import { ScrollDisplayScreen } from "../screens/ScrollDisplayScreen";
import type { MealMode } from "../types/app";

type ScreenState = "menu" | "display";
type DisplayMode = "scroll" | "sleep";

export default function HomeScreen() {
  const [screen, setScreen] = useState<ScreenState>("menu");
  const [displayMode, setDisplayMode] = useState<DisplayMode>("scroll");
  const [selectedMode, setSelectedMode] = useState<MealMode>("beef");
  const [customText, setCustomText] = useState("write anything you want...");

  const { displayText, displayEmoji } = useDisplayText(
    selectedMode,
    customText
  );

  const translateX = useScrollAnimation(displayText, screen, displayMode);

  useDisplayOrientation(screen);
  useSleepMode(screen);

  const handleSelectMode = (mode: MealMode) => {
    setSelectedMode(mode);
    setScreen("display");
  };

  const handleBackToMenu = () => {
    setScreen("menu");
  };

  if (screen === "menu") {
    return (
      <MenuScreen
        displayMode={displayMode}
        setDisplayMode={setDisplayMode}
        customText={customText}
        setCustomText={setCustomText}
        onSelectMode={handleSelectMode}
      />
    );
  }

  if (displayMode === "sleep") {
    return (
      <SleepDisplayScreen
        displayEmoji={displayEmoji}
        displayText={displayText}
        onBack={handleBackToMenu}
      />
    );
  }

  return (
    <ScrollDisplayScreen
      translateX={translateX}
      displayEmoji={displayEmoji}
      displayText={displayText}
      onBack={handleBackToMenu}
    />
  );
}