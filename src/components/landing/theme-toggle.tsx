"use client";
import { useEffect, useState } from "react";
import { themes } from "@/constants/themes";
import { generateThemePalettes, paletteToCssVars } from "@/lib/color-utils";
import { cachePalette } from "@/lib/palette-cache";
import { type SimpleThemeColors } from "@/constants/themes";
import { Icon } from "@iconify/react";
import { useHeader } from "@/lib/header-context";

export const LandingThemeToggle = () => {
  const { currentThemeMode, setCurrentThemeMode, currentThemeColors, setCurrentThemeColors, isThemeInitialized } = useHeader();

  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  // Apply initial theme when context is initialized
  useEffect(() => {
    if (isThemeInitialized && currentThemeColors) {
      applyTheme(currentThemeColors, currentThemeMode);
    }
  }, [isThemeInitialized]);

  const applyTheme = (colors: SimpleThemeColors, mode: "light" | "dark") => {
    // Generate complete color palettes
    const palettes = generateThemePalettes(
      colors.background,
      colors.foreground,
      colors.accent,
      mode
    );

    // Convert palettes to CSS variables
    const bgVars = paletteToCssVars("background", palettes.background);
    const fgVars = paletteToCssVars("foreground", palettes.foreground);
    const accentVars = paletteToCssVars("accent", palettes.accent);

    const allColorVars = { ...bgVars, ...fgVars, ...accentVars };

    // Apply CSS variables
    Object.entries(allColorVars).forEach(([varName, value]) => {
      document.documentElement.style.setProperty(varName, value);
    });

    // Cache the palette for instant load on refresh
    cachePalette(colors, allColorVars, mode);

    // Set data-theme attribute for CSS
    document.documentElement.setAttribute("data-theme", mode);
  };

  const toggleTheme = () => {
    const nextMode = currentThemeMode === "light" ? "dark" : "light";
    // Use current colors (from cache via context), fallback to defaults
    const colors = currentThemeColors || themes["Vitesse"][nextMode];

    setCurrentThemeMode(nextMode);
    setCurrentThemeColors(colors);
    applyTheme(colors, nextMode);
  };

  if (!isClient) {
    return (
      <button
        className="z-[250] cursor-pointer mr-4 lg:mr-0 ml-0 lg:ml-8 bg rounded-xl hover:bg-theme-border/30 p-2"
        aria-label="Switch theme"
      >
        <Icon icon="fa7-solid:moon" />
      </button>
    );
  }

  const nextMode = currentThemeMode === "light" ? "dark" : "light";

  return (
    <button
      onClick={toggleTheme}
      className="z-[250] cursor-pointer mr-4 lg:mr-0 ml-0 lg:ml-8 bg rounded-xl hover:bg-theme-border/30 p-2"
      aria-label={`Switch to ${nextMode} theme`}
      title={`Current: ${currentThemeMode} → Next: ${nextMode}`}
    >
      {currentThemeMode === "light" ? (
        <Icon icon="fa7-solid:moon" />
      ) : (
        <Icon icon="fa7-solid:sun" />
      )}
    </button>
  );
};
