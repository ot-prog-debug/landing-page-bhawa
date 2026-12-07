export type ProductCategory = "celana" | "baju" | "jaket" | "dress";

export type Measurements = {
  // Atasan / jaket / baju
  lebarDada?: string;
  panjangLengan?: string;
  panjangPakaian?: string;
  // Celana
  lebarCelana?: string;
  panjangCelana?: string;
  lingkarPinggang?: string;
  lingkarPinggul?: string;
};

export type Product = {
  id: string;
  name: string;
  category: ProductCategory;
  size: string;
  condition: string;   // e.g. "9/10"
  minus: string[];     // kekurangan / cacat kecil yang perlu dicatat
  price: number;       // IDR integer
  color: string;       // placeholder hex
  image?: string;
  images?: string[];
  measurements?: Measurements;
  sold: boolean;
};

export type NavLink = {
  label: string;
  href: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type SizeRow = {
  size: string;
  chest: string;
  waist: string;
  hip: string;
};

export type SizeTip = {
  title: string;
  description: string;
};
