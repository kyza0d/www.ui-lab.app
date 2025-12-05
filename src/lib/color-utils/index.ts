// Types
export type {
  OklchColor,
  ShadeScale,
  ColorPalette,
  EasingFunction,
  ChromaScalingFunction,
  PaletteEasingConfig,
  ThemeMode,
  HueRange,
  SemanticColorConfig,
  SemanticColorType,
  SemanticColors,
  SemanticColorPalettes,
  ShikiTheme,
} from './types';

// Conversions
export { hexToOklch, oklchToHex, oklchToCss, cssToOklch } from './conversions';

// Adjustments
export {
  adjustLightness,
  adjustChroma,
  rotateHue,
  getBrightness,
  isDark,
  isLight,
  normalizeColorLightness,
} from './adjustments';

// Scales
export {
  SHADE_TO_NORMALIZED_MAP,
  getLightnessScale,
  getSemanticLightnessScale,
  getAccentLightnessScale,
  getAdjustedLightnessScale,
} from './scales';

// Easing
export { PaletteEasing, applyEasingToScale } from './easing';

// Chroma Scaling
export { ChromaScaling } from './chroma-scaling';

// Palette Generation
export { generateColorPalette, generateThemePalettes, getShade } from './palette-generator';

// CSS Utilities
export { paletteToCssVars, applyPalettesToDocument, logColorVariablesForExport } from './css-utils';

// Theme Generation
export { generateShikiTheme } from './theme-generator';
