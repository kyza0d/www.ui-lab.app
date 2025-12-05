import type { ShadeScale, ThemeMode } from './types';

const LIGHTNESS_SCALE_DARK: Record<ShadeScale, number> = {
  50: 0.980,
  100: 0.950,
  200: 0.900,
  300: 0.840,
  400: 0.650,
  500: 0.500,
  600: 0.320,
  700: 0.260,
  800: 0.230,
  900: 0.210,
  950: 0.180,
};

const LIGHTNESS_SCALE_LIGHT: Record<ShadeScale, number> = {
  50: 0.160,
  100: 0.290,
  200: 0.310,
  300: 0.420,
  400: 0.550,
  500: 0.600,
  600: 0.880,
  700: 0.900,
  800: 0.940,
  900: 0.960,
  950: 0.980,
};

const LIGHTNESS_SCALE_SEMANTIC: Record<ShadeScale, number> = {
  50: 0.950,
  100: 0.880,
  200: 0.800,
  300: 0.720,
  400: 0.650,
  500: 0.550,
  600: 0.460,
  700: 0.380,
  800: 0.290,
  900: 0.200,
  950: 0.120,
};

const LIGHTNESS_SCALE_ACCENT_DARK: Record<ShadeScale, number> = {
  50: 0.995,
  100: 0.970,
  200: 0.920,
  300: 0.840,
  400: 0.650,
  500: 0.500,
  600: 0.320,
  700: 0.260,
  800: 0.230,
  900: 0.210,
  950: 0.180,
};

export const SHADE_TO_NORMALIZED_MAP: Record<ShadeScale, number> = {
  50: 0.0,
  100: 0.1,
  200: 0.2,
  300: 0.3,
  400: 0.4,
  500: 0.5,
  600: 0.6,
  700: 0.7,
  800: 0.8,
  900: 0.9,
  950: 1.0,
};

export function getLightnessScale(mode: ThemeMode): Record<ShadeScale, number> {
  return mode === 'light' ? LIGHTNESS_SCALE_LIGHT : LIGHTNESS_SCALE_DARK;
}

export function getSemanticLightnessScale(): Record<ShadeScale, number> {
  return LIGHTNESS_SCALE_SEMANTIC;
}

export function getAccentLightnessScale(): Record<ShadeScale, number> {
  return LIGHTNESS_SCALE_ACCENT_DARK;
}

export function getAdjustedLightnessScale(
  mode: ThemeMode = 'dark',
  lightnessShift: number = 0
): Record<ShadeScale, number> {
  const baseScale = getLightnessScale(mode);
  const shades: ShadeScale[] = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
  const adjusted: Partial<Record<ShadeScale, number>> = {};

  for (const shade of shades) {
    const value = baseScale[shade] + lightnessShift;
    adjusted[shade] = Math.max(0.01, Math.min(0.99, value));
  }

  return adjusted as Record<ShadeScale, number>;
}
