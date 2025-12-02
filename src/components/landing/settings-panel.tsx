"use client";

import { useEffect, useRef, useState } from "react";
import { useHeader } from "@/lib/header-context";
import { Icon } from "@iconify/react";
import { themes } from "@/constants/themes";
import { generateThemePalettes, paletteToCssVars, type OklchColor } from "@/lib/color-utils";
import { cachePalette } from "@/lib/palette-cache";
import { saveThemePreferences, type ThemePreferences } from "@/lib/theme-persistence";
import { generateThemeConfig, copyToClipboard, applyDynamicThemeScales } from "@/lib/config-generator";

// Types for our new configuration options
type ConfigTab = "colors" | "typography" | "layout";

export const SettingsPanel = () => {
  const {
    isSettingsPanelOpen,
    setIsSettingsPanelOpen,
    panelPosition,
    setPanelPosition,
    currentThemeColors,
    setCurrentThemeColors,
    baseFontSize,
    setBaseFontSize,
    radius,
    setRadius,
    borderWidth,
    setBorderWidth,
    spacingScale,
    setSpacingScale,
    currentThemeMode,
  } = useHeader();

  const panelRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ x: number; y: number; mouseX: number; mouseY: number } | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  // State
  const [activeTab, setActiveTab] = useState<ConfigTab>("colors");
  const [localColors, setLocalColors] = useState(currentThemeColors || themes["Vitesse"].dark);
  const [expandedColor, setExpandedColor] = useState<"accent" | "background" | "foreground" | null>(null);
  const [copyFeedback, setCopyFeedback] = useState<string | null>(null);

  // --- Initialization & Theme Logic (Same as before) ---
  useEffect(() => {
    if (!currentThemeColors) {
      // Default fallback
      const defaultColors = themes["Vitesse"].dark;
      setLocalColors(defaultColors);
      setCurrentThemeColors(defaultColors);
    } else {
      setLocalColors(currentThemeColors);
    }
  }, [currentThemeColors, setCurrentThemeColors]);

  const applyTheme = (colors: typeof localColors) => {
    // Determine mode based on background lightness (simple heuristic)
    const mode = colors.background.l > 0.5 ? "light" : "dark";
    const palettes = generateThemePalettes(colors.background, colors.foreground, colors.accent, mode);

    const bgVars = paletteToCssVars("background", palettes.background);
    const fgVars = paletteToCssVars("foreground", palettes.foreground);
    const accentVars = paletteToCssVars("accent", palettes.accent);
    const allColorVars = { ...bgVars, ...fgVars, ...accentVars };

    Object.entries(allColorVars).forEach(([varName, value]) => {
      document.documentElement.style.setProperty(varName, value);
    });

    cachePalette(colors, allColorVars);
    setCurrentThemeColors(colors);
  };

  const handleColorChange = (type: "background" | "foreground" | "accent", newColor: OklchColor) => {
    const updated = { ...localColors, [type]: newColor };
    setLocalColors(updated);
    applyTheme(updated);
  };

  // --- Real-time CSS Variable updates for Layout/Typo ---
  // Apply dynamic theme scales globally to the entire site
  useEffect(() => {
    applyDynamicThemeScales(radius, borderWidth);
    document.documentElement.style.setProperty("--font-size-base", `${baseFontSize}px`);
    document.documentElement.style.setProperty("--spacing-scale", `${spacingScale}`);
  }, [radius, baseFontSize, spacingScale, borderWidth]);

  // --- Persist theme preferences when any value changes ---
  useEffect(() => {
    if (localColors) {
      const prefs: ThemePreferences = {
        colors: localColors,
        typography: { baseFontSize },
        layout: { radius, borderWidth, spacingScale },
        mode: currentThemeMode,
      };
      saveThemePreferences(prefs);
    }
  }, [localColors, baseFontSize, radius, borderWidth, spacingScale, currentThemeMode]);


  // --- Drag Logic ---
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("[data-drag-handle]")) {
      setIsDragging(true);
      dragRef.current = {
        x: panelPosition.x,
        y: panelPosition.y,
        mouseX: e.clientX,
        mouseY: e.clientY,
      };
    }
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging || !dragRef.current) return;
      setPanelPosition({
        x: dragRef.current.x + (e.clientX - dragRef.current.mouseX),
        y: dragRef.current.y + (e.clientY - dragRef.current.mouseY),
      });
    };
    const handleMouseUp = () => { setIsDragging(false); dragRef.current = null; };
    if (isDragging) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
    }
    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging, setPanelPosition]);

  if (!isSettingsPanelOpen) return null;

  return (
    <div
      ref={panelRef}
      className={`
        fixed z-[300] w-[320px]
        bg-background-900/80 backdrop-blur-2xl
        rounded-lg 
        border border-white/10
        shadow-[0_0_0_1px_rgba(0,0,0,0.1),0_20px_50px_-12px_rgba(0,0,0,0.5)]
        overflow-hidden select-none
        transition-shadow duration-200
      `}
      style={{ left: `${panelPosition.x}px`, top: `${panelPosition.y}px` }}
      onMouseDown={handleMouseDown}
    >
      {/* 1. Integrated Header & Navigation */}
      <div
        data-drag-handle
        className="pt-4 pb-2 px-4 cursor-grab active:cursor-grabbing"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 px-1">
            <div className="w-1.5 h-1.5 rounded-full bg-accent-500 shadow-[0_0_8px_rgba(var(--color-accent-500),0.5)]" />
            <span className="text-[12px] font-bold text-foreground-300 tracking-wide uppercase">Design</span>
          </div>
          <button
            onClick={() => setIsSettingsPanelOpen(false)}
            className="w-6 h-6 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 text-foreground-400 transition-colors"
          >
            <Icon icon="fa6-solid:xmark" width="10" />
          </button>
        </div>

        {/* Segmented Control */}
        <div className="relative p-1 bg-background-800 rounded-2xl border border-white/5 grid grid-cols-3 gap-1">
          {/* Animated Background Pill */}
          <div
            className="absolute top-1 bottom-1 bg-background-700/80 rounded-xl border border-background-600 transition-all duration-300 ease-[cubic-bezier(0.25,0.8,0.25,1)]"
            style={{
              width: 'calc(33.33% - 5px)',
              left: activeTab === 'colors' ? '4px' : activeTab === 'typography' ? 'calc(33.33% + 1px)' : 'calc(66.66% - 1px)'
            }}
          />

          <TabButton
            isActive={activeTab === 'colors'}
            onClick={() => setActiveTab('colors')}
            icon="fa6-solid:palette"
            label="Colors"
          />
          <TabButton
            isActive={activeTab === 'typography'}
            onClick={() => setActiveTab('typography')}
            icon="fa6-solid:font"
            label="Type"
          />
          <TabButton
            isActive={activeTab === 'layout'}
            onClick={() => setActiveTab('layout')}
            icon="fa6-solid:ruler-combined"
            label="Layout"
          />
        </div>
      </div>

      {/* 2. Content Area */}
      <div className="p-4 pt-1 space-y-4 min-h-[280px]">
        {activeTab === "colors" && (
          <div className="space-y-1.5 animate-in fade-in slide-in-from-right-2 duration-300">
            {(["accent", "background", "foreground"] as const).map((colorType) => (
              <ColorRow
                key={colorType}
                type={colorType}
                color={localColors[colorType]}
                isExpanded={expandedColor === colorType}
                onToggle={() => setExpandedColor(expandedColor === colorType ? null : colorType)}
                onChange={(c: OklchColor) => handleColorChange(colorType, c)}
              />
            ))}
          </div>
        )}

        {activeTab === "typography" && (
          <div className="space-y-5 py-2 animate-in fade-in slide-in-from-right-2 duration-300">
            <SliderControl
              label="Font Size"
              value={baseFontSize}
              min={12} max={18} step={1}
              unit="px"
              onChange={setBaseFontSize}
            />
            {/* Visual Preview */}
            <div className="p-3 rounded-xl bg-background-800/30 border border-white/5 space-y-2">
              <p className="text-sm text-foreground-100 font-medium">The quick brown fox</p>
              <p className="text-xs text-foreground-400 leading-relaxed">
                Typography settings affect readability and visual hierarchy across the interface.
              </p>
            </div>
            {/* Just a dummy extra control for visuals */}
            <SliderControl
              label="Weight Scale"
              value={400}
              min={100} max={900} step={100}
              unit=""
              onChange={() => { }}
            />
          </div>
        )}

        {activeTab === "layout" && (
          <div className="space-y-6 py-2 animate-in fade-in slide-in-from-right-2 duration-300">
            <SliderControl
              label="Corner Radius"
              value={radius}
              min={0} max={1.5} step={0.1}
              unit="rem"
              onChange={setRadius}
            />
            <SliderControl
              label="Border Width"
              value={borderWidth}
              min={0} max={4} step={0.5}
              unit="px"
              onChange={setBorderWidth}
            />
            <SliderControl
              label="Spacing Density"
              value={spacingScale}
              min={0.75} max={1.25} step={0.05}
              unit="x"
              onChange={setSpacingScale}
            />
            {/* Visual Preview of Radius & Border */}
            <div className="flex gap-3 justify-center pt-2">
              <div className="w-12 h-12 bg-accent-500/20 rounded-base border border-accent-500/50" />
              <div className="w-12 h-12 bg-foreground-500/20 rounded-base border border-foreground-500/50" />
              <div className="w-12 h-12 bg-background-800 rounded-base border border-white/10" />
            </div>

            {/* Copy Configuration Button */}
            <button
              onClick={async () => {
                const config = generateThemeConfig(radius, borderWidth);
                await copyToClipboard(config);
                setCopyFeedback('Copied!');
                setTimeout(() => setCopyFeedback(null), 2000);
              }}
              className="w-full py-2.5 px-3 rounded-lg bg-accent-500/20 hover:bg-accent-500/30 border border-accent-500/30 hover:border-accent-500/50 text-accent-300 hover:text-accent-200 transition-colors text-[12px] font-medium flex items-center justify-center gap-2"
            >
              <Icon icon="fa6-solid:copy" width="12" />
              {copyFeedback || 'Copy Configuration'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};


// --- Sub-Components for Cleanliness ---

function TabButton({ isActive, onClick, icon, label }: { isActive: boolean; onClick: () => void; icon: string; label: string }) {
  return (
    <button
      onClick={onClick}
      className={`
        relative z-10 py-2 rounded-xl flex items-center justify-center gap-2 transition-colors duration-200
        ${isActive ? "text-foreground-100" : "text-foreground-500 hover:text-foreground-300"}
      `}
    >
      <Icon icon={icon} width="14" />
      <span className="text-[11px] font-semibold">{label}</span>
    </button>
  );
}

function ColorRow({ type, color, isExpanded, onToggle, onChange }: any) {
  return (
    <div className={`
      group relative rounded-[20px] transition-all duration-300 overflow-hidden border
      ${isExpanded
        ? "bg-background-800/80 border-white/10 shadow-lg"
        : "bg-transparent border-transparent hover:bg-background-800/40 hover:border-white/5"}
    `}>
      <button
        onClick={onToggle}
        className="w-full flex items-center gap-3 p-2 outline-none"
      >
        <div className="relative">
          <div
            className="w-9 h-9 rounded-full shadow-[inset_0_1px_3px_rgba(0,0,0,0.2)] ring-1 ring-white/10"
            style={{ backgroundColor: `oklch(${(color.l * 100).toFixed(1)}% ${color.c.toFixed(3)} ${color.h.toFixed(1)})` }}
          />
        </div>
        <div className="flex-1 text-left">
          <div className="text-[13px] font-medium text-foreground-200 capitalize leading-none mb-1">{type}</div>
          <div className="text-[10px] text-foreground-500 font-mono opacity-60">
            {Math.round(color.l * 100)}% / {color.c.toFixed(2)}
          </div>
        </div>
        <Icon icon="fa6-solid:chevron-down" width="10" className={`text-foreground-500 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} />
      </button>

      <div className={`
        px-3 transition-all duration-300 ease-in-out
        ${isExpanded ? "max-h-[160px] opacity-100 pb-3" : "max-h-0 opacity-0"}
      `}>
        <ColorPicker color={color} onChange={onChange} />
      </div>
    </div>
  );
}

function SliderControl({ label, value, min, max, step, unit, onChange }: any) {
  // Calculate percentage for gradient track
  const percentage = ((value - min) / (max - min)) * 100;

  return (
    <div className="space-y-3">
      <div className="flex justify-between items-center px-1">
        <label className="text-[12px] font-medium text-foreground-300">{label}</label>
        <span className="text-[10px] font-mono text-foreground-500 bg-white/5 px-1.5 py-0.5 rounded border border-white/5">
          {value}{unit}
        </span>
      </div>
      <div className="group relative h-5 flex items-center">
        {/* Track Background */}
        <div className="absolute w-full h-1 bg-background-800 rounded-full overflow-hidden border border-white/5">
          {/* Active Fill */}
          <div
            className="h-full bg-accent-500/50"
            style={{ width: `${percentage}%` }}
          />
        </div>
        {/* Input */}
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          className="absolute w-full h-full opacity-0 cursor-pointer z-10"
        />
        {/* Custom Thumb */}
        <div
          className="absolute h-4 w-4 bg-foreground-100 rounded-full shadow-[0_2px_4px_rgba(0,0,0,0.3)] border border-white/50 pointer-events-none transition-transform duration-100 ease-out group-active:scale-110"
          style={{ left: `calc(${percentage}% - 8px)` }}
        />
      </div>
    </div>
  );
}

// Re-using the minimal ColorPicker from previous step (abbreviated here for brevity)
function ColorPicker({ color, onChange }: { color: OklchColor; onChange: (c: OklchColor) => void }) {
  // ... (Same implementation as previous response: Sat/Lum box + Hue Slider)
  // Just ensure the Sat/Lum box has rounded-xl and consistent styling
  const satLumRef = useRef<HTMLDivElement>(null);
  const bgGradient = `
    linear-gradient(to top, oklch(0% ${color.c} ${color.h}), oklch(100% ${color.c} ${color.h})),
    linear-gradient(to right, oklch(50% 0 ${color.h}), oklch(50% 0.3 ${color.h}))
  `;

  const handleSatLumChange = (clientX: number, clientY: number) => {
    if (!satLumRef.current) return;
    const rect = satLumRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(rect.width, clientX - rect.left));
    const y = Math.max(0, Math.min(rect.height, clientY - rect.top));
    onChange({ ...color, c: (x / rect.width) * 0.3, l: 1 - (y / rect.height) });
  };

  return (
    <div className="space-y-3 pt-2">
      <div
        ref={satLumRef}
        className="relative w-full h-20 rounded-xl cursor-crosshair shadow-inner ring-1 ring-black/10 overflow-hidden"
        style={{ background: bgGradient, backgroundBlendMode: 'overlay' }}
        onMouseDown={(e) => {
          handleSatLumChange(e.clientX, e.clientY);
          const move = (ev: MouseEvent) => handleSatLumChange(ev.clientX, ev.clientY);
          const up = () => { window.removeEventListener('mousemove', move); window.removeEventListener('mouseup', up); };
          window.addEventListener('mousemove', move); window.addEventListener('mouseup', up);
        }}
      >
        <div className="absolute w-2.5 h-2.5 bg-transparent border-2 border-white rounded-full shadow-sm transform -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          style={{ left: `${(color.c / 0.3) * 100}%`, top: `${(1 - color.l) * 100}%` }}
        />
      </div>
      <div className="relative h-2.5 w-full rounded-full ring-1 ring-white/5 overflow-hidden">
        <input type="range" min="0" max="360" value={color.h} onChange={(e) => onChange({ ...color, h: parseFloat(e.target.value) })} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" />
        <div className="absolute inset-0" style={{ background: `linear-gradient(to right, oklch(60% 0.2 0), oklch(60% 0.2 60), oklch(60% 0.2 120), oklch(60% 0.2 180), oklch(60% 0.2 240), oklch(60% 0.2 300), oklch(60% 0.2 360))` }} />
        <div className="absolute top-0 bottom-0 w-1 bg-white shadow-sm transform -translate-x-1/2 pointer-events-none" style={{ left: `${(color.h / 360) * 100}%` }} />
      </div>
    </div>
  );
}
