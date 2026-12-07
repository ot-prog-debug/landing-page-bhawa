"use client";

import { useCallback, type PointerEvent, type RefObject } from "react";

/**
 * Applies a subtle 3D pointer-tracking tilt directly to a target element's style
 * without triggering React re-renders. Disabled on touch devices and reduced motion.
 */
export function useTilt(targetRef: RefObject<HTMLElement | null>) {
  const onPointerMove = useCallback(
    (e: PointerEvent<HTMLElement>) => {
      const target = targetRef.current;
      if (!target) return;

      if (
        !window.matchMedia("(hover: hover)").matches ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        return;
      }

      const rect = e.currentTarget.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      target.style.transform = `perspective(700px) rotateY(${(x * 14).toFixed(2)}deg) rotateX(${(-y * 14).toFixed(2)}deg) scale(1.03)`;
    },
    [targetRef]
  );

  const onPointerLeave = useCallback(() => {
    const target = targetRef.current;
    if (target) {
      target.style.transform = "";
    }
  }, [targetRef]);

  return { onPointerMove, onPointerLeave };
}
