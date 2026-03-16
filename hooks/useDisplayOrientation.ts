import { useEffect } from "react";
import * as ScreenOrientation from "expo-screen-orientation";

type ScreenState = "menu" | "display";

export function useDisplayOrientation(screen: ScreenState) {
  useEffect(() => {
    const updateOrientation = async () => {
      try {
        if (screen === "menu") {
          await ScreenOrientation.lockAsync(
            ScreenOrientation.OrientationLock.PORTRAIT_UP
          );
        } else {
          await ScreenOrientation.lockAsync(
            ScreenOrientation.OrientationLock.LANDSCAPE
          );
        }
      } catch (error) {
        console.log("Orientation error:", error);
      }
    };

    updateOrientation();

    return () => {
      ScreenOrientation.unlockAsync().catch(() => {});
    };
  }, [screen]);
}