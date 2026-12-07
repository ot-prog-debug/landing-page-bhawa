"use client";

import { useRef, type ReactNode } from "react";
import { useInView } from "@/hooks/useInView";

type RevealProps = {
  children: ReactNode;
  index?: number;
  className?: string;
  direction?: "up" | "left" | "right" | "scale";
};

export function Reveal({
  children,
  index = 0,
  className = "",
  direction = "up",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { mounted, inView } = useInView(ref, { threshold: 0.12, once: true });

  const hiddenClasses = {
    up: "opacity-0 translate-y-[24px]",
    left: "opacity-0 -translate-x-[24px]",
    right: "opacity-0 translate-x-[24px]",
    scale: "opacity-0 scale-[0.92]",
  }[direction];

  const visibilityClasses = !mounted || inView ? "opacity-100 translate-y-0 translate-x-0 scale-100" : hiddenClasses;

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${(index % 6) * 80}ms` }}
      className={`transition-all duration-700 ease-out motion-reduce:opacity-100 motion-reduce:translate-y-0 motion-reduce:translate-x-0 motion-reduce:scale-100 motion-reduce:transition-none ${visibilityClasses} ${className}`.trim()}
    >
      {children}
    </div>
  );
}
