"use client";

import { useEffect, useRef, useState, memo } from "react";
import { useHeader } from "@/lib/header-context";
import { FaPalette, FaFont, FaRulerCombined, FaChevronDown, FaCopy, FaXmark } from "react-icons/fa6";
import { themes, type SimpleThemeColors } from "@/constants/themes";
import { type OklchColor, type SemanticColorType, type HueRange } from "@/lib/color-utils";
import { getScaleName } from "@/lib/config-generator";
import { useThemeStorage, type TypographyConfig, type LayoutConfig } from "@/hooks/use-theme-storage";
import { useThemeConfiguration } from "@/hooks/use-theme-configuration";

// Types for configuration options
type ConfigTab = "colors" | "typography" | "layout";

interface TabButtonProps {
  isActive: boolean;
  onClick: () => void;
  icon: React.ComponentType<{ size?: number }>;
  label: string;
}

interface ColorRowProps {
  type: "background" | "foreground" | "accent" | "success" | "error" | "warning" | "info";
  color: OklchColor;
  isExpanded: boolean;
  onToggle: () => void;
  onChange: (color: OklchColor) => void;
  chromaLimit?: number;
  onChromaLimitChange?: (limit: number) => void;
  hueRange?: HueRange;
}

interface SliderControlProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit: string;
  onChange: (value: number) => void;
}

interface TypeScaleSliderProps {
  value?: number;
  onChange: (ratio: number) => void;
  fontSizeScale: number;
}

interface ColorPickerProps {
  color: OklchColor;
  onChange: (color: OklchColor) => void;
  hueRange?: HueRange;
}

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
    isThemeInitialized,
  } = useHeader();

  const panelRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ x: number; y: number; mouseX: number; mouseY: number } | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  // State
  const [activeTab, setActiveTab] = useState<ConfigTab>("colors");
  const [localColors, setLocalColors] = useState(currentThemeColors || themes["Vitesse"].dark);
  const [expandedColor, setExpandedColor] = useState<"accent" | "background" | "foreground" | "success" | "error" | "warning" | "info" | null>(null);
  const [copyFeedback, setCopyFeedback] = useState<string | null>(null);

  // Sync local state with context when theme loads from storage
  useEffect(() => {
    if (isThemeInitialized && currentThemeColors) {
      setLocalColors(currentThemeColors);
    }
  }, [isThemeInitialized, currentThemeColors]);

  // Use the storage hook to handle all persistence operations
  const { applyAndPersistColors, applyAndPersistTypography, applyAndPersistLayout } =
    useThemeStorage({
      onColorsChange: setCurrentThemeColors,
      onTypographyChange: (config) => {
        setFontSizeScale(config.fontSizeScale);
        setFontWeightScale(config.fontWeightScale);
        setTypeSizeRatio(config.typeSizeRatio);
      },
      onLayoutChange: (config) => {
        setRadius(config.radius);
        setBorderWidth(config.borderWidth);
        setSpacingScale(config.spacingScale);
      },
      currentThemeMode,
    });

  // Use theme configuration hook to apply typography/layout DOM updates
  useThemeConfiguration({
    typography: {
      fontSizeScale,
      fontWeightScale,
      typeSizeRatio,
    },
    layout: {
      radius,
      borderWidth,
      spacingScale,
    },
  });

  // Handle color changes: update local state and persist immediately
  const handleColorChange = (type: "background" | "foreground" | "accent" | SemanticColorType, newColor: OklchColor) => {
    const updated = { ...localColors };

    if (type === "background" || type === "foreground" || type === "accent") {
      (updated as any)[type] = newColor;
    } else {
      // Semantic color - update both light and dark modes
      if (!updated.semantic) {
        updated.semantic = {} as any;
      }
      const existing = (updated.semantic as any)[type] || { light: {}, dark: {} };
      (updated.semantic as any)[type] = {
        ...existing,
        light: { ...existing.light, color: newColor },
        dark: { ...existing.dark, color: newColor },
      };
    }

    console.debug(`[SettingsPanel] Color changed - ${type}:`, newColor);
    setLocalColors(updated);
    // Persist to localStorage and apply to DOM immediately
    applyAndPersistColors(updated);
  };

  const handleChromaLimitChange = (type: SemanticColorType, chromaLimit: number) => {
    const updated = { ...localColors };
    if (!updated.semantic) {
      updated.semantic = {} as any;
    }
    const existing = (updated.semantic as any)[type] || { light: {}, dark: {} };
    (updated.semantic as any)[type] = {
      ...existing,
      light: { ...existing.light, chromaLimit },
      dark: { ...existing.dark, chromaLimit },
    };
    setLocalColors(updated);
    // Persist to localStorage and apply to DOM immediately
    applyAndPersistColors(updated);
  };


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
        fixed z-[300] w-[400px] h-fit
        bg-background-900
        rounded-[12px] px-[6px]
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
        className="pt-[8px] cursor-grab active:cursor-grabbing"
      >
        <div className="flex items-center justify-end mb-[12px]">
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
      <div className="pt-[10px] space-y-[10px] min-h-[280px]">
        {activeTab === "colors" && (
          <div className="space-y-[8px] animate-in fade-in slide-in-from-right-2 duration-300">
            {(["background", "foreground", "accent"] as const).map((colorType) => (
              <ColorRow
                key={colorType}
                type={colorType}
                color={localColors[colorType]}
                isExpanded={expandedColor === colorType}
                onToggle={() => setExpandedColor(expandedColor === colorType ? null : colorType)}
                onChange={(c: OklchColor) => handleColorChange(colorType, c)}
              />
            ))}
            {/* Semantic Colors Section */}
            <div className="pt-[8px] mt-[4px] border-t border-background-700">
              <div className="text-[10px] font-bold text-foreground-500 px-[8px] mb-[8px]">Semantic</div>
              {(["success", "error", "warning", "info"] as const).map((colorType) => {
                const semanticConfig = localColors.semantic?.[colorType];
                // Get color from current theme mode
                const modeConfig = currentThemeMode === "light" ? semanticConfig?.light : semanticConfig?.dark;
                const semanticColor = modeConfig?.color;
                const chromaLimit = modeConfig?.chromaLimit ?? 0.025;
                const hueRange = semanticConfig?.hueRange;

                if (!semanticColor) return null;

                return (
                  <ColorRow
                    key={colorType}
                    type={colorType}
                    color={semanticColor}
                    isExpanded={expandedColor === colorType}
                    onToggle={() => setExpandedColor(expandedColor === colorType ? null : colorType)}
                    onChange={(c: OklchColor) => handleColorChange(colorType, c)}
                    chromaLimit={chromaLimit}
                    onChromaLimitChange={(limit) => handleChromaLimitChange(colorType, limit)}
                    hueRange={hueRange}
                  />
                );
              })}
            </div>
          </div>
        )}

        {activeTab === "typography" && (
          <div className="space-y-[18px] py-[8px] animate-in fade-in slide-in-from-right-2 duration-300">
            <TypeScaleSlider
              value={typeSizeRatio}
              onChange={(ratio) => {
                applyAndPersistTypography({
                  fontSizeScale,
                  fontWeightScale,
                  typeSizeRatio: ratio,
                });
              }}
              fontSizeScale={fontSizeScale}
            />
            <SliderControl
              label="Font Size Scale"
              value={fontSizeScale}
              min={0.85} max={1.15} step={0.05}
              unit="x"
              onChange={(scale) => {
                applyAndPersistTypography({
                  fontSizeScale: scale,
                  fontWeightScale,
                  typeSizeRatio,
                });
              }}
            />
            <SliderControl
              label="Weight Scale"
              value={fontWeightScale}
              min={0.75} max={1.25} step={0.05}
              unit="x"
              onChange={(scale) => {
                applyAndPersistTypography({
                  fontSizeScale,
                  fontWeightScale: scale,
                  typeSizeRatio,
                });
              }}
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
              onChange={(value) => {
                applyAndPersistLayout({
                  radius: value,
                  borderWidth,
                  spacingScale,
                });
              }}
            />
            <SliderControl
              label="Border Width"
              value={borderWidth}
              min={0} max={4} step={0.5}
              unit="px"
              onChange={(value) => {
                applyAndPersistLayout({
                  radius,
                  borderWidth: value,
                  spacingScale,
                });
              }}
            />
            <SliderControl
              label="Spacing Density"
              value={spacingScale}
              min={0.75} max={1.25} step={0.05}
              unit="x"
              onChange={(value) => {
                applyAndPersistLayout({
                  radius,
                  borderWidth,
                  spacingScale: value,
                });
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
};


const TabButton = memo(({ isActive, onClick, icon: Icon, label }: TabButtonProps) => (
  <button
    onClick={onClick}
    className={`
      relative z-10 cursor-pointer py-[7px] rounded-[10px] flex items-center justify-center gap-[10px] transition-colors duration-200
      ${isActive ? "text-foreground-100" : "text-foreground-500 hover:text-foreground-300"}
    `}
  >
    <Icon size={14} />
    <span className="text-[12px] font-[700]">{label}</span>
  </button>
));

const ColorRow = memo(({ type, color, isExpanded, onToggle, onChange, chromaLimit, onChromaLimitChange, hueRange }: ColorRowProps) => {
  const isSemanticColor = ["success", "error", "warning", "info"].includes(type);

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
            {Math.round(color.l * 100)}% / {color.c.toFixed(2)}{isSemanticColor && chromaLimit ? ` (max: ${chromaLimit.toFixed(3)})` : ""} {hueRange && `(${hueRange.label})`}
          </div>
        </div>
        <FaChevronDown size={10} className={`text-foreground-500 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} />
      </button>

      <div className={`
        transition-all duration-300 ease-in-out
        ${isExpanded ? "max-h-[240px] opacity-100 pb-[10px]" : "max-h-0 opacity-0"}
      `}>
        <ColorPicker color={color} onChange={onChange} hueRange={hueRange} />
        {isSemanticColor && onChromaLimitChange && chromaLimit !== undefined && (
          <div className="px-[8px] pt-[8px]">
            <SliderControl
              label="Chroma Limit"
              value={chromaLimit}
              min={0.005}
              max={0.05}
              step={0.001}
              unit=""
              onChange={onChromaLimitChange}
            />
          </div>
        )}
      </div>
    </div>
  );
});

const SliderControl = memo(({ label, value, min, max, step, unit, onChange }: SliderControlProps) => {
  const percentage = ((value - min) / (max - min)) * 100;

  return (
    <div className="space-y-[8px]">
      <div className="flex justify-between items-center">
        <label className="text-[12px] font-semibold text-foreground-300">{label}</label>
        <span className="text-[12px] text-foreground-500 bg-background-800 px-[9px] py-[3px] rounded-[8px] border-[2px] border-background-700">
          {value}{unit}
        </span>
      </div>
      <div className="group relative h-[4px] flex items-center">
        <div className="absolute w-full h-[4px] bg-background-800 rounded-[2px] overflow-hidden border[2px] border-background-700">
          <div
            className="h-full bg-background-200"
            style={{ width: `${percentage}%` }}
          />
        </div>
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          className="absolute w-full h-full opacity-0 cursor-pointer z-10"
        />
        <div
          className="absolute h-[12px] w-[12px] bg-foreground-100 rounded-[10px] border-[2px] border-background-700 pointer-events-none transition-transform duration-100 ease-out group-active:scale-110"
          style={{ left: `calc(${percentage}% - 8px)` }}
        />
      </div>
    </div>
  );
});

const TypeScaleSlider = memo(({ value, onChange, fontSizeScale }: TypeScaleSliderProps) => {
  const ratio = value ?? 1.2;
  const percentage = ((ratio - 1.067) / (1.2 - 1.067)) * 100;
  const scaleName = getScaleName(ratio);

  return (
    <div className="space-y-[8px]">
      <div className="flex justify-between items-center px-[2px]">
        <label className="text-[12px] font-medium text-foreground-300">Type Scale</label>
        <span className="text-[12px] text-foreground-500 bg-background-800 px-[9px] py-[3px] rounded-[8px] border-[2px] border-background-700">
          {scaleName} - {ratio.toFixed(3)}
        </span>
      </div>
      <div className="group relative h-[4px] flex items-center">
        <div className="absolute w-full h-[4px] bg-background-800 rounded-[2px] overflow-hidden border[2px] border-background-700">
          <div
            className="h-full bg-background-200"
            style={{ width: `${percentage}%` }}
          />
        </div>
        <input
          type="range"
          min="1.067"
          max="1.2"
          step="0.001"
          value={ratio}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          className="absolute w-full h-full opacity-0 cursor-pointer z-10"
        />
        <div
          className="absolute h-[12px] w-[12px] bg-foreground-100 rounded-[10px] border-[2px] border-background-700 pointer-events-none transition-transform duration-100 ease-out group-active:scale-110"
          style={{ left: `calc(${percentage}% - 8px)` }}
        />
      </div>
    </div>
  );
});

const ColorPicker = memo(({ color, onChange, hueRange }: ColorPickerProps) => {
  const constrainHue = (hue: number): number => {
    if (!hueRange) return hue;
    return Math.max(hueRange.min, Math.min(hueRange.max, hue));
  };

  return (
    <div className="space-y-[8px] pt-[8px] px-[8px]">
      {/* Hue Slider */}
      <div>
        <label className="text-[11px] font-semibold text-foreground-400">Hue</label>
        <div className="relative h-[10px] w-full rounded-[4px] ring-1 ring-white/5 overflow-hidden mt-[4px]">
          <input
            type="range"
            min={hueRange?.min ?? "0"}
            max={hueRange?.max ?? "360"}
            value={constrainHue(color.h)}
            onChange={(e) => onChange({ ...color, h: constrainHue(parseFloat(e.target.value)) })}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
          />
          <div
            className="absolute inset-0"
            style={{
              background: hueRange
                ? `linear-gradient(to right, ${Array.from({ length: 11 }, (_, i) => {
                  const hue = hueRange.min + ((hueRange.max - hueRange.min) * i / 10);
                  return `oklch(60% 0.2 ${hue})`;
                }).join(', ')})`
                : `linear-gradient(to right, oklch(60% 0.2 0), oklch(60% 0.2 60), oklch(60% 0.2 120), oklch(60% 0.2 180), oklch(60% 0.2 240), oklch(60% 0.2 300), oklch(60% 0.2 360))`
            }}
          />
          <div
            className="absolute top-0 bottom-0 w-1 bg-background-600 transform -translate-x-1/2 pointer-events-none"
            style={{ left: `${hueRange ? ((constrainHue(color.h) - hueRange.min) / (hueRange.max - hueRange.min)) * 100 : (color.h / 360) * 100}%` }}
          />
        </div>
      </div>

      {/* Chroma Slider */}
      <div>
        <label className="text-[11px] font-semibold text-foreground-400">Saturation</label>
        <div className="relative h-[10px] w-full rounded-[4px] ring-1 ring-white/5 overflow-hidden mt-[4px]">
          <input
            type="range"
            min="0"
            max="0.3"
            step="0.01"
            value={color.c}
            onChange={(e) => onChange({ ...color, c: parseFloat(e.target.value) })}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
          />
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(to right, oklch(${color.l * 100}% 0 ${color.h}), oklch(${color.l * 100}% 0.3 ${color.h}))`
            }}
          />
          <div
            className="absolute top-0 bottom-0 w-1 bg-background-600 transform -translate-x-1/2 pointer-events-none"
            style={{ left: `${(color.c / 0.3) * 100}%` }}
          />
        </div>
      </div>

      {/* Lightness Slider */}
      <div>
        <label className="text-[11px] font-semibold text-foreground-400">Lightness</label>
        <div className="relative h-[10px] w-full rounded-[4px] ring-1 ring-white/5 overflow-hidden mt-[4px]">
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={color.l}
            onChange={(e) => onChange({ ...color, l: parseFloat(e.target.value) })}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
          />
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(to right, oklch(0% ${color.c} ${color.h}), oklch(100% ${color.c} ${color.h}))`
            }}
          />
          <div
            className="absolute top-0 bottom-0 w-1 bg-background-600 transform -translate-x-1/2 pointer-events-none"
            style={{ left: `${color.l * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
});
