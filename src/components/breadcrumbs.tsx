"use client";

import Link from "next/link";
import { Icon } from "@iconify/react";
import { cn } from "@/lib/utils";

export interface BreadcrumbItem {
  label: string;
  href: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
  sticky?: boolean;
}

export function Breadcrumbs({ items, className, sticky = true }: BreadcrumbsProps) {
  return (
    <nav
      className={cn(
        "flex items-center gap-2 text-sm",
        sticky && "sticky top-[3.75rem] px-8 py-4 bg-background-950 border-b border-background-800 z-40",
        className
      )}
      aria-label="Breadcrumb"
    >
      <ol className="flex items-center gap-2">
        {items.map((item, index) => (
          <li key={index} className="flex items-center gap-2">
            {index > 0 && (
              <Icon
                icon="fa7-solid:chevron-right"
                width={14}
                height={14}
                className="text-foreground-600"
              />
            )}
            {index === items.length - 1 ? (
              <span className="text-foreground-400">{item.label}</span>
            ) : (
              <Link
                href={item.href}
                className="text-foreground-400 hover:text-foreground-50 transition-colors"
              >
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
