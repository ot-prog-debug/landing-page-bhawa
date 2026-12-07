"use client";

import { useEffect, useRef, useState } from "react";

type ScrollState = { hidden: boolean; scrolled: boolean };

export function useScrollDirection(paused: boolean): ScrollState {
  const [state, setState] = useState<ScrollState>({
    hidden: false,
    scrolled: false,
  });
  const lastY = useRef(0);
  const ticking = useRef(false);

  useEffect(() => {
    lastY.current = window.scrollY;

    const update = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastY.current;
      let hidden: boolean | null = null; // null = keep current value

      if (Math.abs(delta) < 5) {
        // ignore tiny movements
      } else if (paused) {
        hidden = false;
      } else if (currentY <= 0) {
        hidden = false;
      } else if (delta > 0 && currentY > 80) {
        hidden = true; // scrolling down: hide
      } else {
        hidden = false; // scrolling up: show
      }

      if (Math.abs(delta) >= 5) {
        lastY.current = currentY;
      }

      setState((prev) => ({
        hidden: hidden === null ? prev.hidden : hidden,
        scrolled: currentY > 10,
      }));
      ticking.current = false;
    };

    const onScroll = () => {
      if (!ticking.current) {
        ticking.current = true;
        requestAnimationFrame(update);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [paused]);

  return state;
}
