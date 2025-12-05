import type {
  OklchColor,
  ShadeScale,
  ColorPalette,
  ThemeMode,
  EasingFunction,
  ChromaScalingFunction,
  SemanticColors,
  SemanticColorPalettes,
} from './types';
import { normalizeColorLightness } from './adjustments';
import { applyEasingToScale } from './easing';
import {
  getLightnessScale,
  getSemanticLightnessScale,
  getAccentLightnessScale,
  SHADE_TO_NORMALIZED_MAP,
} from './scales';

function getChromaFactor(
  shade: ShadeScale,
  chromaConstraint: number = 1.0,
  isAccent: boolean = false
): number {
  const baseFactor = (() => {
    if (isAccent) {
      switch (shade) {
        case 50:
          return 0.75;
        case 100:
          return 0.80;
        case 200:
          return 0.90;
        case 300:
          return 1.0;
        case 400:
          return 1.05;
        case 500:
          return 1.1;
        case 600:
          return 1.05;
        case 700:
          return 1.0;
        case 800:
          return 0.95;
        case 900:
          return 0.85;
        case 950:
          return 0.75;
      }
    } else {
      switch (shade) {
        case 50:
          return 0.4;
        case 100:
          return 0.5;
        case 200:
          return 0.65;
        case 300:
          return 0.8;
        case 400:
          return 0.9;
        case 500:
          return 1.0;
        case 600:
          return 0.95;
        case 700:
          return 0.9;
        case 800:
          return 0.75;
        case 900:
          return 0.65;
        case 950:
          return 0.55;
      }
    }
  })();

  return baseFactor * chromaConstraint;
}

export function generateColorPalette(
  baseColor: OklchColor,
  baseShade: ShadeScale = 500,
  mode: ThemeMode = 'dark',
  lightnessShift: number = 0,
  chromaLimit: number = 0.01,
  useSemanticScale: boolean = false,
  isAccent: boolean = false,
  easing?: EasingFunction,
  chromaScaling?: ChromaScalingFunction
): ColorPalette {
  const palette: Partial<ColorPalette> = {};

  let lightnessScale: Record<ShadeScale, number>;
  if (useSemanticScale) {
    lightnessScale = getSemanticLightnessScale();
  } else if (isAccent && mode === 'dark') {
    lightnessScale = getAccentLightnessScale();
  } else {
    lightnessScale = getLightnessScale(mode);
  }

  // If using semantic scale, offset all values by the difference between
  // the base color's lightness and the semantic scale's base lightness
  if (useSemanticScale) {
    const semanticBaseLightness = getSemanticLightnessScale()[baseShade];
    const lightnessOffset = baseColor.l - semanticBaseLightness;
    const shades: ShadeScale[] = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
    lightnessScale = {} as Record<ShadeScale, number>;
    for (const shade of shades) {
      const baseScale = getSemanticLightnessScale()[shade];
      (lightnessScale as any)[shade] = Math.max(0.01, Math.min(0.99, baseScale + lightnessOffset));
    }
  }

  // Apply easing function to the lightness scale if provided
  if (easing) {
    lightnessScale = applyEasingToScale(lightnessScale, easing);
  }

  const targetBaseLightness = lightnessScale[baseShade];
  const normalizedColor = normalizeColorLightness(baseColor, targetBaseLightness);

  const maxAllowedChroma = chromaLimit;
  const chromaConstraint = Math.min(1.0, maxAllowedChroma / Math.max(normalizedColor.c, 0.01));

  const shades: ShadeScale[] = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];

  for (const shade of shades) {
    const targetLightness = lightnessScale[shade];
    let chromaFactor = getChromaFactor(shade, chromaConstraint, isAccent);

    // Apply chroma scaling if provided
    if (chromaScaling) {
      const normalizedShade = SHADE_TO_NORMALIZED_MAP[shade];
      const chromaScale = chromaScaling(normalizedShade);
      chromaFactor = chromaFactor * chromaScale;
    }

    let adjustedLightness = targetLightness + lightnessShift;
    adjustedLightness = Math.max(0.01, Math.min(0.99, adjustedLightness));

    palette[shade] = {
      l: Math.round(adjustedLightness * 1000) / 1000,
      c: Math.round(normalizedColor.c * chromaFactor * 1000) / 1000,
      h: normalizedColor.h,
    };
  }

  return palette as ColorPalette;
}

export function generateThemePalettes(
  background: OklchColor,
  foreground: OklchColor,
  accent: OklchColor,
  mode: ThemeMode = 'dark',
  lightnessShift: number = 0,
  semanticColors?: SemanticColors,
  accentChromaLimit: number = 0.3,
  accentEasing?: EasingFunction,
  accentChromaScaling?: ChromaScalingFunction
): {
  background: ColorPalette;
  foreground: ColorPalette;
  accent: ColorPalette;
  semantic?: SemanticColorPalettes;
} {
  const result: {
    background: ColorPalette;
    foreground: ColorPalette;
    accent: ColorPalette;
    semantic?: SemanticColorPalettes;
  } = {
    background: generateColorPalette(background, 500, mode, lightnessShift),
    foreground: generateColorPalette(foreground, 500, mode, lightnessShift),
    accent: generateColorPalette(
      accent,
      500,
      mode,
      lightnessShift,
      accentChromaLimit,
      false,
      true,
      accentEasing,
      accentChromaScaling
    ),
  };

  if (semanticColors) {
    const modeConfig = mode === 'light' ? 'light' : 'dark';

    result.semantic = {
      success: generateColorPalette(
        semanticColors.success[modeConfig].color,
        500,
        mode,
        lightnessShift,
        semanticColors.success[modeConfig].chromaLimit ?? 0.025,
        true
      ),
      danger: generateColorPalette(
        semanticColors.danger[modeConfig].color,
        500,
        mode,
        lightnessShift,
        semanticColors.danger[modeConfig].chromaLimit ?? 0.025,
        true
      ),
      warning: generateColorPalette(
        semanticColors.warning[modeConfig].color,
        500,
        mode,
        lightnessShift,
        semanticColors.warning[modeConfig].chromaLimit ?? 0.025,
        true
      ),
      info: generateColorPalette(
        semanticColors.info[modeConfig].color,
        500,
        mode,
        lightnessShift,
        semanticColors.info[modeConfig].chromaLimit ?? 0.025,
        true
      ),
    };
  }

  return result;
}

export function getShade(palette: ColorPalette, shade: ShadeScale): OklchColor {
  return palette[shade];
}
