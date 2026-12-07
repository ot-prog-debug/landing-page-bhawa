"use client";

import { useRef, useState } from "react";
import { PRODUCTS } from "@/data/products";
import type { Product } from "@/types";
import { ProductCard } from "./ProductCard";
import { ProductModal } from "./ProductModal";
import { Reveal } from "./Reveal";

const FILTERS = ["Semua", "Atasan", "Bawahan", "Dress", "Outer"] as const;
type Filter = (typeof FILTERS)[number];

function matchFilter(product: Product, filter: Filter): boolean {
  if (filter === "Semua") return true;
  if (filter === "Atasan") return product.category === "baju";
  if (filter === "Bawahan") return product.category === "celana";
  if (filter === "Dress") return product.category === "dress";
  if (filter === "Outer") return product.category === "jaket";
  return true;
}

export function ProductSection() {
  const [selected, setSelected] = useState<Product | null>(null);
  const [activeFilter, setActiveFilter] = useState<Filter>("Semua");
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const handleSelect = (product: Product, trigger: HTMLButtonElement) => {
    triggerRef.current = trigger;
    setSelected(product);
  };

  const handleClose = () => {
    setSelected(null);
    requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  };

  const filtered = PRODUCTS.filter((p) => matchFilter(p, activeFilter));

  return (
    <section
      id="preloved"
      className="scroll-mt-[68px] overflow-hidden bg-soft py-14 md:py-[72px]"
    >
      <div className="mx-auto w-full max-w-[1080px] px-5">

        {/* Header */}
        <Reveal direction="up">
          <div className="mb-8">
            <span className="mb-3 inline-block rounded-full border border-sage/30 bg-sage/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-sage">
              Koleksi
            </span>
            <h2 className="mb-3 font-serif text-[clamp(2rem,5vw,3rem)] leading-[1.1] font-normal text-ink">
              Preloved pilihan
            </h2>
            <p className="max-w-[52ch] text-base text-mute">
              Setiap item hanya 1 pcs — dicuci, dicek, siap pakai. Tekan untuk lihat detail dan ukuran lengkap.
            </p>
          </div>
        </Reveal>

        {/* Filter tabs */}
        <Reveal direction="up" index={1}>
          <div
            className="mb-8 flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter koleksi"
          >
            {FILTERS.map((f) => (
              <button
                key={f}
                role="tab"
                aria-selected={activeFilter === f}
                type="button"
                onClick={() => setActiveFilter(f)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-sage ${
                  activeFilter === f
                    ? "bg-sage text-onink shadow-sm shadow-sage/30"
                    : "border border-line bg-bg text-mute hover:border-sage/50 hover:text-ink"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Grid produk */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          {filtered.length > 0 ? (
            filtered.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                index={index}
                onSelect={handleSelect}
              />
            ))
          ) : (
            <div className="col-span-full py-16 text-center text-mute">
              Tidak ada item di kategori ini saat ini.
            </div>
          )}
        </div>
      </div>

      <ProductModal product={selected} onClose={handleClose} />
    </section>
  );
}
