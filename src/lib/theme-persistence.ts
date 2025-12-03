import { type SimpleThemeColors } from "@/constants/themes";

export interface ThemePreferences {
  colors: SimpleThemeColors;
  typography: {
    fontSizeScale: number;
    fontWeightScale: number;
    typeSizeRatio: number;
  };
  layout: {
    radius: number;
    borderWidth: number;
    spacingScale: number;
  };
  mode: "light" | "dark";
}

const STORAGE_KEY = "theme-preferences";

/**
 * Save theme preferences to localStorage
 */
export function saveThemePreferences(prefs: ThemePreferences): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
  } catch (error) {
    console.warn("Failed to save theme preferences:", error);
  }
}

/**
 * Load theme preferences from localStorage
 */
export function loadThemePreferences(): ThemePreferences | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return null;
    return JSON.parse(stored) as ThemePreferences;
  } catch (error) {
    console.warn("Failed to load theme preferences:", error);
    return null;
  }
}

/**
 * Apply theme preferences to the DOM
 */
export function applyThemePreferences(prefs: ThemePreferences): void {
  const root = document.documentElement;

  // Apply colors
  applyColorsToDom(prefs.colors);

  // Apply typography
  root.style.setProperty("--font-size-scale", `${prefs.typography.fontSizeScale}`);
  root.style.setProperty("--font-weight-scale", `${prefs.typography.fontWeightScale}`);

  // Apply layout
  root.style.setProperty("--radius", `${prefs.layout.radius}rem`);
  root.style.setProperty("--border-width", `${prefs.layout.borderWidth}px`);
  root.style.setProperty("--spacing-scale", `${prefs.layout.spacingScale}`);
}

/**
 * Apply color palette to DOM
 */
function applyColorsToDom(colors: SimpleThemeColors): void {
  // This is already handled by the color-utils applyTheme function
  // but we include it here for completeness
}

/**
 * Clear saved preferences
 */
export function clearThemePreferences(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.warn("Failed to clear theme preferences:", error);
  }
}
