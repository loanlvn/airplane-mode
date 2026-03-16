import { useEffect, useRef } from "react";
import {
  activateKeepAwakeAsync,
  deactivateKeepAwake,
} from "expo-keep-awake";
import * as Brightness from "expo-brightness";

type ScreenState = "menu" | "display";

const KEEP_AWAKE_TAG = "meal-display-screen";

export function useSleepMode(screen: ScreenState) {
  const previousBrightness = useRef<number | null>(null);
  const keepAwakeEnabled = useRef(false);

  useEffect(() => {
    const enableDisplayMode = async () => {
      try {
        await activateKeepAwakeAsync(KEEP_AWAKE_TAG);
        keepAwakeEnabled.current = true;

        const currentBrightness = await Brightness.getBrightnessAsync();
        previousBrightness.current = currentBrightness;

        await Brightness.setBrightnessAsync(1);
      } catch (error) {
        console.log("Sleep mode enable error:", error);
      }
    };

    const disableDisplayMode = async () => {
      try {
        if (keepAwakeEnabled.current) {
          await deactivateKeepAwake(KEEP_AWAKE_TAG);
          keepAwakeEnabled.current = false;
        }

        if (previousBrightness.current !== null) {
          await Brightness.setBrightnessAsync(previousBrightness.current);
        }
      } catch (error) {
        console.log("Sleep mode disable error:", error);
      }
    };

    if (screen === "display") {
      enableDisplayMode();
    } else {
      disableDisplayMode();
    }

    return () => {
      if (keepAwakeEnabled.current) {
        deactivateKeepAwake(KEEP_AWAKE_TAG).catch(() => {});
        keepAwakeEnabled.current = false;
      }
    };
  }, [screen]);
}