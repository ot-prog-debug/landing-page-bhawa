import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Manrope } from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-serif",
});

const manrope = Manrope({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "bhawa.clo | from our almari to yours",
  description:
    "Toko pakaian preloved higienis dan siap pakai. Dicuci, dicek, dan dikemas rapi. Checkout mudah lewat WhatsApp.",
  openGraph: {
    title: "bhawa.clo | from our almari to yours",
    description:
      "Pakaian preloved higienis dan siap pakai. Checkout mudah lewat WhatsApp.",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${instrumentSerif.variable} ${manrope.variable}`}>
      <body className="bg-bg text-ink font-sans antialiased leading-relaxed overflow-x-clip">
        {/* Skip link aksesibilitas */}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-onink focus:outline-3 focus:outline-offset-2 focus:outline-sage"
        >
          Lewati ke konten
        </a>

        {children}
      </body>
    </html>
  );
}
