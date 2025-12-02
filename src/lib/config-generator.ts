/**
 * Configuration Generator for Tailwind Theme
 *
 * This utility generates exportable CSS configuration snippets
 * that users can paste into their own projects' globals.css @theme block.
 *
 * It scales radius and border-width values proportionally across
 * the entire Tailwind scale.
 */

export interface ThemeConfig {
  radius: number;      // 0 - 1.5 rem
  borderWidth: number; // 0 - 4 px
}

/**
 * Generates a complete @theme block with scaled radius and border-width values
 * @param radius - Base radius in rem (0 - 1.5)
 * @param borderWidth - Base border width in px (0 - 4)
 * @returns Formatted CSS string ready to copy/paste
 */
export function generateThemeConfig(radius: number, borderWidth: number): string {
  // Define the base Tailwind radius scale (in rem)
  const baseRadiusScale = [
    { name: 'xs', value: 0.125 },
    { name: 'sm', value: 0.25 },
    { name: 'base', value: 0.5 },
    { name: 'md', value: 0.75 },
    { name: 'lg', value: 1 },
    { name: 'xl', value: 1.5 },
    { name: '2xl', value: 2 },
  ];

  // Define the base Tailwind border-width scale (in px)
  const baseBorderScale = [
    { name: 'none', value: 0 },
    { name: 'thin', value: 1 },
    { name: 'base', value: 1 },
    { name: '2', value: 2 },
    { name: '4', value: 4 },
    { name: '8', value: 8 },
  ];

  // Scale radius values proportionally
  // Find the closest base value to scale from
  const baseRadiusRef = 0.5; // 'base' in Tailwind
  const radiusScaleFactor = radius / baseRadiusRef;

  // Scale border-width values proportionally
  const baseBorderRef = 1; // 'base'/'thin' in Tailwind
  const borderScaleFactor = borderWidth / baseBorderRef;

  // Generate scaled radius scale
  const radiusLines = baseRadiusScale.map(({ name, value }) => {
    const scaledValue = value * radiusScaleFactor;
    // Handle the 'full' value specially
    if (scaledValue > 100) return `--radius-${name}: 9999px;`;
    return `--radius-${name}: ${scaledValue.toFixed(3)}rem;`;
  });
  radiusLines.push(`--radius-full: 9999px;`);

  // Generate scaled border-width scale
  const borderLines = baseBorderScale.map(({ name, value }) => {
    const scaledValue = value * borderScaleFactor;
    return `--border-width-${name}: ${scaledValue.toFixed(1)}px;`;
  });

  // Format the output
  const css = `@theme {
  /* Border Radius - customize as needed */
${radiusLines.map(line => `  ${line}`).join('\n')}

  /* Border Width - customize as needed */
${borderLines.map(line => `  ${line}`).join('\n')}
}`;

  return css;
}

/**
 * Copies text to clipboard
 * @param text - Text to copy
 * @returns Promise that resolves when copy is complete
 */
export async function copyToClipboard(text: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text);
  } catch (error) {
    console.error('Failed to copy to clipboard:', error);
    // Fallback for older browsers
    const textArea = document.createElement('textarea');
    textArea.value = text;
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand('copy');
    document.body.removeChild(textArea);
  }
}

/**
 * Applies dynamic theme scales to the DOM
 * Updates all CSS variables so the entire site reflects the new values
 * @param radius - Base radius in rem (0 - 1.5)
 * @param borderWidth - Base border width in px (0 - 4)
 */
export function applyDynamicThemeScales(radius: number, borderWidth: number): void {
  const root = document.documentElement;

  // Define the base Tailwind radius scale (in rem)
  const baseRadiusScale = [
    { name: 'xs', value: 0.125 },
    { name: 'sm', value: 0.25 },
    { name: 'base', value: 0.5 },
    { name: 'md', value: 0.75 },
    { name: 'lg', value: 1 },
    { name: 'xl', value: 1.5 },
    { name: '2xl', value: 2 },
  ];

  // Define the base Tailwind border-width scale (in px)
  const baseBorderScale = [
    { name: 'none', value: 0 },
    { name: 'thin', value: 1 },
    { name: 'base', value: 1 },
    { name: '2', value: 2 },
    { name: '4', value: 4 },
    { name: '8', value: 8 },
  ];

  // Calculate scale factors
  const baseRadiusRef = 0.5; // 'base' in Tailwind
  const radiusScaleFactor = radius / baseRadiusRef;

  const baseBorderRef = 1; // 'base'/'thin' in Tailwind
  const borderScaleFactor = borderWidth / baseBorderRef;

  // Apply scaled radius values
  baseRadiusScale.forEach(({ name, value }) => {
    const scaledValue = value * radiusScaleFactor;
    const remValue = scaledValue > 100 ? '9999px' : `${scaledValue.toFixed(3)}rem`;
    root.style.setProperty(`--radius-${name}`, remValue);
  });
  root.style.setProperty('--radius-full', '9999px');

  // Apply scaled border-width values
  baseBorderScale.forEach(({ name, value }) => {
    const scaledValue = value * borderScaleFactor;
    const pxValue = `${scaledValue.toFixed(1)}px`;
    root.style.setProperty(`--border-width-${name}`, pxValue);
  });
}

/**
 * Generates a user-friendly message with instructions
 */
export function generateConfigMessage(radius: number, borderWidth: number): string {
  const config = generateThemeConfig(radius, borderWidth);

  return `${config}

/* Usage Instructions:
 * 1. Copy the above configuration
 * 2. Open your project's src/app/globals.css
 * 3. Paste this @theme block (replacing or adding to your existing one)
 * 4. Use standard Tailwind utilities in your components:
 *    - rounded-base, rounded-lg, rounded-full, etc.
 *    - border, border-2, border-4, etc.
 * All utilities will automatically respect your custom values.
 */`;
}
