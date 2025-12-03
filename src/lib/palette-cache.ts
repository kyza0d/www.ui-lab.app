import type { SimpleThemeColors } from '@/constants/themes';

export interface CachedPalette {
  colors: SimpleThemeColors;
  cssVariables: Record<string, string>;
  themeMode: "light" | "dark";
  timestamp: number;
}

const PALETTE_CACHE_KEY = 'uilab_palette_cache';
const PALETTE_CACHE_VERSION = 1;

export function getCachedPalette(): CachedPalette | null {
  if (typeof window === 'undefined') return null;

  try {
    const cached = localStorage.getItem(PALETTE_CACHE_KEY);
    if (!cached) {
      console.debug('[Palette] No cached palette found');
      return null;
    }

    const parsed = JSON.parse(cached) as CachedPalette & { version?: number };

    if (!parsed.colors || !parsed.cssVariables || !parsed.themeMode) {
      console.debug('[Palette] Invalid cached palette structure');
      return null;
    }

    if (!parsed.colors.background || !parsed.colors.foreground || !parsed.colors.accent) {
      console.debug('[Palette] Missing required color keys in cache');
      return null;
    }

    console.debug('[Palette] Returning cached palette:', {
      bg: parsed.colors.background,
      fg: parsed.colors.foreground,
      accent: parsed.colors.accent,
    });

    return {
      colors: parsed.colors,
      cssVariables: parsed.cssVariables,
      themeMode: parsed.themeMode,
      timestamp: parsed.timestamp || Date.now(),
    };
  } catch (e) {
    console.debug('[Palette] Error reading cached palette:', e);
    return null;
  }
}

export function cachePalette(
  colors: SimpleThemeColors,
  cssVariables: Record<string, string>,
  themeMode: "light" | "dark" = "dark"
): void {
  if (typeof window === 'undefined') return;

  try {
    const toCache: CachedPalette & { version: number } = {
      colors,
      cssVariables,
      themeMode,
      timestamp: Date.now(),
      version: PALETTE_CACHE_VERSION,
    };
    localStorage.setItem(PALETTE_CACHE_KEY, JSON.stringify(toCache));
    console.debug('[Theme] Palette cached:', {
      colors: {
        background: colors.background,
        foreground: colors.foreground,
        accent: colors.accent,
      },
      colorCount: Object.keys(colors).length,
      varCount: Object.keys(cssVariables).length,
      themeMode,
    });
  } catch (error) {
    console.warn('[Theme] Failed to cache palette:', error);
  }
}

export function clearCachedPalette(): void {
  if (typeof window === 'undefined') return;

  try {
    localStorage.removeItem(PALETTE_CACHE_KEY);
  } catch {
  }
}

export function applyPaletteFromCache(): boolean {
  if (typeof window === 'undefined') return false;

  const cached = getCachedPalette();
  if (!cached) return false;

  try {
    Object.entries(cached.cssVariables).forEach(([varName, value]) => {
      document.documentElement.style.setProperty(varName, value);
    });
    return true;
  } catch {
    return false;
  }
}

export function getCachedCssVariables(): Record<string, string> | null {
  const cached = getCachedPalette();
  return cached?.cssVariables ?? null;
}
