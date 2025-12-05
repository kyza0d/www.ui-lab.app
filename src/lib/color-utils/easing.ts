import type { EasingFunction, ShadeScale } from './types';
import { SHADE_TO_NORMALIZED_MAP } from './scales';

/**
 * Predefined easing functions for palette lightness distribution.
 * These functions map normalized shade values (0-1) to easing curves
 * that control how lightness is distributed across the palette.
 */
export const PaletteEasing = {
  /**
   * Linear easing - no transformation (default behavior)
   */
  linear: (t: number): number => t,

  /**
   * Ease-in (quadratic) - shades get lighter more gradually
   */
  easeInQuad: (t: number): number => t * t,

  /**
   * Ease-out (quadratic) - shades get lighter more quickly at first
   */
  easeOutQuad: (t: number): number => 1 - (1 - t) * (1 - t),

  /**
   * Ease-in-out (quadratic) - smooth S-curve
   */
  easeInOutQuad: (t: number): number =>
    t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2,

  /**
   * Exponential ease-out - makes bright shades much brighter
   * Perfect for accent palettes where 50 needs to be very bright
   */
  exponentialBrightness: (t: number): number => {
    if (t < 0.3) {
      return 1 - Math.pow(1 - t, 3) * 0.3;
    }
    return 0.7 + (t - 0.3) / 0.7 * 0.3;
  },

  /**
   * Aggressive brightness boost for accent colors
   * Makes accent-50 exceptionally bright for high contrast
   */
  aggressiveAccent: (t: number): number => {
    if (t < 0.2) {
      return Math.max(0.88, 1 - Math.pow(1 - t / 0.2, 2.5) * 0.12);
    }
    if (t < 0.4) {
      return 0.88 - (t - 0.2) / 0.2 * 0.38;
    }
    return 0.5 + (t - 0.4) / 0.6 * 0.5;
  },

  /**
   * Gentle brightness boost - subtler effect
   */
  gentleBrightness: (t: number): number => {
    if (t < 0.25) {
      return 1 - Math.pow(1 - t / 0.25, 2) * 0.1;
    }
    return 0.9 + (t - 0.25) / 0.75 * 0.1;
  },
};

/**
 * Apply easing function to a lightness scale
 */
export function applyEasingToScale(
  scale: Record<ShadeScale, number>,
  easing?: EasingFunction
): Record<ShadeScale, number> {
  if (!easing) return scale;

  const easedScale: Partial<Record<ShadeScale, number>> = {};
  const shades: ShadeScale[] = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];

  // Get the lightness range from the original scale
  const lightnessValues = shades.map((s) => scale[s]);
  const minLightness = Math.min(...lightnessValues);
  const maxLightness = Math.max(...lightnessValues);
  const lightnessRange = maxLightness - minLightness;

  for (const shade of shades) {
    const normalizedShade = SHADE_TO_NORMALIZED_MAP[shade];
    const originalLightness = scale[shade];

    // Apply easing to normalized position
    const easedNormalized = easing(normalizedShade);

    // Map back to lightness range
    const easedLightness = minLightness + easedNormalized * lightnessRange;

    easedScale[shade] = Math.max(0.01, Math.min(0.99, easedLightness));
  }

  return easedScale as Record<ShadeScale, number>;
}
