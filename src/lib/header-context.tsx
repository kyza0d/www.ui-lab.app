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
  fontSizeScale: number;
  setFontSizeScale: (scale: number) => void;
  fontWeightScale: number;
  setFontWeightScale: (scale: number) => void;
  typeSizeRatio: number;
  setTypeSizeRatio: (ratio: number) => void;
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
      fontSizeScale: 1,
      fontWeightScale: 1,
      typeSizeRatio: 1.125,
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
      fontSizeScale: savedPrefs.typography.fontSizeScale ?? 1,
      fontWeightScale: savedPrefs.typography.fontWeightScale ?? 1,
      typeSizeRatio: savedPrefs.typography.typeSizeRatio ?? 1.125,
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
      fontSizeScale: 1,
      fontWeightScale: 1,
      typeSizeRatio: 1.125,
      radius: 0.5,
      borderWidth: 1,
      spacingScale: 1,
    };
  }

  // Defaults
  return {
    colors: themes["Vitesse"]["dark"],
    mode: "dark" as const,
    fontSizeScale: 1,
    fontWeightScale: 1,
    typeSizeRatio: 1.125,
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
  const [fontSizeScale, setFontSizeScale] = useState(initialPrefs.fontSizeScale);
  const [fontWeightScale, setFontWeightScale] = useState(initialPrefs.fontWeightScale);
  const [typeSizeRatio, setTypeSizeRatio] = useState(initialPrefs.typeSizeRatio);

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
    fontSizeScale,
    setFontSizeScale,
    fontWeightScale,
    setFontWeightScale,
    typeSizeRatio,
    setTypeSizeRatio,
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
