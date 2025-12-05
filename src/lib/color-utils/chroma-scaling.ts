import type { ChromaScalingFunction } from './types';

/**
 * Chroma scaling functions to control saturation levels at different shades
 */
export const ChromaScaling = {
  /**
   * Linear chroma - no transformation (default behavior)
   */
  linear: (t: number): number => 1.0,

  /**
   * Aggressive desaturation for bright shades
   * Makes accent-50 nearly white by heavily reducing chroma
   * accent-50 gets ~20% chroma, gradually increases through palette
   */
  desaturateBright: (t: number): number => {
    if (t < 0.2) {
      // Shades 50-200: heavily desaturate (20-50% of original chroma)
      return 0.2 + (t / 0.2) * 0.3;
    }
    if (t < 0.5) {
      // Shades 200-500: gradual increase (50-85% of original chroma)
      return 0.5 + ((t - 0.2) / 0.3) * 0.35;
    }
    // Shades 500+: normal to high chroma (85-100% of original chroma)
    return 0.85 + ((t - 0.5) / 0.5) * 0.15;
  },

  /**
   * Gentle desaturation for bright shades
   * More subtle version, makes accent-50 lighter without being washed out
   * accent-50 gets ~50% chroma
   */
  desaturateGentle: (t: number): number => {
    if (t < 0.25) {
      // Shades 50-300: gently reduce chroma (50-70% of original)
      return 0.5 + (t / 0.25) * 0.2;
    }
    // Beyond 300: normal chroma (70-100%)
    return 0.7 + ((t - 0.25) / 0.75) * 0.3;
  },

  /**
   * Moderate desaturation - balance between gentle and aggressive
   * accent-50 gets ~35% chroma
   */
  desaturateModerate: (t: number): number => {
    if (t < 0.2) {
      // Shades 50-200: reduce to 35-60% of original chroma
      return 0.35 + (t / 0.2) * 0.25;
    }
    if (t < 0.5) {
      // Shades 200-500: increase to 60-88% of original chroma
      return 0.6 + ((t - 0.2) / 0.3) * 0.28;
    }
    // Shades 500+: normal to high chroma (88-100%)
    return 0.88 + ((t - 0.5) / 0.5) * 0.12;
  },
};
