export interface OklchColor {
  l: number;
  c: number;
  h: number;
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

export type EasingFunction = (normalizedShade: number) => number;
export type ChromaScalingFunction = (normalizedShade: number) => number;

export interface PaletteEasingConfig {
  easing?: EasingFunction;
  chromaScaling?: ChromaScalingFunction;
}

export type ThemeMode = 'light' | 'dark';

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

export type SemanticColorType = 'success' | 'danger' | 'warning' | 'info';
export type SemanticColors = Record<SemanticColorType, SemanticColorConfig>;

export interface SemanticColorPalettes {
  success: ColorPalette;
  danger: ColorPalette;
  warning: ColorPalette;
  info: ColorPalette;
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
