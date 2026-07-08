"use client";

import { useCallback, useEffect } from "react";
import { useLocalStorage } from "./useLocalStorage";
import { STORAGE_KEYS } from "@/lib/storage";
import { defaultSettings } from "@/lib/sample-data";
import { UserSettings } from "@/lib/types";

export function useSettings() {
  const [settings, setSettings, hydrated] = useLocalStorage<UserSettings>(
    STORAGE_KEYS.settings,
    defaultSettings
  );

  useEffect(() => {
    if (!hydrated) return;
    const root = document.documentElement;
    const mode =
      settings.theme === "system"
        ? window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light"
        : settings.theme;
    root.classList.toggle("dark", mode === "dark");
  }, [settings.theme, hydrated]);

  const updateSettings = useCallback(
    (patch: Partial<UserSettings>) => setSettings((prev) => ({ ...prev, ...patch })),
    [setSettings]
  );

  return { settings, updateSettings, hydrated };
}
