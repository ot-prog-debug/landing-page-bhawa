"use client";

import { useRef, useCallback } from "react";
import { CheckIcon } from "./icons";

type Feature = {
  icon: string;
  label: string;
  sub: string;
};

const FEATURES: Feature[] = [
  { icon: "✦", label: "Preloved pilihan", sub: "Terkurasi & layak pakai" },
  { icon: "◎", label: "Siap pakai", sub: "Dicuci & disetrika rapi" },
  { icon: "◈", label: "Kondisi jujur", sub: "Foto & ukuran apa adanya" },
];

const BADGES = [
  { text: "Higienis", delay: "0ms" },
  { text: "Siap pakai", delay: "180ms" },
  { text: "1 pcs only", delay: "360ms" },
];

export function FeatureCard3D() {
  const cardRef = useRef<HTMLDivElement>(null);

  const onPointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    if (!window.matchMedia("(hover: hover)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    card.style.transform = `perspective(900px) rotateY(${(x * 18).toFixed(2)}deg) rotateX(${(-y * 14).toFixed(2)}deg) scale(1.03)`;
    // geser efek cahaya (shine)
    const shine = card.querySelector<HTMLElement>("[data-shine]");
    if (shine) {
      shine.style.background = `radial-gradient(circle at ${(x + 0.5) * 100}% ${(y + 0.5) * 100}%, rgba(255,255,255,0.18) 0%, transparent 65%)`;
      shine.style.opacity = "1";
    }
  }, []);

  const onPointerLeave = useCallback(() => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transition = "transform 0.5s ease-out";
    card.style.transform = "";
    setTimeout(() => {
      if (card) card.style.transition = "";
    }, 500);
    const shine = card.querySelector<HTMLElement>("[data-shine]");
    if (shine) shine.style.opacity = "0";
  }, []);

  return (
    <div
      ref={cardRef}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="relative w-full max-w-[300px] cursor-default select-none rounded-2xl border border-line bg-bg p-5 shadow-xl shadow-sage/10 motion-reduce:transform-none"
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* Shine overlay */}
      <div
        data-shine
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-200"
      />

      {/* Dot dekorasi pojok */}
      <span className="absolute -right-1.5 -top-1.5 h-3.5 w-3.5 rounded-full border-2 border-bg bg-sage" />
      <span className="absolute -left-1 bottom-6 h-2 w-2 rounded-full bg-line" />

      {/* Header card */}
      <div className="mb-4 flex items-center gap-2.5">
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-sage/15 text-sage text-base font-bold">
          b
        </span>
        <div>
          <p className="text-xs font-semibold text-ink leading-none">bhawa.clo</p>
          <p className="text-[0.7rem] text-mute leading-none mt-0.5">preloved store</p>
        </div>
        <span className="ml-auto flex items-center gap-1 rounded-full bg-sage/10 px-2 py-0.5 text-[0.65rem] font-semibold text-sage">
          <span className="h-1.5 w-1.5 rounded-full bg-sage animate-float inline-block" />
          Aktif
        </span>
      </div>

      {/* Feature list */}
      <ul className="mb-4 space-y-2.5">
        {FEATURES.map((f) => (
          <li key={f.label} className="flex items-start gap-2.5">
            <span className="mt-0.5 inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-sage text-onink">
              <CheckIcon className="h-2.5 w-2.5" />
            </span>
            <div className="leading-tight">
              <span className="block text-[0.8rem] font-semibold text-ink">{f.label}</span>
              <span className="block text-[0.72rem] text-mute">{f.sub}</span>
            </div>
          </li>
        ))}
      </ul>

      {/* Badge bawah */}
      <div className="flex flex-wrap gap-1.5 border-t border-dashed border-line pt-3.5">
        {BADGES.map((b) => (
          <span
            key={b.text}
            className="rounded-full border border-sage/30 bg-sage/8 px-2.5 py-1 text-[0.68rem] font-medium text-sage opacity-0"
            style={{ animation: `fade-up 0.5s ease-out ${b.delay} both` }}
          >
            {b.text}
          </span>
        ))}
      </div>
    </div>
  );
}
