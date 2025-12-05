import type { ColorPalette, ShadeScale, SemanticColorPalettes } from './types';
import { oklchToCss } from './conversions';

export function paletteToCssVars(paletteName: string, palette: ColorPalette): Record<string, string> {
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
    const dangerVars = paletteToCssVars('danger', palettes.semantic.danger);
    const warningVars = paletteToCssVars('warning', palettes.semantic.warning);
    const infoVars = paletteToCssVars('info', palettes.semantic.info);

    allVars = { ...allVars, ...successVars, ...dangerVars, ...warningVars, ...infoVars };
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

    output += '\n/* Semantic Colors - Danger (50-950) */\n';
    for (const shade of shades) {
      const color = palettes.semantic.danger[shade];
      const cssValue = oklchToCss(color);
      output += `--color-danger-${shade}: ${cssValue};\n`;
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
