"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { getComponentsGroupedByCategory, categoryLabels, type ComponentCategory } from "@/lib/component-registry";
import { useSidebarSearch } from "@/hooks/useSidebarSearch";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { FaMagnifyingGlass } from "react-icons/fa6";

type MainNavItem = "documentation" | "components" | "customization";

interface SidebarSection {
  label: string;
  items: Array<{
    id: string;
    label: string;
  }>;
}

function getMainNav(): Array<{
  id: MainNavItem;
  label: string;
}> {
  return [
    { id: "documentation", label: "Documentation" },
    { id: "components", label: "Components" },
    { id: "customization", label: "Customization" },
  ];
}

function getDocumentationSections(): SidebarSection[] {
  return [
    {
      label: "Getting Started",
      items: [
        { id: "overview", label: "Overview" },
        { id: "installation", label: "Installation" },
        { id: "usage", label: "Usage" },
      ],
    },
  ];
}

function getComponentSections(): SidebarSection[] {
  const groupedComponents = getComponentsGroupedByCategory();
  return Object.entries(groupedComponents)
    .filter(([, components]) => components.length > 0)
    .map(([category, components]) => ({
      label: categoryLabels[category as ComponentCategory] || category,
      items: components.map((comp) => ({
        id: comp.id,
        label: comp.name,
      })),
    }));
}

function getCustomizationSections(): SidebarSection[] {
  return [
    {
      label: "Customization",
      items: [
        { id: "theming", label: "Theming" },
        { id: "typography", label: "Typography" },
        { id: "icons", label: "Icons" },
      ],
    },
  ];
}

function getActiveSectionForPathname(pathname: string): MainNavItem {
  if (pathname.startsWith("/docs")) return "documentation";
  if (pathname.startsWith("/customize")) return "customization";
  return "components";
}

function getSectionsForNav(nav: MainNavItem): SidebarSection[] {
  switch (nav) {
    case "documentation":
      return getDocumentationSections();
    case "customization":
      return getCustomizationSections();
    case "components":
    default:
      return getComponentSections();
  }
}

function getHrefForItem(activeNav: MainNavItem, itemId: string): string {
  switch (activeNav) {
    case "documentation":
      return itemId === "overview" ? "/docs" : `/docs/${itemId}`;
    case "customization":
      return itemId === "theming" ? "/customize" : `/customize/${itemId}`;
    case "components":
    default:
      return itemId === "overview" ? "/components" : `/components/${itemId}`;
  }
}

function isItemActive(itemId: string, pathname: string, activeNav: MainNavItem): boolean {
  const href = getHrefForItem(activeNav, itemId);
  if (href === pathname) return true;
  if (itemId === "overview" && pathname === (activeNav === "documentation" ? "/docs" : activeNav === "customization" ? "/customize" : "/components")) {
    return true;
  }
  return pathname.includes(`/${itemId}`);
}

export function Sidebar() {
  const pathname = usePathname();
  const mainNav = getMainNav();
  const activeNav = getActiveSectionForPathname(pathname);
  const [searchQuery, setSearchQuery] = useState("");
  const { resultCounts, allResults } = useSidebarSearch(searchQuery);

  const isSearching = searchQuery.trim().length > 0;
  const sections = isSearching ? [] : getSectionsForNav(activeNav);

  const getResultLink = (result: typeof allResults[0]) => {
    switch (result.type) {
      case "documentation":
        return result.id === "overview" ? "/docs" : `/docs/${result.id}`;
      case "customization":
        return result.id === "theming" ? "/customize" : `/customize/${result.id}`;
      case "component":
      default:
        return `/components/${result.id}`;
    }
  };

  return (
    <aside className="hidden md:flex border-r min-w-60 border-background-700 sticky top-15 overflow-y-auto h-[calc(100vh-3.75rem)] flex-col">
      <div className="sticky top-0 z-10 bg-background-950 px-3 py-3">
        <Input
          type="text"
          prefixIcon={< FaMagnifyingGlass size={12} />}
          placeholder="Search docs & components..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          variant="default"
          size="sm"
        />
      </div>

      <nav className="flex-1 overflow-y-auto py-2 px-3 space-y-8">
        {/* Main Navigation with Result Counts */}
        <div className="space-y-1 pb-2 mb-4 border-b border-background-700">
          {mainNav.map((nav) => {
            const href =
              nav.id === "documentation"
                ? "/docs"
                : nav.id === "customization"
                  ? "/customize"
                  : "/components";
            const isActive = activeNav === nav.id;
            const count = isSearching ? resultCounts[nav.id as keyof typeof resultCounts] : null;

            return (
              <Link
                key={nav.id}
                href={href}
                className={cn(
                  "flex items-center justify-between px-3 py-2 text-sm font-medium rounded-md transition-colors",
                  isActive
                    ? "text-foreground-50 bg-background-800"
                    : "text-foreground-400 hover:text-foreground-300 hover:bg-background-900"
                )}
              >
                <span>{nav.label}</span>
                {count !== null && count > 0 && (
                  <Badge size="sm" pill>
                    {count}
                  </Badge>
                )}
              </Link>
            );
          })}
        </div>

        {/* Search Results or Contextual Sections */}
        {isSearching ? (
          <div className="space-y-1">
            {allResults.length === 0 ? (
              <div className="text-sm text-foreground-400 text-center py-6">
                No results found for "{searchQuery}"
              </div>
            ) : (
              allResults.map((result) => (
                <Link
                  key={`${result.type}-${result.id}`}
                  href={getResultLink(result)}
                  className="block px-3 py-2 text-sm rounded-md transition-colors text-foreground-400 hover:text-foreground-300 hover:bg-background-800"
                >
                  <div className="font-medium text-foreground-200">{result.label}</div>
                  <div className="text-sm text-foreground-500">{result.category}</div>
                </Link>
              ))
            )}
          </div>
        ) : (
          <div className="space-y-6">
            {sections.map((section) => (
              <div key={section.label}>
                <span className="text-sm text-foreground-200">{section.label}</span>
                <div className="space-y-0 mt-1.5">
                  {section.items.map((item) => {
                    const active = isItemActive(item.id, pathname, activeNav);
                    const href = getHrefForItem(activeNav, item.id);

                    return (
                      <Link
                        key={item.id}
                        href={href}
                        className={cn(
                          "block px-3 py-1.5 text-sm rounded-md transition-colors",
                          active
                            ? "text-foreground-50 bg-background-800 font-semibold"
                            : "text-foreground-400 hover:text-foreground-300"
                        )}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </nav>
    </aside>
  );
}
