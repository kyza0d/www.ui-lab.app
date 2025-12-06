"use client";

import React, { useState, useCallback } from "react";
import { CommandPalette } from "@/components/ui/command-palette";
import { useCommandPalette } from "@/hooks/use-command-palette";

export const CommandPaletteProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const { commands } = useCommandPalette();

  const handleOpenChange = useCallback((open: boolean) => {
    setIsOpen(open);
  }, []);

  return (
    <>
      {children}
      <CommandPalette
        open={isOpen}
        onOpenChange={handleOpenChange}
        commands={commands}
        placeholder="Search commands, components, or pages..."
        emptyStateMessage="No commands found."
        showCategories={true}
        closeOnExecute={true}
        enableSmartSearch={true}
      />
    </>
  );
};
