"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { componentRegistry } from "@/lib/component-registry";

const sidebarSections = [
  {
    label: "Getting Started",
    items: [
      { id: "overview", label: "Overview" },
      { id: "installation", label: "Installation" },
      { id: "usage", label: "Usage" },
    ],
  },
  {
    label: "Components",
    items: componentRegistry.map((comp) => ({
      id: comp.id,
      label: comp.name,
    })),
  },
];

export function Sidebar() {
  const pathname = usePathname();

  const isActive = (itemId: string): boolean => {
    if (itemId === "overview") {
      return pathname === "/components";
    }
    return pathname.includes(`/components/${itemId}`);
  };

  return (
    <aside className="border-r min-w-60 border-background-700 sticky top-15 overflow-y-auto py-8 px-5 h-[calc(100vh-3.75rem)]">
      <nav className="space-y-6">
        {sidebarSections.map((section) => (
          <div key={section.label}>
            <span className="text-md text-foreground-50">{section.label}</span>
            <div className="space-y-0 mt-2">
              {section.items.map((item) => {
                const active = isActive(item.id);
                const href =
                  item.id === "overview"
                    ? "/components"
                    : `/components/${item.id}`;

                return (
                  <Link
                    key={item.id}
                    href={href}
                    className={cn(
                      "block px-2 py-1.5 text-sm rounded-md",
                      active
                        ? "text-accent-600 bg-background-800"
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
      </nav>
    </aside>
  );
}
