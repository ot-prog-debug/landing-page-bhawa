"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { formatRupiah } from "@/lib/format";
import { buttonClass } from "@/lib/ui";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import type { Product, ProductCategory } from "@/types";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  HangerIcon,
  WhatsAppIcon,
} from "./icons";

/* ─────────────────────────────────────────────
   Image Slider
───────────────────────────────────────────── */
function ImageSlider({ images, name, color }: { images: string[]; name: string; color: string }) {
  const [current, setCurrent] = useState(0);
  const prev = () => setCurrent((c) => (c - 1 + images.length) % images.length);
  const next = () => setCurrent((c) => (c + 1) % images.length);

  if (images.length === 0) {
    return (
      <div style={{ backgroundColor: color }} className="flex aspect-[4/5] w-full items-center justify-center rounded-2xl text-black/40">
        <HangerIcon className="h-16 w-16" />
      </div>
    );
  }

  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-soft">
      {images.map((src, i) => (
        <div
          key={src}
          className={`absolute inset-0 transition-opacity duration-300 ${i === current ? "opacity-100" : "opacity-0 pointer-events-none"}`}
        >
          <Image src={src} alt={`${name} foto ${i + 1}`} fill sizes="(min-width:768px) 360px, 90vw" className="object-cover" />
        </div>
      ))}

      {images.length > 1 && (
        <>
          <button type="button" onClick={prev} aria-label="Foto sebelumnya"
            className="absolute left-2 top-1/2 z-10 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-bg/85 text-ink backdrop-blur-sm transition-colors hover:bg-bg">
            <ChevronLeftIcon className="h-4 w-4" />
          </button>
          <button type="button" onClick={next} aria-label="Foto berikutnya"
            className="absolute right-2 top-1/2 z-10 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-bg/85 text-ink backdrop-blur-sm transition-colors hover:bg-bg">
            <ChevronRightIcon className="h-4 w-4" />
          </button>
          <div className="absolute bottom-2.5 left-1/2 z-10 flex -translate-x-1/2 gap-1.5">
            {images.map((_, i) => (
              <button key={i} type="button" onClick={() => setCurrent(i)} aria-label={`Foto ${i + 1}`}
                className={`h-1.5 rounded-full transition-all duration-200 ${i === current ? "w-5 bg-sage" : "w-1.5 bg-bg/70 hover:bg-bg"}`} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────
   Info row helper
───────────────────────────────────────────── */
function InfoRow({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="flex items-start justify-between gap-3 border-t border-line py-2.5 first:border-t-0">
      <span className="text-[0.82rem] font-medium text-mute">{label}</span>
      <span className={`text-right text-[0.88rem] font-semibold ${highlight ? "text-sage" : "text-ink"}`}>{value}</span>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Info card per kategori
───────────────────────────────────────────── */
function ProductInfo({ product }: { product: Product }) {
  const { category, condition, minus, measurements, price } = product;
  const m = measurements ?? {};
  const formattedPrice = formatRupiah(price) + " (nego)";
  const minusText = minus.filter((x) => x !== "-").join(", ") || "Tidak ada";

  const rows = (() => {
    if (category === "celana") {
      return [
        { label: "Kondisi", value: condition },
        { label: "Minus", value: minusText },
        { label: "Lingkar pinggang", value: m.lingkarPinggang ?? "-" },
        { label: "Lingkar pinggul", value: m.lingkarPinggul ?? "-" },
        { label: "Lebar celana", value: m.lebarCelana ?? "-" },
        { label: "Panjang celana", value: m.panjangCelana ?? "-" },
        { label: "Harga", value: formattedPrice, highlight: true },
      ];
    }
    if (category === "dress") {
      return [
        { label: "Kondisi", value: condition },
        { label: "Minus", value: minusText },
        { label: "Lingkar dada", value: m.lebarDada ?? "-" },
        { label: "Panjang baju", value: m.panjangPakaian ?? "-" },
        { label: "Harga", value: formattedPrice, highlight: true },
      ];
    }
    // baju & jaket
    return [
      { label: "Kondisi", value: condition },
      { label: "Minus", value: minusText },
      { label: "Lingkar dada", value: m.lebarDada ?? "-" },
      { label: "Panjang baju", value: m.panjangPakaian ?? "-" },
      { label: "Panjang lengan", value: m.panjangLengan ?? "-" },
      { label: "Harga", value: formattedPrice, highlight: true },
    ];
  })();

  const categoryLabel: Record<ProductCategory, string> = {
    baju: "Baju",
    jaket: "Jaket",
    celana: "Celana",
    dress: "Dress",
  };

  return (
    <div className="rounded-xl border border-line bg-soft p-4">
      <p className="mb-2 text-[0.72rem] font-semibold uppercase tracking-widest text-sage">
        {categoryLabel[category]} · Detail produk
      </p>
      <div>
        {rows.map((row) => (
          <InfoRow key={row.label} label={row.label} value={row.value} highlight={row.highlight} />
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Main Modal
───────────────────────────────────────────── */
export function ProductModal({ product, onClose }: { product: Product | null; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (product) {
      if (!dialog.open) dialog.showModal();
      document.body.classList.add("overflow-hidden");
    } else {
      if (dialog.open) dialog.close();
      document.body.classList.remove("overflow-hidden");
    }
    return () => { document.body.classList.remove("overflow-hidden"); };
  }, [product]);

  if (!product) {
    return (
      <dialog ref={dialogRef} aria-label="Detail produk"
        className="m-auto w-[min(760px,92vw)] max-h-[90dvh] overflow-y-auto rounded-2xl border border-line bg-bg p-0 text-ink backdrop:bg-black/55 open:animate-pop motion-reduce:open:animate-none" />
    );
  }

  const allImages: string[] = product.images
    ? product.images
    : product.image ? [product.image] : [];

  const formattedPrice = formatRupiah(product.price);
  const checkoutMsg = `Halo bhawa.clo, saya mau checkout: ${product.name} (ukuran ${product.size}) ${formattedPrice}. Apakah masih tersedia?`;
  const consultMsg = `Halo bhawa.clo, saya mau tanya soal ${product.name} (ukuran ${product.size}).`;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="modal-title"
      onClose={onClose}
      onClick={(e) => { if (e.target === dialogRef.current) onClose(); }}
      className="m-auto w-[min(760px,92vw)] max-h-[90dvh] overflow-y-auto rounded-2xl border border-line bg-bg p-0 text-ink backdrop:bg-black/55 open:animate-pop motion-reduce:open:animate-none"
    >
      <div className="relative p-5 md:p-7">
        {/* Tutup */}
        <button type="button" onClick={onClose} aria-label="Tutup"
          className="absolute right-3.5 top-3.5 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-line bg-bg text-ink hover:border-sage focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-sage">
          <CloseIcon className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-[0.95fr_1.05fr] md:items-start md:gap-7">
          {/* Kiri — foto */}
          <ImageSlider images={allImages} name={product.name} color={product.color} />

          {/* Kanan — info */}
          <div className="flex flex-col gap-4">
            {/* Badge ukuran + status */}
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full border border-line bg-soft px-3 py-1 text-xs font-medium text-ink">
                Ukuran {product.size}
              </span>
              {product.sold ? (
                <span className="rounded-full bg-ink px-3 py-1 text-xs font-medium text-onink">Terjual</span>
              ) : (
                <span className="rounded-full border border-sage/40 bg-sage/10 px-3 py-1 text-xs font-medium text-sage">Tersedia</span>
              )}
            </div>

            {/* Judul */}
            <h3 id="modal-title" className="pr-10 font-serif text-[clamp(1.6rem,4vw,2.1rem)] leading-tight text-ink">
              {product.name}
            </h3>

            {/* Info terstruktur per kategori */}
            <ProductInfo product={product} />

            {/* Tombol aksi */}
            <div className="flex flex-col gap-2.5 pt-1">
              {product.sold ? (
                <button type="button" disabled
                  className={buttonClass("sage", "w-full cursor-not-allowed opacity-45")}>
                  Sudah terjual
                </button>
              ) : (
                <a href={buildWhatsAppUrl(checkoutMsg)} target="_blank" rel="noopener noreferrer"
                  className={buttonClass("sage", "w-full")}>
                  <WhatsAppIcon className="h-4 w-4" />
                  Checkout via WhatsApp
                </a>
              )}
              <a href={buildWhatsAppUrl(consultMsg)} target="_blank" rel="noopener noreferrer"
                className={buttonClass("outline", "w-full")}>
                Konsultasi dulu
              </a>
            </div>
          </div>
        </div>
      </div>
    </dialog>
  );
}
