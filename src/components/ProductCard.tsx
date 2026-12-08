"use client";

import Image from "next/image";
import { useRef } from "react";
import { useTilt } from "@/hooks/useTilt";
import { formatRupiah } from "@/lib/format";
import type { Product } from "@/types";
import { HangerIcon } from "./icons";
import { Reveal } from "./Reveal";

function isDarkHex(hex: string): boolean {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 < 0.45;
}

type ProductCardProps = {
  product: Product;
  index: number;
  onSelect: (product: Product, trigger: HTMLButtonElement) => void;
};

export function ProductCard({ product, index, onSelect }: ProductCardProps) {
  const mediaRef = useRef<HTMLDivElement>(null);
  const { onPointerMove, onPointerLeave } = useTilt(mediaRef);
  const darkPlaceholder = isDarkHex(product.color);

  const displayImage = product.image ?? (product.images?.[0] ?? null);

  return (
    <Reveal index={index}>
      <button
        type="button"
        onClick={(e) => onSelect(product, e.currentTarget)}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        aria-label={`Lihat detail ${product.name}`}
        className="group flex w-full cursor-pointer flex-col text-left focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-sage"
      >
        {/* Foto */}
        <div
          ref={mediaRef}
          className="relative mb-3 aspect-[3/4] w-full overflow-hidden rounded-2xl bg-soft transition-transform duration-300 ease-out"
        >
          {displayImage ? (
            <>
              <Image
                src={displayImage}
                alt={`${product.name}`}
                fill
                sizes="(min-width:1024px) 25vw, (min-width:640px) 33vw, 50vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              {/* Overlay gradient saat hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 rounded-2xl" />
              {/* Teks "Lihat detail" muncul saat hover */}
              <div className="absolute bottom-3 left-0 right-0 flex justify-center opacity-0 transition-all duration-300 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0">
                <span className="rounded-full bg-bg/90 px-4 py-1.5 text-xs font-semibold text-ink backdrop-blur-sm">
                  Lihat detail →
                </span>
              </div>
            </>
          ) : (
            <div
              style={{ backgroundColor: product.color }}
              className={`flex h-full w-full items-start justify-center pt-8 ${
                darkPlaceholder ? "text-white/55" : "text-black/45"
              }`}
            >
              <HangerIcon className="h-14 w-14 origin-[50%_12%] group-hover:animate-hang motion-reduce:group-hover:animate-none" />
            </div>
          )}

          {/* Badge ukuran */}
          <span className="absolute top-2.5 left-2.5 rounded-full border border-line/80 bg-bg/85 px-2.5 py-1 text-xs font-semibold text-ink backdrop-blur-sm">
            {product.size}
          </span>

          {/* Badge terjual */}
          {product.sold && (
            <span className="absolute top-2.5 right-2.5 rounded-full bg-ink/90 px-2.5 py-1 text-xs font-semibold text-onink backdrop-blur-sm">
              Terjual
            </span>
          )}

          {/* Badge jumlah foto */}
          {product.images && product.images.length > 1 && !product.sold && (
            <span className="absolute top-2.5 right-2.5 flex items-center gap-1 rounded-full bg-ink/70 px-2.5 py-1 text-xs font-medium text-onink backdrop-blur-sm">
              <span className="inline-block h-1 w-1 rounded-full bg-onink/80" />
              {product.images.length} foto
            </span>
          )}
        </div>

        {/* Info produk */}
        <div className="flex w-full flex-col px-0.5">
          <span className="font-serif text-[1.1rem] leading-snug text-ink group-hover:text-sage transition-colors duration-200">
            {product.name}
          </span>
          <span className="mt-0.5 text-xs text-mute">
            Kondisi {product.condition}
          </span>
          <span className="mt-1.5 text-[0.95rem] font-bold text-sage">
            {formatRupiah(product.price)}{" "}
            <span className="font-normal text-mute text-xs">(nego)</span>
          </span>
        </div>
      </button>
    </Reveal>
  );
}
