"use client";

import { useRef, useCallback, useEffect } from "react";
import { CheckIcon } from "./icons";

const TAG_CHECKS = [
  "Dicuci & disetrika",
  "Dicek per jahitan",
  "Foto & ukuran jujur",
];

export function PriceTag() {
  const cardRef = useRef<HTMLDivElement>(null);
  const shineRef = useRef<HTMLSpanElement>(null);
  const idleRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isHoveringRef = useRef(false);

  /* ── idle nudge: sedikit goyang kiri-kanan agar pengunjung tahu bisa diinteraksi ── */
  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let step = 0;
    const nudge = () => {
      if (isHoveringRef.current) return;
      const angles = [6, -6, 4, -4, 0];
      const angle = angles[step % angles.length];
      card.style.transform = `perspective(900px) rotateY(${angle}deg) rotateX(1deg)`;
      card.style.transition = "transform 0.6s ease-in-out";
      step++;
      if (step < angles.length) {
        idleRef.current = setTimeout(nudge, 500);
      } else {
        // reset & tunggu 5 detik lalu ulang
        card.style.transform = "";
        step = 0;
        idleRef.current = setTimeout(nudge, 5000);
      }
    };

    // mulai idle nudge setelah 2 detik (beri waktu animasi entrance selesai)
    idleRef.current = setTimeout(nudge, 2000);

    return () => {
      if (idleRef.current) clearTimeout(idleRef.current);
    };
  }, []);

  const onPointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    if (!window.matchMedia("(hover: hover)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    isHoveringRef.current = true;
    if (idleRef.current) clearTimeout(idleRef.current);

    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    card.style.transition = "transform 0.08s ease-out";
    card.style.transform = `perspective(900px) rotateY(${(x * 22).toFixed(2)}deg) rotateX(${(-y * 16).toFixed(2)}deg) scale(1.04)`;

    if (shineRef.current) {
      shineRef.current.style.background = `radial-gradient(circle at ${(x + 0.5) * 100}% ${(y + 0.5) * 100}%, rgba(255,255,255,0.15) 0%, transparent 65%)`;
      shineRef.current.style.opacity = "1";
    }
  }, []);

  const onPointerLeave = useCallback(() => {
    const card = cardRef.current;
    if (!card) return;

    isHoveringRef.current = false;
    card.style.transition = "transform 0.5s ease-out";
    card.style.transform = "";

    if (shineRef.current) {
      shineRef.current.style.opacity = "0";
    }

    // restart idle nudge setelah 3 detik
    if (idleRef.current) clearTimeout(idleRef.current);
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      idleRef.current = setTimeout(() => {
        // re-trigger idle
        const angles = [5, -5, 3, -3, 0];
        let step = 0;
        const nudge = () => {
          if (isHoveringRef.current) return;
          const c = cardRef.current;
          if (!c) return;
          c.style.transform = `perspective(900px) rotateY(${angles[step]}deg) rotateX(1deg)`;
          c.style.transition = "transform 0.6s ease-in-out";
          step++;
          if (step < angles.length) {
            idleRef.current = setTimeout(nudge, 500);
          } else {
            c.style.transform = "";
            idleRef.current = null;
          }
        };
        nudge();
      }, 3000);
    }
  }, []);

  return (
    <div
      ref={cardRef}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      aria-hidden="true"
      className="relative mt-8 w-full max-w-[260px] sm:max-w-[280px] cursor-default select-none rounded-2xl border-[1.5px] border-ink bg-soft px-5 sm:px-6 pt-11 pb-7 shadow-xl shadow-ink/10 origin-[50%_16px] animate-swing motion-reduce:animate-none motion-reduce:rotate-3"
      style={{ transformStyle: "preserve-3d", willChange: "transform" }}
    >
      {/* shine overlay */}
      <span
        ref={shineRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-200"
      />

      {/* tali gantungan */}
      <span className="absolute top-3.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full border-[1.5px] border-ink bg-bg" />
      {/* benang */}
      <span className="absolute top-0 left-1/2 h-3.5 w-px -translate-x-1/2 -translate-y-full bg-ink/30" />

      <p className="mb-1 text-xs font-medium text-mute">bhawa.clo</p>
      <p className="mb-4 font-serif text-[1.9rem] leading-tight text-ink">
        Siap pakai
      </p>

      <ul className="space-y-2.5 text-[0.9rem] sm:text-[0.95rem] text-ink">
        {TAG_CHECKS.map((item) => (
          <li
            key={item}
            className="flex items-center gap-2.5 border-t border-dashed border-line pt-2.5"
          >
            <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sage text-onink">
              <CheckIcon className="h-3 w-3" />
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
