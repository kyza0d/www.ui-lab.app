import { type OklchColor, type ShadeScale } from '@/lib/color-utils';

export const DEFAULT_THEME_NAME = "Vitesse";
export const DEFAULT_THEME_VARIANT = "light";

export interface SimpleThemeColors {
  background: OklchColor;
  foreground: OklchColor;
  accent: OklchColor;
  backgroundShade?: ShadeScale;
  foregroundShade?: ShadeScale;
  accentShade?: ShadeScale;
}

export type ThemeColors = SimpleThemeColors

export function isSimpleTheme(colors: ThemeColors): colors is SimpleThemeColors {
  return 'background' in colors;
}

export interface ThemeVariants {
  light: ThemeColors;
  dark: ThemeColors;
}

export const PRESET_THEMES = new Set(["Vitesse"]);

export const themes: Record<string, ThemeVariants> = {
  "Vitesse": {
    light: {
      // #FFFFFF background, #999999 foreground
      background: { l: 1, c: 0, h: 0 },
      backgroundShade: 950,
      foreground: { l: 0.6, c: 0, h: 0 },
      foregroundShade: 300,
      accent: { l: 0.6, c: 0, h: 0 },
      accentShade: 500,
    },
    dark: {
      // #121212 background, #666666 foreground
      background: { l: 0.071, c: 0, h: 0 },
      backgroundShade: 900,
      foreground: { l: 0.4, c: 0, h: 0 },
      foregroundShade: 100,
      accent: { l: 0.4, c: 0, h: 0 },
      accentShade: 500,
    },
  },
};

export function isPresetTheme(themeName: string): boolean {
  return PRESET_THEMES.has(themeName);
}

export function isCustomTheme(themeName: string): boolean {
  return !isPresetTheme(themeName);
}
