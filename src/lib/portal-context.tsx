"use client";

import React, { createContext, useContext, useRef, useEffect } from "react";

const PortalContext = createContext<HTMLElement | null>(null);

export function PortalProvider({ children }: { children: React.ReactNode }) {
  const portalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!portalRef.current) return;

    // Use MutationObserver to dynamically adjust pointer-events
    const observer = new MutationObserver(() => {
      if (!portalRef.current) return;

      // Check if there are any visible child elements
      const hasVisibleChildren = Array.from(portalRef.current.children).some(
        (child) => {
          const style = window.getComputedStyle(child);
          return style.display !== "none" && style.visibility !== "hidden";
        }
      );

      // Only enable pointer events if there are visible children
      portalRef.current.style.pointerEvents = hasVisibleChildren ? "auto" : "none";
    });

    observer.observe(portalRef.current, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["class", "style", "data-state"]
    });

    return () => observer.disconnect();
  }, []);

  return (
    <PortalContext.Provider value={portalRef.current}>
      {children}
      <div
        ref={portalRef}
        id="portal-root"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          zIndex: 999999,
          pointerEvents: "none"
        }}
      />
    </PortalContext.Provider>
  );
}

export function usePortalContainer() {
  const container = useContext(PortalContext);
  return container;
}
