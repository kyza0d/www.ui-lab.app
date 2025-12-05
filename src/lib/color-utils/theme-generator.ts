import type { ColorPalette, ShikiTheme, ThemeMode } from './types';
import { oklchToHex } from './conversions';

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
