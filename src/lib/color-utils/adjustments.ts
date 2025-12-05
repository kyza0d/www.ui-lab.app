import type { OklchColor } from './types';

export function adjustLightness(oklch: OklchColor, amount: number): OklchColor {
  return {
    ...oklch,
    l: Math.max(0, Math.min(1, oklch.l + amount)),
  };
}

export function adjustChroma(oklch: OklchColor, amount: number): OklchColor {
  return {
    ...oklch,
    c: Math.max(0, oklch.c + amount),
  };
}

export function rotateHue(oklch: OklchColor, degrees: number): OklchColor {
  let newHue = oklch.h + degrees;
  while (newHue < 0) newHue += 360;
  while (newHue >= 360) newHue -= 360;

  return {
    ...oklch,
    h: newHue,
  };
}

export function getBrightness(oklch: OklchColor): number {
  return oklch.l;
}

export function isDark(oklch: OklchColor): boolean {
  return oklch.l < 0.5;
}

export function isLight(oklch: OklchColor): boolean {
  return oklch.l >= 0.5;
}

export function normalizeColorLightness(color: OklchColor, targetLightness: number): OklchColor {
  return {
    l: Math.max(0.01, Math.min(0.99, targetLightness)),
    c: color.c,
    h: color.h,
  };
}
