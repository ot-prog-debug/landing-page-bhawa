import type { SizeRow, SizeTip } from "@/types";

export const SIZE_ROWS: SizeRow[] = [
  { size: "S", chest: "82–86", waist: "64–68", hip: "88–92" },
  { size: "M", chest: "87–91", waist: "69–73", hip: "93–97" },
  { size: "L", chest: "92–97", waist: "74–79", hip: "98–103" },
  { size: "XL", chest: "98–104", waist: "80–86", hip: "104–110" },
];

export const SIZE_TIPS: SizeTip[] = [
  {
    title: "Ukur dada",
    description:
      "Lingkarkan meteran di bagian terpenuh dada, sejajar lantai.",
  },
  {
    title: "Ukur pinggang",
    description: "Bagian paling ramping, biasanya di atas pusar.",
  },
  {
    title: "Bandingkan dengan baju favoritmu",
    description:
      "Ukur baju yang pas, lalu cocokkan dengan detail ukuran tiap produk.",
  },
];
