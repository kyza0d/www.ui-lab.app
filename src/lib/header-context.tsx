"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { type SimpleThemeColors } from "@/constants/themes";
import { getCachedPalette } from "./palette-cache";
import { themes } from "@/constants/themes";
import { loadThemePreferences, saveThemePreferences } from "./theme-persistence";

interface HeaderContextType {
  isSettingsPanelOpen: boolean;
  setIsSettingsPanelOpen: (open: boolean) => void;
  currentThemeColors: SimpleThemeColors | null;
  setCurrentThemeColors: (colors: SimpleThemeColors) => void;
  currentThemeMode: "light" | "dark";
  setCurrentThemeMode: (mode: "light" | "dark") => void;
  panelPosition: { x: number; y: number };
  setPanelPosition: (position: { x: number; y: number }) => void;
  isThemeInitialized: boolean;
  // Typography
  baseFontSize: number;
  setBaseFontSize: (size: number) => void;
  // Layout
  radius: number;
  setRadius: (value: number) => void;
  borderWidth: number;
  setBorderWidth: (value: number) => void;
  spacingScale: number;
  setSpacingScale: (value: number) => void;
}

const HeaderContext = createContext<HeaderContextType | undefined>(undefined);

// Helper function to initialize preferences synchronously from localStorage
function initializePreferencesSync() {
  // Only run on client-side
  if (typeof window === 'undefined') {
    return {
      colors: themes["Vitesse"]["dark"],
      mode: "dark" as const,
      baseFontSize: 14,
      radius: 0.5,
      borderWidth: 1,
      spacingScale: 1,
    };
  }

  const savedPrefs = loadThemePreferences();

  if (savedPrefs) {
    return {
      colors: savedPrefs.colors,
      mode: savedPrefs.mode as "light" | "dark",
      baseFontSize: savedPrefs.typography.baseFontSize,
      radius: savedPrefs.layout.radius,
      borderWidth: savedPrefs.layout.borderWidth,
      spacingScale: savedPrefs.layout.spacingScale,
    };
  }

  // Try legacy cache
  const cachedPalette = getCachedPalette();
  if (cachedPalette) {
    return {
      colors: cachedPalette.colors,
      mode: cachedPalette.themeMode as "light" | "dark",
      baseFontSize: 14,
      radius: 0.5,
      borderWidth: 1,
      spacingScale: 1,
    };
  }

  // Defaults
  return {
    colors: themes["Vitesse"]["dark"],
    mode: "dark" as const,
    baseFontSize: 14,
    radius: 0.5,
    borderWidth: 1,
    spacingScale: 1,
  };
}

export function HeaderProvider({ children }: { children: React.ReactNode }) {
  const initialPrefs = initializePreferencesSync();

  const [isSettingsPanelOpen, setIsSettingsPanelOpen] = useState(false);
  const [currentThemeColors, setCurrentThemeColors] = useState<SimpleThemeColors | null>(initialPrefs.colors);
  const [currentThemeMode, setCurrentThemeMode] = useState<"light" | "dark">(initialPrefs.mode);
  const [panelPosition, setPanelPosition] = useState({ x: 20, y: 80 });
  const [isThemeInitialized, setIsThemeInitialized] = useState(false);

  // Typography
  const [baseFontSize, setBaseFontSize] = useState(initialPrefs.baseFontSize);

  // Layout
  const [radius, setRadius] = useState(initialPrefs.radius);
  const [borderWidth, setBorderWidth] = useState(initialPrefs.borderWidth);
  const [spacingScale, setSpacingScale] = useState(initialPrefs.spacingScale);

  // Initialize theme from cache/storage on mount
  useEffect(() => {
    setIsThemeInitialized(true);
  }, []);

  const value: HeaderContextType = {
    isSettingsPanelOpen,
    setIsSettingsPanelOpen,
    currentThemeColors,
    setCurrentThemeColors,
    currentThemeMode,
    setCurrentThemeMode,
    panelPosition,
    setPanelPosition,
    isThemeInitialized,
    baseFontSize,
    setBaseFontSize,
    radius,
    setRadius,
    borderWidth,
    setBorderWidth,
    spacingScale,
    setSpacingScale,
  };

  return (
    <HeaderContext.Provider value={value}>
      {children}
    </HeaderContext.Provider>
  );
}

export function useHeader() {
  const context = useContext(HeaderContext);
  if (context === undefined) {
    throw new Error("useHeader must be used within a HeaderProvider");
  }
  return context;
}
