"use client";

import { useEffect, useRef, useState } from "react";
import { useHeader } from "@/lib/header-context";
import { FaPalette, FaFont, FaRulerCombined, FaChevronDown, FaCopy } from "react-icons/fa6";
import { themes } from "@/constants/themes";
import { generateThemePalettes, paletteToCssVars, type OklchColor } from "@/lib/color-utils";
import { cachePalette } from "@/lib/palette-cache";
import { saveThemePreferences, type ThemePreferences } from "@/lib/theme-persistence";
import { generateThemeConfig, copyToClipboard, applyDynamicThemeScales, applyDynamicFontSizeScales, applyDynamicFontWeightScales, applyDynamicFontSizeScalesWithRatio, getScaleName } from "@/lib/config-generator";
import { FaXmark } from "react-icons/fa6";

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
    fontSizeScale,
    setFontSizeScale,
    fontWeightScale,
    setFontWeightScale,
    typeSizeRatio,
    setTypeSizeRatio,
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

  useEffect(() => {
    if (!currentThemeColors) {
      const defaultColors = themes["Vitesse"].dark;
      setLocalColors(defaultColors);
      setCurrentThemeColors(defaultColors);
    } else {
      setLocalColors(currentThemeColors);
    }
  }, [currentThemeColors, setCurrentThemeColors]);

  const applyTheme = (colors: typeof localColors) => {
    const palettes = generateThemePalettes(colors.background, colors.foreground, colors.accent, currentThemeMode);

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
    applyDynamicThemeScales(radius, borderWidth, fontSizeScale, fontWeightScale);
    applyDynamicFontSizeScalesWithRatio(typeSizeRatio, fontSizeScale);
    document.documentElement.style.setProperty("--font-size-scale", `${fontSizeScale}`);
    document.documentElement.style.setProperty("--spacing-scale", `${spacingScale}`);
  }, [radius, fontSizeScale, typeSizeRatio, spacingScale, borderWidth, fontWeightScale]);

  // --- Persist theme preferences when any value changes ---
  useEffect(() => {
    if (localColors) {
      const prefs: ThemePreferences = {
        colors: localColors,
        typography: { fontSizeScale, fontWeightScale, typeSizeRatio },
        layout: { radius, borderWidth, spacingScale },
        mode: currentThemeMode,
      };
      saveThemePreferences(prefs);
    }
  }, [localColors, fontSizeScale, fontWeightScale, typeSizeRatio, radius, borderWidth, spacingScale, currentThemeMode]);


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
        fixed z-[300] w-[320px] h-[450px]
        bg-background-900/80 backdrop-blur-2xl
        rounded-[12px] 
        border-[2px] border-background-700
        shadow-[0_0_0_1px_rgba(0,0,0,0.1),0_20px_50px_-12px_rgba(0,0,0,0.5)]
        overflow-hidden select-none
        transition-shadow duration-200
      `}
      style={{ left: `${panelPosition.x}px`, top: `${panelPosition.y}px` }}
      onMouseDown={handleMouseDown}
    >
      <div
        data-drag-handle
        className="pt-[8px] px-[10px] cursor-grab active:cursor-grabbing"
      >
        <div className="flex items-center justify-between mb-[12px]">
          <div className="flex items-center gap-[4px] px-[10px]">
            <span className="text-[12px] font-bold text-foreground-300 tracking-wide uppercase">Design</span>
          </div>
          <button
            onClick={() => setIsSettingsPanelOpen(false)}
            className="w-[24px] h-[24px] hover:text-foreground-100 cursor-pointer flex items-center justify-center rounded-[6px] hover:bg-background-700 text-foreground-400 transition-colors"
          >
            <FaXmark />
          </button>
        </div>

        {/* Segmented Control */}
        <div className="relative py-[5px] bg-background-800 rounded-[14px] border-[2px] border-background-700 grid grid-cols-3 gap-[10px]">
          {/* Animated Background Pill */}
          <div
            className="absolute top-[2px] bottom-[2px] bg-background-700/80 rounded-[11px] border-[2px] border-background-600 transition-all duration-300 ease-[cubic-bezier(0.25,0.8,0.25,1)]"
            style={{
              width: 'calc(33.33% - 5px)',
              left: activeTab === 'colors' ? '2px' : activeTab === 'typography' ? 'calc(33.33%)' : 'calc(66.66% + 2px)'
            }}
          />

          <TabButton
            isActive={activeTab === 'colors'}
            onClick={() => setActiveTab('colors')}
            icon={FaPalette}
            label="Colors"
          />
          <TabButton
            isActive={activeTab === 'typography'}
            onClick={() => setActiveTab('typography')}
            icon={FaFont}
            label="Type"
          />
          <TabButton
            isActive={activeTab === 'layout'}
            onClick={() => setActiveTab('layout')}
            icon={FaRulerCombined}
            label="Layout"
          />
        </div>
      </div>
      <div className="p-[12px] pt-[10px] space-y-[10px] min-h-[280px]">
        {activeTab === "colors" && (
          <div className="space-y-[8px] animate-in fade-in slide-in-from-right-2 duration-300">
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
          <div className="space-y-[18px] py-[8px] animate-in fade-in slide-in-from-right-2 duration-300">
            <TypeScaleSlider
              value={typeSizeRatio}
              onChange={setTypeSizeRatio}
              fontSizeScale={fontSizeScale}
            />
            <SliderControl
              label="Font Size Scale"
              value={fontSizeScale}
              min={0.85} max={1.15} step={0.05}
              unit="x"
              onChange={setFontSizeScale}
            />
            {/* Visual Preview */}
            <div className="p-[8px] rounded-[10px] bg-background-800/30 border-[2px] border-background-700 space-y-[6px]">
              <p className="text-sm text-foreground-100 font-medium">The quick brown fox</p>
              <p className="text-xs text-foreground-400 leading-relaxed">
                Typography settings affect readability and visual hierarchy across the interface.
              </p>
            </div>
            <SliderControl
              label="Weight Scale"
              value={fontWeightScale}
              min={0.75} max={1.25} step={0.05}
              unit="x"
              onChange={setFontWeightScale}
            />
          </div>
        )}

        {activeTab === "layout" && (
          <div className="space-y-[18px] py-[4px] animate-in fade-in slide-in-from-right-2 duration-300">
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
            {/* Copy Configuration Button */}
            <button
              onClick={async () => {
                const config = generateThemeConfig(radius, borderWidth);
                await copyToClipboard(config);
                setCopyFeedback('Copied!');
                setTimeout(() => setCopyFeedback(null), 2000);
              }}
              className="cursor-pointer w-full mt-[40px] py-[10px] px-[18px] rounded-[10px] bg-background-800 hover:bg-background-700 border-[2px] border-background-700 hover:border-background-600 text-background-300 hover:text-foreground-300 transition-colors text-[13px] font-medium flex items-center justify-center gap-[10px]"
            >
              <FaCopy size={12} />
              {copyFeedback || 'Copy Configuration'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};


function TabButton({ isActive, onClick, icon: Icon, label }: { isActive: boolean; onClick: () => void; icon: React.ComponentType<any>; label: string }) {
  return (
    <button
      onClick={onClick}
      className={`
        relative z-10 cursor-pointer py-[7px] rounded-[10px] flex items-center justify-center gap-[10px] transition-colors duration-200
        ${isActive ? "text-foreground-100" : "text-foreground-500 hover:text-foreground-300"}
      `}
    >
      <Icon size={14} />
      <span className="text-[0.72rem] font-[700]">{label}</span>
    </button>
  );
}

function ColorRow({ type, color, isExpanded, onToggle, onChange }: any) {
  return (
    <div className={`
      group relative rounded-[12px] transition-all duration-300 overflow-hidden border-[2px]
      ${isExpanded
        ? "bg-background-800/80 border-background-700"
        : "bg-transparent border-transparent hover:bg-background-800/40 hover:border-background-600"}
    `}>
      <button
        onClick={onToggle}
        className="w-full flex items-center gap-[10px] p-[8px] outline-none"
      >
        <div className="flex-1 text-left">
          <div className="text-[12px] font-medium text-foreground-200 capitalize leading-none mb-[4px]">{type}</div>
          <div className="text-[12px] text-foreground-500 opacity-60">
            {Math.round(color.l * 100)}% / {color.c.toFixed(2)}
          </div>
        </div>
        <FaChevronDown size={10} className={`text-foreground-500 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} />
      </button>

      <div className={`
        transition-all duration-300 ease-in-out
        ${isExpanded ? "max-h-[160px] opacity-100 pb-[10px]" : "max-h-0 opacity-0"}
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
    <div className="space-y-[8px]">
      <div className="flex justify-between items-center px-[2px]">
        <label className="text-[12px] font-medium text-foreground-300">{label}</label>
        <span className="text-[12px] text-foreground-500 bg-background-800 px-[6px] py-[3px] rounded-[8px] border-[2px] border-background-700">
          {value}{unit}
        </span>
      </div>
      <div className="group relative h-[4px] flex items-center">
        {/* Track Background */}
        <div className="absolute w-full h-[4px] bg-background-800 rounded-[2px] overflow-hidden border[2px] border-background-700">
          {/* Active Fill */}
          <div
            className="h-full bg-background-200"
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
          className="absolute h-[12px] w-[12px] bg-foreground-100 rounded-[10px] border-[2px] border-background-700 pointer-events-none transition-transform duration-100 ease-out group-active:scale-110"
          style={{ left: `calc(${percentage}% - 8px)` }}
        />
      </div>
    </div>
  );
}

function TypeScaleSlider({ value, onChange, fontSizeScale }: { value?: number; onChange: (ratio: number) => void; fontSizeScale: number }) {
  const ratio = value ?? 1.125;
  // New conservative range: 1.067 - 1.2
  const percentage = ((ratio - 1.067) / (1.2 - 1.067)) * 100;
  const scaleName = getScaleName(ratio);

  return (
    <div className="space-y-[8px]">
      <div className="flex justify-between items-center px-[2px]">
        <label className="text-[12px] font-medium text-foreground-300">Type Scale</label>
        <span className="text-[12px] text-foreground-500 bg-background-800 px-[6px] py-[3px] rounded-[8px] border-[2px] border-background-700">
          {scaleName} - {ratio.toFixed(3)}
        </span>
      </div>
      <div className="group relative h-[4px] flex items-center">
        {/* Track Background */}
        <div className="absolute w-full h-[4px] bg-background-800 rounded-[2px] overflow-hidden border[2px] border-background-700">
          {/* Active Fill */}
          <div
            className="h-full bg-background-200"
            style={{ width: `${percentage}%` }}
          />
        </div>
        {/* Input */}
        <input
          type="range"
          min="1.067"
          max="1.2"
          step="0.001"
          value={ratio}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          className="absolute w-full h-full opacity-0 cursor-pointer z-10"
        />
        {/* Custom Thumb */}
        <div
          className="absolute h-[12px] w-[12px] bg-foreground-100 rounded-[10px] border-[2px] border-background-700 pointer-events-none transition-transform duration-100 ease-out group-active:scale-110"
          style={{ left: `calc(${percentage}% - 8px)` }}
        />
      </div>
    </div>
  );
}

function ColorPicker({ color, onChange }: { color: OklchColor; onChange: (c: OklchColor) => void }) {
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
    <div className="space-y-[8px] pt-[8px]">
      <div
        ref={satLumRef}
        className="relative w-full h-[80px] cursor-crosshair ring-1 ring-black/10 overflow-hidden"
        style={{ background: bgGradient, backgroundBlendMode: 'overlay' }}
        onMouseDown={(e) => {
          handleSatLumChange(e.clientX, e.clientY);
          const move = (ev: MouseEvent) => handleSatLumChange(ev.clientX, ev.clientY);
          const up = () => { window.removeEventListener('mousemove', move); window.removeEventListener('mouseup', up); };
          window.addEventListener('mousemove', move); window.addEventListener('mouseup', up);
        }}
      >
        <div className="absolute w-[10px] h-[10px] bg-transparent transform -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          style={{ left: `${(color.c / 0.3) * 100}%`, top: `${(1 - color.l) * 100}%` }}
        />
      </div>
      <div className="px-2">
        <div className="relative h-[10px] w-full rounded-[4px] ring-1 ring-white/5 overflow-hidden">
          <input type="range" min="0" max="360" value={color.h} onChange={(e) => onChange({ ...color, h: parseFloat(e.target.value) })} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" />
          <div className="absolute inset-0" style={{ background: `linear-gradient(to right, oklch(60% 0.2 0), oklch(60% 0.2 60), oklch(60% 0.2 120), oklch(60% 0.2 180), oklch(60% 0.2 240), oklch(60% 0.2 300), oklch(60% 0.2 360))` }} />
          <div className="absolute top-0 bottom-0 w-1 bg-background-600 transform -translate-x-1/2 pointer-events-none" style={{ left: `${(color.h / 360) * 100}%` }} />
        </div>
      </div>
    </div>
  );
}
