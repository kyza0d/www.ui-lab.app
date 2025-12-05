"use client";
import React, { useRef, useEffect } from "react";
import { useToastStore, ToastPosition } from "./store";
import { Toast } from "./toast";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const COLLAPSED_HEIGHT = 120;
const COLLAPSED_GAP = 8;
const EXPANDED_GAP = 8;
const MAX_VISIBLE = 4;
const MAX_CONTAINER_HEIGHT = 560;

const positionConfig: Record<ToastPosition, any> = {
  "top-left": { top: "1.5rem", left: "1.5rem" },
  top: { top: "1.5rem", left: "50%", transform: "translateX(-50%)" },
  "top-right": { top: "1.5rem", right: "1.5rem" },
  "bottom-left": { bottom: "1.5rem", left: "1.5rem" },
  bottom: { bottom: "1.5rem", left: "50%", transform: "translateX(-50%)" },
  "bottom-right": { bottom: "1.5rem", right: "1.5rem" },
};

const ToastContainer: React.FC<{ position: ToastPosition; toasts: any[] }> = ({
  position,
  toasts,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const refs = useRef<Map<string, HTMLDivElement>>(new Map());
  const hoveredId = useRef<string | null>(null);
  const layoutTl = useRef<gsap.core.Timeline>(null);
  const hoverTl = useRef<gsap.core.Timeline>(null);

  const isTop = position.startsWith("top");
  const dir = isTop ? -1 : 1; // direction multiplier

  const containerSpawnDirection = toasts.length > 0 ? (toasts[0].spawnDirection || 'top') : 'top';
  const ordered = containerSpawnDirection === 'bottom' ? [...toasts].reverse() : toasts;

  const getLayout = () => {
    const els = ordered.map((t) => refs.current.get(t.id)!).filter(Boolean);
    const heights = els.map((el) => el.offsetHeight);

    const totalExpanded = heights.reduce((a, b) => a + b, 0) + Math.max(0, ordered.length - 1) * EXPANDED_GAP;
    const collapsed = ordered.length > MAX_VISIBLE || totalExpanded > MAX_CONTAINER_HEIGHT;

    const positions: {
      y: number;
      scale: number;
      opacity: number;
      zIndex: number;
    }[] = [];

    if (collapsed) {
      els.forEach((_, i) => {
        const distFromEdge = i;
        positions.push({
          y: distFromEdge * (COLLAPSED_HEIGHT + COLLAPSED_GAP) * dir,
          scale: Math.max(0.88, 1 - distFromEdge * 0.050),
          opacity: Math.max(0.5, 1 - distFromEdge * 0.10),
          zIndex: 100 - distFromEdge,
        });
      });
    } else {
      let accumulated = 0;
      els.forEach((_, i) => {
        if (i > 0)
          accumulated +=
            heights[isTop ? ordered.length - i : i - 1] + EXPANDED_GAP;
        positions.push({
          y: accumulated * dir,
          scale: 1,
          opacity: 1,
          zIndex: 10,
        });
      });
    }

    const containerH = collapsed
      ? COLLAPSED_HEIGHT +
      Math.max(0, ordered.length - 1) * COLLAPSED_GAP +
      40
      : Math.min(totalExpanded + 40, MAX_CONTAINER_HEIGHT);

    return { positions, containerH, collapsed };
  };

  // Main layout animation
  const previousToastsRef = useRef<string>("");
  useGSAP(
    () => {
      if (ordered.length === 0) return;

      hoverTl.current?.kill();
      layoutTl.current?.kill();

      const { positions, containerH } = getLayout();
      const els = ordered.map((t) => refs.current.get(t.id)!).filter(Boolean);

      // Determine which toast is newly added
      const previousIds = previousToastsRef.current.split(",").filter(Boolean);
      const currentIds = ordered.map((t) => t.id);
      const newToastId = currentIds.find(id => !previousIds.includes(id));

      previousToastsRef.current = currentIds.join(",");

      layoutTl.current = gsap.timeline({
        defaults: { duration: 0.85, ease: "back.out(1.9)" },
      });

      els.forEach((el, i) => {
        const toast = ordered[i];
        const { y, scale, opacity, zIndex } = positions[i];
        const isNewToast = toast.id === newToastId;

        if (isNewToast) {
          // For new toasts, animate FROM spawn direction TO final position
          const spawnDir = toast.spawnDirection || 'top';
          const startY = spawnDir === 'bottom' ? y + 50 : y - 50;

          layoutTl.current!.fromTo(
            el,
            { y: startY, opacity: 0, scale: 0.95 },
            { y, scale, opacity, zIndex, filter: "blur(0px)" },
            0
          );
        } else {
          // Existing toasts animate to their new positions smoothly
          layoutTl.current!.to(
            el,
            { y, scale, opacity, zIndex, filter: "blur(0px)" },
            0
          );
        }
      });

      gsap.to(containerRef.current, {
        height: containerH,
        duration: 0.9,
        ease: "power3.out",
        overwrite: true,
      });
    },
    {
      dependencies: [toasts.length, toasts.map((t) => t.id).join(",")],
      scope: containerRef,
    }
  );

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let raf: number;

    const { positions: basePositions, collapsed } = getLayout();
    const isFewToasts = ordered.length <= 3;

    const strength = collapsed ? (isFewToasts ? 0.55 : 0.7) : 0.6;
    const maxPush = 32 * strength;
    const hoverEase = "power4.out";

    const applyHoverState = (hoveredIndex: number | null) => {
      hoverTl.current?.kill();

      const tl = gsap.timeline();
      hoverTl.current = tl;

      ordered.forEach((toast, i) => {
        const el = refs.current.get(toast.id);
        if (!el) return;

        if (hoveredIndex === null || hoveredIndex === i) {
          // Return to exact base layout
          const base = basePositions[i];
          tl.to(
            el,
            {
              y: base.y,
              opacity: base.opacity,
              zIndex: base.zIndex,
              filter: "blur(0px)",
              duration: hoveredIndex === null ? 1.1 : 0.6,
              ease: hoveredIndex === null ? "elastic.out(1.4, 0.18)" : hoverEase,
            },
            0
          );
          if (hoveredIndex === i) {
            tl.to(
              el,
              {
                scale: 1.015,
                zIndex: 999,
                duration: 0.5,
                ease: "back.out(2.6)",
              },
              0
            );
          }
        } else {
          const distance = Math.abs(i - hoveredIndex);
          const towardEdge = isTop ? i > hoveredIndex : i < hoveredIndex;
          const pushSign = towardEdge ? -1 : 1;

          const pushAmount = Math.min(maxPush, 8 + distance * 9) * pushSign;
          const targetY = basePositions[i].y + pushAmount * dir;

          tl.to(
            el,
            {
              y: targetY,
              scale: 0.97,
              opacity: 0.68,
              filter: "blur(1.1px)",
              duration: 0.65,
              ease: hoverEase,
            },
            0
          );
        }
      });
    };

    const handleMove = (e: MouseEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const rect = container.getBoundingClientRect();
        const mouseY = e.clientY - rect.top;

        let closestIndex = -1;
        let closestDist = Infinity;

        ordered.forEach((toast, i) => {
          const el = refs.current.get(toast.id);
          if (!el) return;
          const er = el.getBoundingClientRect();
          const center = er.top + er.height / 2 - rect.top;
          const dist = Math.abs(mouseY - center);
          if (dist < closestDist) {
            closestDist = dist;
            closestIndex = i;
          }
        });

        const newHoveredId = closestIndex >= 0 ? ordered[closestIndex].id : null;

        if (newHoveredId === hoveredId.current) return;

        hoveredId.current = newHoveredId;
        applyHoverState(closestIndex >= 0 ? closestIndex : null);
      });
    };

    const handleLeave = () => {
      cancelAnimationFrame(raf);
      hoveredId.current = null;
      applyHoverState(null);
    };

    container.addEventListener("mousemove", handleMove);
    container.addEventListener("mouseleave", handleLeave);

    return () => {
      cancelAnimationFrame(raf);
      container.removeEventListener("mousemove", handleMove);
      container.removeEventListener("mouseleave", handleLeave);
      hoverTl.current?.kill();
    };
  }, [toasts, isTop, dir]);

  return (
    <div className="fixed z-[9999] pointer-events-none" style={positionConfig[position]}>
      <div
        ref={containerRef}
        className="relative"
        style={{
          width:
            position.includes("left") || position.includes("right")
              ? "420px"
              : "auto",
          maxWidth: "420px",
        }}
      >
        {ordered.map((toast) => (
          <div
            key={toast.id}
            data-toast-id={toast.id}
            className="absolute inset-x-0 will-change-transform"
            style={{ transform: "translateZ(0)" }}
            ref={(el) => {
              if (el) refs.current.set(toast.id, el.firstChild as HTMLDivElement);
              else refs.current.delete(toast.id);
            }}
          >
            <Toast toast={toast} />
          </div>
        ))}
      </div>
    </div>
  );
};

export const Toaster = () => {
  const { toasts } = useToastStore();

  const positions: ToastPosition[] = [
    "top-left",
    "top",
    "top-right",
    "bottom-left",
    "bottom",
    "bottom-right",
  ];

  return (
    <>
      {positions.map((pos) => {
        const pts = toasts.filter((t) => (t.position || "bottom-right") === pos);
        if (pts.length === 0) return null;
        return <ToastContainer key={pos} position={pos} toasts={pts} />;
      })}
    </>
  );
};
