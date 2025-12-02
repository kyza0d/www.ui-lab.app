"use client"

import * as React from "react"
import { cva } from "class-variance-authority"

import { cn } from "@/lib/utils"

const separatorVariants = cva("flex-shrink-0", {
  variants: {
    orientation: {
      horizontal: "h-px w-full",
      vertical: "h-full w-px",
    },
    style: {
      solid: "",
      dashed: "",
      dotted: "",
      gradient: "",
    },
    color: {
      foreground: "",
      "foreground-light": "",
      "foreground-muted": "",
      background: "",
      "background-light": "",
      accent: "",
      "accent-light": "",
    },
  },
  compoundVariants: [
    // Solid variants with background color
    { style: "solid", color: "foreground", className: "bg-foreground-200" },
    {
      style: "solid",
      color: "foreground-light",
      className: "bg-foreground-100",
    },
    {
      style: "solid",
      color: "foreground-muted",
      className: "bg-foreground-300",
    },
    { style: "solid", color: "background", className: "bg-background-600" },
    {
      style: "solid",
      color: "background-light",
      className: "bg-background-600",
    },
    { style: "solid", color: "accent", className: "bg-accent-400" },
    { style: "solid", color: "accent-light", className: "bg-accent-300" },

    // Dashed horizontal variants with background-image
    {
      style: "dashed",
      orientation: "horizontal",
      color: "foreground",
      className:
        "text-foreground-200 [background-image:repeating-linear-gradient(to_right,currentColor_0px,currentColor_6px,transparent_6px,transparent_12px)]",
    },
    {
      style: "dashed",
      orientation: "horizontal",
      color: "foreground-light",
      className:
        "text-foreground-100 [background-image:repeating-linear-gradient(to_right,currentColor_0px,currentColor_6px,transparent_6px,transparent_12px)]",
    },
    {
      style: "dashed",
      orientation: "horizontal",
      color: "foreground-muted",
      className:
        "text-foreground-300 [background-image:repeating-linear-gradient(to_right,currentColor_0px,currentColor_6px,transparent_6px,transparent_12px)]",
    },
    {
      style: "dashed",
      orientation: "horizontal",
      color: "background",
      className:
        "text-background-600 [background-image:repeating-linear-gradient(to_right,currentColor_0px,currentColor_6px,transparent_6px,transparent_12px)]",
    },
    {
      style: "dashed",
      orientation: "horizontal",
      color: "background-light",
      className:
        "text-background-600 [background-image:repeating-linear-gradient(to_right,currentColor_0px,currentColor_6px,transparent_6px,transparent_12px)]",
    },
    {
      style: "dashed",
      orientation: "horizontal",
      color: "accent",
      className:
        "text-accent-400 [background-image:repeating-linear-gradient(to_right,currentColor_0px,currentColor_6px,transparent_6px,transparent_12px)]",
    },
    {
      style: "dashed",
      orientation: "horizontal",
      color: "accent-light",
      className:
        "text-accent-300 [background-image:repeating-linear-gradient(to_right,currentColor_0px,currentColor_6px,transparent_6px,transparent_12px)]",
    },

    // Dashed vertical variants with background-image
    {
      style: "dashed",
      orientation: "vertical",
      color: "foreground",
      className:
        "text-foreground-200 [background-image:repeating-linear-gradient(to_bottom,currentColor_0px,currentColor_6px,transparent_6px,transparent_12px)]",
    },
    {
      style: "dashed",
      orientation: "vertical",
      color: "foreground-light",
      className:
        "text-foreground-100 [background-image:repeating-linear-gradient(to_bottom,currentColor_0px,currentColor_6px,transparent_6px,transparent_12px)]",
    },
    {
      style: "dashed",
      orientation: "vertical",
      color: "foreground-muted",
      className:
        "text-foreground-300 [background-image:repeating-linear-gradient(to_bottom,currentColor_0px,currentColor_6px,transparent_6px,transparent_12px)]",
    },
    {
      style: "dashed",
      orientation: "vertical",
      color: "background",
      className:
        "text-background-600 [background-image:repeating-linear-gradient(to_bottom,currentColor_0px,currentColor_6px,transparent_6px,transparent_12px)]",
    },
    {
      style: "dashed",
      orientation: "vertical",
      color: "background-light",
      className:
        "text-background-600 [background-image:repeating-linear-gradient(to_bottom,currentColor_0px,currentColor_6px,transparent_6px,transparent_12px)]",
    },
    {
      style: "dashed",
      orientation: "vertical",
      color: "accent",
      className:
        "text-accent-400 [background-image:repeating-linear-gradient(to_bottom,currentColor_0px,currentColor_6px,transparent_6px,transparent_12px)]",
    },
    {
      style: "dashed",
      orientation: "vertical",
      color: "accent-light",
      className:
        "text-accent-300 [background-image:repeating-linear-gradient(to_bottom,currentColor_0px,currentColor_6px,transparent_6px,transparent_12px)]",
    },

    // Dotted horizontal variants
    {
      style: "dotted",
      orientation: "horizontal",
      color: "foreground",
      className:
        "text-foreground-200 [background-image:radial-gradient(circle,currentColor_2px,currentColor_2px,transparent_2px,transparent_14px)] [background-size:14px_100%] [background-position:0_center]",
    },
    {
      style: "dotted",
      orientation: "horizontal",
      color: "accent",
      className:
        "text-accent-400 [background-image:radial-gradient(circle,currentColor_2px,currentColor_2px,transparent_2px,transparent_14px)] [background-size:14px_100%] [background-position:0_center]",
    },
    {
      style: "dotted",
      orientation: "horizontal",
      color: "background",
      className:
        "text-background-600 [background-image:radial-gradient(circle,currentColor_2px,currentColor_2px,transparent_2px,transparent_14px)] [background-size:14px_100%] [background-position:0_center]",
    },

    // Dotted vertical variants
    {
      style: "dotted",
      orientation: "vertical",
      color: "foreground",
      className:
        "text-foreground-200 [background-image:radial-gradient(circle,currentColor_2px,currentColor_2px,transparent_2px,transparent_14px)] [background-size:100%_14px] [background-position:center_0]",
    },
    {
      style: "dotted",
      orientation: "vertical",
      color: "accent",
      className:
        "text-accent-400 [background-image:radial-gradient(circle,currentColor_2px,currentColor_2px,transparent_2px,transparent_14px)] [background-size:100%_14px] [background-position:center_0]",
    },
    {
      style: "dotted",
      orientation: "vertical",
      color: "background",
      className:
        "text-background-600 [background-image:radial-gradient(circle,currentColor_2px,currentColor_2px,transparent_2px,transparent_14px)] [background-size:100%_14px] [background-position:center_0]",
    },

    // Gradient variants
    {
      style: "gradient",
      color: "foreground",
      className: "bg-gradient-to-r from-transparent via-foreground-200 to-transparent",
    },
    {
      style: "gradient",
      color: "accent",
      className: "bg-gradient-to-r from-transparent via-accent-400 to-transparent",
    },
  ],
  defaultVariants: {
    orientation: "horizontal",
    style: "solid",
    color: "foreground",
  },
})

export interface SeparatorProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "color" | "style"> {
  orientation?: "horizontal" | "vertical"
  style?: "solid" | "dashed" | "dotted" | "gradient"
  color?:
  | "foreground"
  | "foreground-light"
  | "foreground-muted"
  | "background"
  | "background-light"
  | "accent"
  | "accent-light"
}

const Separator = React.forwardRef<HTMLDivElement, SeparatorProps>(
  ({ className, orientation, style, color, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        separatorVariants({ orientation, style, color, className })
      )}
      {...props}
    />
  )
)
Separator.displayName = "Separator"

export { Separator, separatorVariants }
