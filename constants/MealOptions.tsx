export type MealMode =
  | "beef"
  | "chicken"
  | "vegetarian"
  | "fish"
  | "halal"
  | "custom";

export type MealOption = {
  label: string;
  emoji: string;
};

export const MEAL_OPTIONS: Record<
  Exclude<MealMode, "custom">,
  MealOption
> = {
  beef: {
    label: "BEEF",
    emoji: "🥩",
  },
  chicken: {
    label: "CHICKEN",
    emoji: "🍗",
  },
  vegetarian: {
    label: "VEGETARIAN",
    emoji: "🥗",
  },
  fish: {
    label: "FISH",
    emoji: "🐟",
  },
  halal: {
    label: "HALAL",
    emoji: "🍽️",
  },
};