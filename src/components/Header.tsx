"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { LandingThemeToggle } from "./landing/theme-toggle";
import { SettingsPanel } from "./landing/settings-panel";
import { Logo } from "./ui/logo";
import { Separator } from "./ui/separator";
import { useHeader } from "@/lib/header-context";
import { cn } from "@/lib/utils";
import { Icon } from "@iconify/react";

const navigationData = [
  { name: "showcase", label: "Showcase", href: "showcase" },
  { name: "documentation", label: "Documentation", href: "documentation" },
  { name: "components", label: "Components", href: "components" },
  { name: "tools", label: "Tools", isDropdown: true },
];

const toolsItems = [
  {
    title: "Color Palette Generator",
    description: "Generate beautiful color schemes.",
    href: "/tools/color-palette",
    icon: "fa7-solid:palette"
  },
  {
    title: "Gradient Generator",
    description: "Create smooth CSS gradients easily.",
    href: "/tools/gradient",
    icon: "fa7-solid:fill-drip"
  },
  {
    title: "Icon Finder",
    description: "Search and copy any icon instantly.",
    href: "/tools/icons",
    icon: "fa7-solid:icons"
  },
  {
    title: "Tailwind Config Viewer",
    description: "Preview and explore Tailwind configs.",
    href: "/tools/tailwind-config",
    icon: "fa7-solid:code"
  },
  {
    title: "CSS Gradient Animator",
    description: "Animate gradients with pure CSS.",
    href: "/tools/css-animator",
    icon: "fa7-solid:wand-magic-sparkles"
  },
];

function ToolsDropdown({ isOpen, onMouseEnter, onMouseLeave }: { isOpen: boolean; onMouseEnter: () => void; onMouseLeave: () => void }) {
  return (
    <div
      className={cn(
        "absolute top-full left-0 z-50 bg-background-950",
        "overflow-hidden flex rounded-2xl border-background-700 border",
        "shadow-lg w-96"
      )}
      style={{
        opacity: isOpen ? 1 : 0,
        pointerEvents: isOpen ? "auto" : "none",
      }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div className="w-full px-2 pb-2">
        <div className="grid gap-0 grid-cols-1">
          <div className="flex flex-col">
            <span className="flex text-sm items-center h-14 px-3 text-foreground-50">Utilities</span>
            <Separator style="dashed" color="background" />
            <div className="flex flex-col space-y-1 mt-2">
              {toolsItems.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className={cn(
                    "rounded-xl p-1",
                    "text-foreground-300 hover:bg-background-800",
                    "flex items-center gap-3 group"
                  )}
                >
                  <div className="group-hover:bg-background-600 flex-shrink-0 w-10 h-10 rounded-lg bg-background-800/50 flex items-center justify-center">
                    <Icon icon={item.icon} className="h-5 w-5 text-foreground-100" />
                  </div>
                  <div className="flex flex-col">
                    <div className="font-semibold text-foreground-50 text-sm">{item.title}</div>
                    <div className="text-sm text-foreground-400 mt-0.5">{item.description}</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <>
      <div
        className={cn("fixed bg-background-950 inset-0 z-40 transition-opacity md:hidden")}
        style={{ opacity: isOpen ? 1 : 0, pointerEvents: isOpen ? "auto" : "none" }}
        onClick={onClose}
      />

      {isOpen && (
        <div
          className={cn(
            "fixed top-0 left-0 right-0 z-45 pt-6 border-b-2 border-background-700/60 md:hidden",
            "animate-in slide-in-from-top-2 "
          )}
        >
          <div className="flex flex-col px-2 py-4 space-y-1">
            {navigationData.map((item) => {
              if (item.isDropdown) {
                return (
                  <div key={item.name} className="flex flex-col">
                    <button
                      onClick={() => setExpanded(expanded === item.name ? null : item.name)}
                      className={cn(
                        "inline-flex items-center justify-between w-full rounded-lg px-4 py-3",
                        "font-medium hover:bg-background-800"
                      )}
                    >
                      <span>{item.label}</span>
                      <Icon
                        icon="fa7-solid:chevron-down"
                        className={cn("h-4 w-4 text-foreground-300", expanded === item.name && "rotate-180")}
                        width={9}
                        height={9}
                      />
                    </button>

                    {expanded === item.name && (
                      <div className="flex flex-col rounded-lg mx-2 mb-2">
                        <div className="py-3 space-y-2 text-sm">
                          {toolsItems.map((tool) => (
                            <Link
                              key={tool.title}
                              href={tool.href}
                              onClick={onClose}
                              className={cn(
                                "flex flex-col rounded-md px-3 py-2 text-left",
                                "hover:bg-background-800",
                                "text-foreground-700"
                              )}
                            >
                              <div className="font-semibold">{tool.title}</div>
                              <div className="text-sm text-foreground-300">{tool.description}</div>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.name}
                  href={item.href!}
                  onClick={onClose}
                  className={cn(
                    "inline-flex items-center rounded-lg px-4 py-3",
                    "text-sm hover:bg-background-800"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}

            <Separator style="dashed" color="background" className="my-3" />
          </div>
        </div>
      )}
    </>
  );
}

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isToolsOpen, setIsToolsOpen] = useState(false);
  const hideTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const { isSettingsPanelOpen, setIsSettingsPanelOpen } = useHeader();

  const handleMouseEnter = () => {
    if (hideTimeoutRef.current) clearTimeout(hideTimeoutRef.current);
    setIsToolsOpen(true);
  };

  const handleMouseLeave = () => {
    hideTimeoutRef.current = setTimeout(() => setIsToolsOpen(false), 200);
  };

  return (
    <>
      <div
        className={cn(
          "fixed top-0 left-1/2 -translate-x-1/2 right-0 z-50 w-full h-15 flex items-center justify-between px-4",
          "bg-background-950 border-b border-background-700"
        )}
      />
      <header
        className={cn(
          "mx-auto fixed top-0 left-1/2 -translate-x-1/2 right-0 z-50 w-full h-15 flex items-center justify-between px-4"
        )}
      >
        <div className="flex items-center space-x-4 md:space-x-6">
          <Link href="/" className="mr-6 flex-shrink-0 transition-opacity hover:opacity-80">
            <Logo />
          </Link>

          <nav className="hidden md:flex items-center space-x-2 lg:space-x-4">
            {navigationData.map((item) => {
              if (item.isDropdown) {
                return (
                  <div key={item.name} className="relative">
                    <button
                      onMouseEnter={handleMouseEnter}
                      onMouseLeave={handleMouseLeave}
                      className={cn(
                        "inline-flex items-center rounded-xl px-3 py-2 text-sm",
                        "hover:text-foreground-50 hover:bg-background-800"
                      )}
                    >
                      {item.label}
                      <Icon
                        icon="fa7-solid:chevron-down"
                        className={cn("ml-2 text-foreground-300", isToolsOpen && "rotate-180")}
                        width={13}
                        height={13}
                      />
                    </button>

                    <ToolsDropdown
                      isOpen={isToolsOpen}
                      onMouseEnter={handleMouseEnter}
                      onMouseLeave={handleMouseLeave}
                    />
                  </div>
                );
              }

              return (
                <Link
                  key={item.name}
                  href={item.href!}
                  className={cn(
                    "inline-flex text-sm items-center rounded-xl px-3 py-2",
                    "hover:text-foreground-950 hover:bg-background-800"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center space-x-2 md:space-x-4">
          <button
            onClick={() => setIsSettingsPanelOpen(!isSettingsPanelOpen)}
            className="z-[250] cursor-pointer bg rounded-xl hover:bg-theme-border/30 p-2"
            aria-label="Open settings"
            title="Open theme settings"
          >
            <Icon icon="fa7-solid:sliders" />
          </button>
          <LandingThemeToggle />
          <button
            onClick={() => setIsMobileMenuOpen((v) => !v)}
            className="md:hidden flex items-center justify-center rounded-lg p-2 text-foreground-300 hover:bg-background-800"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          >
            <Icon icon={isMobileMenuOpen ? "mdi:close" : "mdi:menu"} width="24" height="24" />
          </button>
        </div>
      </header>

      <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
      <SettingsPanel />

      <div className="h-15" />
    </>
  );
}
