"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { buttonClass } from "@/lib/ui";
import { PriceTag } from "./PriceTag";

export function Hero() {
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          if (bgRef.current) {
            const y = window.scrollY;
            bgRef.current.style.transform = `translateY(${y * 0.22}px) scale(1.1)`;
          }
          ticking = false;
        });
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      id="home"
      className="relative scroll-mt-[68px] overflow-hidden py-16 md:py-[88px]"
    >
      {/* ── Background logo.png — terlihat jelas tapi tidak ganggu teks ── */}
      <div
        ref={bgRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-[-8%] z-0 motion-reduce:transform-none"
        style={{ willChange: "transform" }}
      >
        <Image
          src="/logo.png"
          alt=""
          fill
          className="object-contain opacity-[0.30] blur-[2px]"
          sizes="100vw"
          priority
        />
        {/* Vignette di semua sisi agar logo menyatu dengan background */}
        <div className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 70% 70% at 60% 50%, transparent 30%, var(--color-bg) 100%)",
          }}
        />
      </div>

      {/* ── Overlay: gelap di kiri (teks), transparan di kanan (logo tetap terlihat) ── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "linear-gradient(105deg, var(--color-bg) 0%, var(--color-bg) 38%, color-mix(in srgb, var(--color-bg) 75%, transparent) 58%, color-mix(in srgb, var(--color-bg) 35%, transparent) 100%)",
        }}
      />

      {/* Accent glow biru di kanan bawah */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div className="absolute -right-32 bottom-0 h-[500px] w-[500px] rounded-full bg-sage/8 blur-[80px]" />
        <div className="absolute left-0 top-0 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sage/5 blur-[60px]" />
      </div>

      {/* ── Konten ── */}
      <div className="relative z-10 mx-auto w-full max-w-[1080px] px-5">

        {/* Mobile: PriceTag watermark dekoratif */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-6 top-4 z-0 opacity-[0.07] blur-[2px] md:hidden"
          style={{ animation: "slide-right 0.8s ease-out 0.2s both" }}
        >
          <PriceTag />
        </div>

        {/* Grid dua kolom */}
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-[1.25fr_0.75fr] md:gap-12">

          {/* Kolom kiri — teks */}
          <div className="animate-slide-left motion-reduce:animate-none">

            <span className="mb-5 inline-flex animate-fade-in items-center gap-2 rounded-full border border-sage/40 bg-sage/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-sage motion-reduce:animate-none [animation-delay:100ms]">
              <span className="inline-block h-1.5 w-1.5 animate-float rounded-full bg-sage motion-reduce:animate-none" />
              Preloved · Higienis · Siap pakai
            </span>

            <h1 className="mb-5 font-serif text-[clamp(2.8rem,8vw,6.4rem)] leading-[0.98] font-normal tracking-tight text-ink">
              from our almari
              <br />
              <span className="shimmer-text motion-reduce:[background:none] motion-reduce:[-webkit-text-fill-color:var(--color-sage)]">
                to yours.
              </span>
            </h1>

            <p className="mb-7 max-w-[52ch] text-base text-mute opacity-0 md:text-[1.05rem] [animation:fade-up_0.7s_ease-out_0.35s_both] motion-reduce:opacity-100 motion-reduce:animate-none">
              Pakaian preloved pilihan: sudah dicuci, dicek, dan siap kamu pakai
              hari ini. Satu potong, satu cerita baru.
            </p>

            <div className="flex flex-wrap gap-3 opacity-0 [animation:fade-up_0.7s_ease-out_0.5s_both] motion-reduce:opacity-100 motion-reduce:animate-none">
              <a href="#preloved" className={buttonClass("primary")}>
                Lihat koleksi
              </a>
              <a href="#ukuran" className={buttonClass("outline")}>
                Cek ukuran
              </a>
            </div>
          </div>

          {/* Kolom kanan — PriceTag, hanya desktop */}
          <div className="hidden pb-8 opacity-0 md:flex md:justify-end [animation:slide-right_0.8s_ease-out_0.2s_both] motion-reduce:opacity-100 motion-reduce:animate-none">
            <PriceTag />
          </div>
        </div>
      </div>
    </section>
  );
}
