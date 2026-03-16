import { MEAL_OPTIONS, MealMode } from "../constants/MealOptions";

export function useDisplayText(selectedMode: MealMode, customText: string) {
  const displayText =
    selectedMode === "custom"
      ? customText.replace(/[\r\n]+/g, " ").trim() ||
        "WRITE ANYTHING YOU WANT..."
      : MEAL_OPTIONS[selectedMode].label;

  const displayEmoji =
    selectedMode === "custom"
      ? "💬"
      : MEAL_OPTIONS[selectedMode].emoji;

  return { displayText, displayEmoji };
}