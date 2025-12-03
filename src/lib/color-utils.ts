export interface OklchColor {
  l: number;
  c: number;
  h: number;
}

export function hexToOklch(hex: string): OklchColor {
  hex = hex.replace('#', '');

  const r = parseInt(hex.substring(0, 2), 16) / 255;
  const g = parseInt(hex.substring(2, 4), 16) / 255;
  const b = parseInt(hex.substring(4, 6), 16) / 255;

  const toLinear = (c: number) =>
    c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);

  const rl = toLinear(r);
  const gl = toLinear(g);
  const bl = toLinear(b);

  const x = 0.4124564 * rl + 0.3575761 * gl + 0.1804375 * bl;
  const y = 0.2126729 * rl + 0.7151522 * gl + 0.0721750 * bl;
  const z = 0.0193339 * rl + 0.1191920 * gl + 0.9503041 * bl;

  const l_ = Math.cbrt(0.8189330101 * x + 0.3618667424 * y - 0.1288597137 * z);
  const m_ = Math.cbrt(0.0329845436 * x + 0.9293118715 * y + 0.0361456387 * z);
  const s_ = Math.cbrt(0.0482003018 * x + 0.2643662691 * y + 0.6338517070 * z);

  const l = 0.2104542553 * l_ + 0.7936177850 * m_ - 0.0040720468 * s_;
  const a = 1.9779984951 * l_ - 2.4285922050 * m_ + 0.4505937099 * s_;
  const b_ = 0.0259040371 * l_ + 0.7827717662 * m_ - 0.8086757660 * s_;

  const c = Math.sqrt(a * a + b_ * b_);
  let h = Math.atan2(b_, a) * (180 / Math.PI);
  if (h < 0) h += 360;

  return {
    l: Math.round(l * 1000) / 1000,
    c: Math.round(c * 1000) / 1000,
    h: Math.round(h * 10) / 10,
  };
}

export function oklchToHex(oklch: OklchColor): string {
  const { l, c, h } = oklch;

  const a = c * Math.cos(h * Math.PI / 180);
  const b_ = c * Math.sin(h * Math.PI / 180);

  const l_ = l + 0.3963377774 * a + 0.2158037573 * b_;
  const m_ = l - 0.1055613458 * a - 0.0638541728 * b_;
  const s_ = l - 0.0894841775 * a - 1.2914855480 * b_;

  const l3 = l_ * l_ * l_;
  const m3 = m_ * m_ * m_;
  const s3 = s_ * s_ * s_;

  const x = 1.2270138511 * l3 - 0.5577999807 * m3 + 0.2812561490 * s3;
  const y = -0.0405801784 * l3 + 1.1122568696 * m3 - 0.0716766787 * s3;
  const z = -0.0763812845 * l3 - 0.4214819784 * m3 + 1.5861632204 * s3;

  const rl = 3.2404542 * x - 1.5371385 * y - 0.4985314 * z;
  const gl = -0.9692660 * x + 1.8760108 * y + 0.0415560 * z;
  const bl = 0.0556434 * x - 0.2040259 * y + 1.0572252 * z;

  const toSrgb = (c: number) => {
    c = Math.max(0, Math.min(1, c));
    return c <= 0.0031308 ? c * 12.92 : 1.055 * Math.pow(c, 1 / 2.4) - 0.055;
  };

  const r = Math.round(toSrgb(rl) * 255);
  const g = Math.round(toSrgb(gl) * 255);
  const b = Math.round(toSrgb(bl) * 255);

  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`.toUpperCase();
}

export function oklchToCss(oklch: OklchColor): string {
  return `oklch(${(oklch.l * 100).toFixed(1)}% ${oklch.c.toFixed(3)} ${oklch.h.toFixed(1)})`;
}

export function cssToOklch(css: string): OklchColor | null {
  const match = css.match(/oklch\(\s*([0-9.]+)%?\s+([0-9.]+)\s+([0-9.]+)\s*\)/);
  if (!match) return null;

  return {
    l: parseFloat(match[1]) / 100,
    c: parseFloat(match[2]),
    h: parseFloat(match[3]),
  };
}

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

export type ShadeScale = 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950;

export interface ColorPalette {
  50: OklchColor;
  100: OklchColor;
  200: OklchColor;
  300: OklchColor;
  400: OklchColor;
  500: OklchColor;
  600: OklchColor;
  700: OklchColor;
  800: OklchColor;
  900: OklchColor;
  950: OklchColor;
}

export type ThemeMode = 'light' | 'dark';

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

// Semantic colors use a consistent scale across both light and dark modes
// to maintain visual consistency and prevent color inversion.
// This scale is designed to work with mode-specific base colors
// (from light/dark configs) to produce visually similar results.
const LIGHTNESS_SCALE_SEMANTIC: Record<ShadeScale, number> = {
  50: 0.950,  // Very light
  100: 0.880,
  200: 0.800,
  300: 0.720,
  400: 0.650,
  500: 0.550,  // Base - mid lightness
  600: 0.460,
  700: 0.380,
  800: 0.290,
  900: 0.200,
  950: 0.120,  // Very dark
};

export function getLightnessScale(mode: ThemeMode): Record<ShadeScale, number> {
  return mode === 'light' ? LIGHTNESS_SCALE_LIGHT : LIGHTNESS_SCALE_DARK;
}

export function getSemanticLightnessScale(): Record<ShadeScale, number> {
  return LIGHTNESS_SCALE_SEMANTIC;
}

export function getAdjustedLightnessScale(mode: ThemeMode = 'dark', lightnessShift: number = 0): Record<ShadeScale, number> {
  const baseScale = getLightnessScale(mode);
  const shades: ShadeScale[] = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
  const adjusted: Partial<Record<ShadeScale, number>> = {};

  for (const shade of shades) {
    const value = baseScale[shade] + lightnessShift;
    adjusted[shade] = Math.max(0.01, Math.min(0.99, value));
  }

  return adjusted as Record<ShadeScale, number>;
}

function getChromaFactor(shade: ShadeScale, chromaConstraint: number = 1.0): number {
  // Shade-specific chroma factors control saturation at each lightness level.
  // Lighter shades (50, 100, 200) use lower factors (0.4-0.65) for subtlety.
  // Mid-range shades (300-600) use higher factors (0.8-1.0) for prominence.
  // Darker shades (700-950) use medium-to-low factors (0.55-0.9) for readability.
  // These factors are multiplied by chromaConstraint (derived from chromaLimit)
  // to create a palette where saturation scales appropriately with lightness.
  const baseFactor = (() => {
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
  })();

  return baseFactor * chromaConstraint;
}

export type SemanticColorType = 'success' | 'error' | 'warning' | 'info';

export interface HueRange {
  min: number;
  max: number;
  label: string;
}

export interface SemanticColorConfig {
  light: {
    color: OklchColor;
    chromaLimit?: number;
  };
  dark: {
    color: OklchColor;
    chromaLimit?: number;
  };
  hueRange?: HueRange;
}

export type SemanticColors = Record<SemanticColorType, SemanticColorConfig>;

export interface SemanticColorPalettes {
  success: ColorPalette;
  error: ColorPalette;
  warning: ColorPalette;
  info: ColorPalette;
}

export function normalizeColorLightness(color: OklchColor, targetLightness: number): OklchColor {
  return {
    l: Math.max(0.01, Math.min(0.99, targetLightness)),
    c: color.c,
    h: color.h,
  };
}

export function generateColorPalette(
  baseColor: OklchColor,
  baseShade: ShadeScale = 500,
  mode: ThemeMode = 'dark',
  lightnessShift: number = 0,
  chromaLimit: number = 0.010,
  useSemanticScale: boolean = false
): ColorPalette {
  const palette: Partial<ColorPalette> = {};

  // For semantic colors, use the semantic scale as the relative progression
  // but preserve the base color's lightness as the offset
  let lightnessScale = useSemanticScale ? getSemanticLightnessScale() : getLightnessScale(mode);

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

  const targetBaseLightness = lightnessScale[baseShade];
  const normalizedColor = normalizeColorLightness(baseColor, targetBaseLightness);

  // Calculate chroma constraint to keep colors within saturation limit.
  // The chromaLimit parameter represents the maximum allowable chroma value.
  // The constraint is calculated as a ratio to ensure the base color's chroma
  // doesn't exceed this limit. This allows scaling chroma across the palette
  // proportionally while respecting the maximum saturation boundary.
  const maxAllowedChroma = chromaLimit;
  const chromaConstraint = Math.min(1.0, maxAllowedChroma / Math.max(normalizedColor.c, 0.01));

  const shades: ShadeScale[] = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];

  for (const shade of shades) {
    const targetLightness = lightnessScale[shade];
    const chromaFactor = getChromaFactor(shade, chromaConstraint);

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
  semanticColors?: SemanticColors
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
    accent: generateColorPalette(accent, 500, mode, lightnessShift),
  };

  if (semanticColors) {
    // Select mode-specific semantic colors
    const modeConfig = mode === 'light' ? 'light' : 'dark';

    result.semantic = {
      success: generateColorPalette(
        semanticColors.success[modeConfig].color,
        500,
        mode,
        lightnessShift,
        semanticColors.success[modeConfig].chromaLimit ?? 0.025,
        true  // useSemanticScale
      ),
      error: generateColorPalette(
        semanticColors.error[modeConfig].color,
        500,
        mode,
        lightnessShift,
        semanticColors.error[modeConfig].chromaLimit ?? 0.025,
        true  // useSemanticScale
      ),
      warning: generateColorPalette(
        semanticColors.warning[modeConfig].color,
        500,
        mode,
        lightnessShift,
        semanticColors.warning[modeConfig].chromaLimit ?? 0.025,
        true  // useSemanticScale
      ),
      info: generateColorPalette(
        semanticColors.info[modeConfig].color,
        500,
        mode,
        lightnessShift,
        semanticColors.info[modeConfig].chromaLimit ?? 0.025,
        true  // useSemanticScale
      ),
    };
  }

  return result;
}

export function getShade(palette: ColorPalette, shade: ShadeScale): OklchColor {
  return palette[shade];
}

export function paletteToCssVars(
  paletteName: string,
  palette: ColorPalette
): Record<string, string> {
  const vars: Record<string, string> = {};
  const shades: ShadeScale[] = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];

  for (const shade of shades) {
    vars[`--${paletteName}-${shade}`] = oklchToCss(palette[shade]);
  }

  return vars;
}

export function applyPalettesToDocument(palettes: {
  background: ColorPalette;
  foreground: ColorPalette;
  accent: ColorPalette;
  semantic?: SemanticColorPalettes;
}): void {
  const bgVars = paletteToCssVars('background', palettes.background);
  const fgVars = paletteToCssVars('foreground', palettes.foreground);
  const accentVars = paletteToCssVars('accent', palettes.accent);

  let allVars = { ...bgVars, ...fgVars, ...accentVars };

  if (palettes.semantic) {
    const successVars = paletteToCssVars('success', palettes.semantic.success);
    const errorVars = paletteToCssVars('error', palettes.semantic.error);
    const warningVars = paletteToCssVars('warning', palettes.semantic.warning);
    const infoVars = paletteToCssVars('info', palettes.semantic.info);

    allVars = { ...allVars, ...successVars, ...errorVars, ...warningVars, ...infoVars };
  }

  Object.entries(allVars).forEach(([varName, value]) => {
    document.documentElement.style.setProperty(varName, value);
  });
}

export function logColorVariablesForExport(palettes: {
  background: ColorPalette;
  foreground: ColorPalette;
  accent: ColorPalette;
  semantic?: SemanticColorPalettes;
}): void {
  const shades: ShadeScale[] = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];

  let output = '';

  output += '/* Background Palette (50-950) */\n';
  for (const shade of shades) {
    const color = palettes.background[shade];
    const cssValue = oklchToCss(color);
    output += `--color-background-${shade}: ${cssValue};\n`;
  }

  output += '\n/* Foreground Palette (50-950) */\n';
  for (const shade of shades) {
    const color = palettes.foreground[shade];
    const cssValue = oklchToCss(color);
    output += `--color-foreground-${shade}: ${cssValue};\n`;
  }

  output += '\n/* Accent Palette (50-950) */\n';
  for (const shade of shades) {
    const color = palettes.accent[shade];
    const cssValue = oklchToCss(color);
    output += `--color-accent-${shade}: ${cssValue};\n`;
  }

  if (palettes.semantic) {
    output += '\n/* Semantic Colors - Success (50-950) */\n';
    for (const shade of shades) {
      const color = palettes.semantic.success[shade];
      const cssValue = oklchToCss(color);
      output += `--color-success-${shade}: ${cssValue};\n`;
    }

    output += '\n/* Semantic Colors - Error (50-950) */\n';
    for (const shade of shades) {
      const color = palettes.semantic.error[shade];
      const cssValue = oklchToCss(color);
      output += `--color-error-${shade}: ${cssValue};\n`;
    }

    output += '\n/* Semantic Colors - Warning (50-950) */\n';
    for (const shade of shades) {
      const color = palettes.semantic.warning[shade];
      const cssValue = oklchToCss(color);
      output += `--color-warning-${shade}: ${cssValue};\n`;
    }

    output += '\n/* Semantic Colors - Info (50-950) */\n';
    for (const shade of shades) {
      const color = palettes.semantic.info[shade];
      const cssValue = oklchToCss(color);
      output += `--color-info-${shade}: ${cssValue};\n`;
    }
  }

  console.log(output);
}

export interface ShikiTheme {
  name: string;
  type: 'light' | 'dark';
  colors: Record<string, string>;
  tokenColors: Array<{
    scope: string | string[];
    settings: {
      foreground?: string;
      fontStyle?: string;
      background?: string;
    };
  }>;
}

export function generateShikiTheme(
  palettes: {
    background: ColorPalette;
    foreground: ColorPalette;
    accent: ColorPalette;
  },
  mode: ThemeMode,
  themeName: string = `theme-${mode}`
): ShikiTheme {
  const bg = oklchToHex(palettes.background[900]);
  const bgLight = oklchToHex(palettes.background[mode === 'dark' ? 900 : 100]);
  const fg = oklchToHex(palettes.foreground[200]);
  const fgDark = oklchToHex(palettes.foreground[mode === 'dark' ? 600 : 300]);
  const accent = oklchToHex(palettes.accent[500]);

  return {
    name: themeName,
    type: mode,
    colors: {
      'editor.background': bg,
      'editor.foreground': fg,
      'editor.lineHighlightBackground': bgLight + '40',
      'editorLineNumber.foreground': fgDark,
      'editorCursor.foreground': accent,
      'editorWhitespace.foreground': fgDark + '60',
    },
    tokenColors: [
      {
        scope: ['comment', 'punctuation.definition.comment'],
        settings: {
          foreground: oklchToHex(palettes.foreground[mode === 'dark' ? 400 : 400]),
          fontStyle: 'italic',
        },
      },
      {
        scope: ['string', 'meta.string', 'punctuation.definition.string'],
        settings: {
          foreground: oklchToHex(palettes.accent[mode === 'dark' ? 300 : 400]),
        },
      },
      {
        scope: ['constant.numeric'],
        settings: {
          foreground: oklchToHex(palettes.accent[mode === 'dark' ? 300 : 200]),
        },
      },
      {
        scope: ['constant.language', 'constant.other', 'keyword.constant'],
        settings: {
          foreground: oklchToHex(palettes.accent[mode === 'dark' ? 400 : 400]),
        },
      },
      {
        scope: ['keyword', 'storage.type', 'storage.modifier'],
        settings: {
          foreground: oklchToHex(palettes.accent[mode === 'dark' ? 400 : 100]),
        },
      },
      {
        scope: ['entity.name.function', 'entity.name.class', 'entity.name.tag'],
        settings: {
          foreground: oklchToHex(palettes.accent[mode === 'dark' ? 300 : 300]),
        },
      },
      {
        scope: ['variable.other.property', 'variable.object.property'],
        settings: {
          foreground: oklchToHex(palettes.foreground[mode === 'dark' ? 300 : 500]),
        },
      },
      {
        scope: ['punctuation.separator', 'punctuation.terminator'],
        settings: {
          foreground: oklchToHex(palettes.foreground[mode === 'dark' ? 400 : 400]),
        },
      },
      {
        scope: ['punctuation.definition.parameters'],
        settings: {
          foreground: fg,
        },
      },
      {
        scope: ['markup.bold'],
        settings: {
          foreground: oklchToHex(palettes.accent[mode === 'dark' ? 300 : 400]),
          fontStyle: 'bold',
        },
      },
      {
        scope: ['markup.italic'],
        settings: {
          fontStyle: 'italic',
        },
      },
      {
        scope: ['markup.underline'],
        settings: {
          fontStyle: 'underline',
        },
      },
      {
        scope: ['variable', 'variable.other'],
        settings: {
          foreground: fg,
        },
      },
      {
        scope: ['support.function'],
        settings: {
          foreground: oklchToHex(palettes.accent[mode === 'dark' ? 300 : 400]),
        },
      },
      {
        scope: ['support.type', 'support.class'],
        settings: {
          foreground: oklchToHex(palettes.accent[mode === 'dark' ? 300 : 500]),
        },
      },
    ],
  };
}
