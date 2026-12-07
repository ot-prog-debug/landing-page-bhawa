"use client";

import { useEffect, useRef, useState } from "react";

export type NavScrollState = {
  scrolled: boolean;   // sudah scroll > threshold
  shrunk: boolean;     // navbar mengecil (floating pill)
};

/**
 * Tracks scroll position for navbar shrink/expand behavior.
 * - scrolled: true when scrollY > 10px
 * - shrunk: true when scrollY > 80px
 * Navbar never hides — it only shrinks/expands.
 */
export function useNavScroll(): NavScrollState {
  const [state, setState] = useState<NavScrollState>({
    scrolled: false,
    shrunk: false,
  });
  const ticking = useRef(false);

  useEffect(() => {
    const update = () => {
      const y = window.scrollY;
      setState({ scrolled: y > 10, shrunk: y > 80 });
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
  }, []);

  return state;
}
