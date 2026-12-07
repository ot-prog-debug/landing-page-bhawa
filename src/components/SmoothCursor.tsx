"use client";

import { useEffect, useRef } from "react";

export function SmoothCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const isHoveringRef = useRef(false);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    // Tampilkan cursor setelah mouse pertama kali bergerak
    ring.style.opacity = "0";
    dot.style.opacity = "0";

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId: number;
    let visible = false;
    const LERP = 0.15;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!visible) {
        visible = true;
        ring.style.opacity = "1";
        dot.style.opacity = "1";
        // langsung posisikan ring di mouse saat pertama muncul
        ringX = mouseX;
        ringY = mouseY;
      }

      dot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
    };

    const onMouseEnter = (e: Event) => {
      const target = e.target as HTMLElement;
      const isInteractive = target.closest("a, button, [role='button'], summary, input, label, select, textarea");
      if (isInteractive) {
        isHoveringRef.current = true;
        ring.style.width = "52px";
        ring.style.height = "52px";
        ring.style.backgroundColor = "rgba(37,99,235,0.15)";
        ring.style.borderColor = "rgba(37,99,235,0.9)";
      }
    };

    const onMouseLeave = (e: Event) => {
      const target = e.target as HTMLElement;
      const isInteractive = target.closest("a, button, [role='button'], summary, input, label, select, textarea");
      if (isInteractive) {
        isHoveringRef.current = false;
        ring.style.width = "36px";
        ring.style.height = "36px";
        ring.style.backgroundColor = "transparent";
        ring.style.borderColor = "rgba(37,99,235,0.8)";
      }
    };

    const animate = () => {
      ringX += (mouseX - ringX) * LERP;
      ringY += (mouseY - ringY) * LERP;
      // ring dicentrasi: geser setengah ukuran (18px default)
      ring.style.transform = `translate(${ringX - 18}px, ${ringY - 18}px)`;
      rafId = requestAnimationFrame(animate);
    };

    document.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseover", onMouseEnter, { passive: true });
    document.addEventListener("mouseout", onMouseLeave, { passive: true });
    rafId = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseover", onMouseEnter);
      document.removeEventListener("mouseout", onMouseLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      {/* Ring — mengikuti dengan lerp */}
      <div
        ref={ringRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "36px",
          height: "36px",
          borderRadius: "50%",
          border: "2px solid rgba(37,99,235,0.8)",
          backgroundColor: "transparent",
          pointerEvents: "none",
          zIndex: 99999,
          opacity: 0,
          transition: "width 0.2s ease, height 0.2s ease, background-color 0.2s ease, border-color 0.2s ease, opacity 0.3s ease",
          willChange: "transform",
        }}
      />
      {/* Dot — mengikuti langsung */}
      <div
        ref={dotRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          top: "-4px",
          left: "-4px",
          width: "8px",
          height: "8px",
          borderRadius: "50%",
          backgroundColor: "rgba(37,99,235,1)",
          pointerEvents: "none",
          zIndex: 99999,
          opacity: 0,
          transition: "opacity 0.3s ease",
          willChange: "transform",
        }}
      />
    </>
  );
}
