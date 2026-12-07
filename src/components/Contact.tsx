import {
  INSTAGRAM_HANDLE, INSTAGRAM_URL,
  THREADS_HANDLE, THREADS_URL,
  TIKTOK_HANDLE, TIKTOK_URL,
  X_HANDLE, X_URL,
} from "@/data/site";
import { buttonClass } from "@/lib/ui";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { InstagramIcon, TikTokIcon, ThreadsIcon, WhatsAppIcon, XIcon } from "./icons";
import { Reveal } from "./Reveal";

const SOCIALS = [
  { href: INSTAGRAM_URL, handle: `@${INSTAGRAM_HANDLE}`, icon: InstagramIcon, label: "Instagram" },
  { href: THREADS_URL,   handle: `@${THREADS_HANDLE}`,   icon: ThreadsIcon,   label: "Threads" },
  { href: X_URL,         handle: `@${X_HANDLE}`,         icon: XIcon,         label: "X" },
  { href: TIKTOK_URL,    handle: `@${TIKTOK_HANDLE}`,    icon: TikTokIcon,    label: "TikTok" },
];

export function Contact() {
  const waHref = buildWhatsAppUrl("Halo bhawa.clo, saya mau tanya-tanya dulu.");

  return (
    <section
      id="kontak"
      className="scroll-mt-[68px] overflow-hidden bg-ink py-14 text-onink md:py-[72px]"
    >
      <div className="mx-auto flex w-full max-w-[1080px] flex-col items-center px-5 text-center">
        <Reveal direction="scale">
          <h2 className="mb-3 font-serif text-[clamp(2rem,5vw,3rem)] leading-[1.1] font-normal">
            Ngobrol yuk.
          </h2>
          <p className="mb-8 max-w-[52ch] text-base text-onink/80">
            Mau tanya ukuran, minta foto tambahan, atau cari model tertentu? Kami
            balas secepatnya.
          </p>

          {/* WhatsApp — CTA utama */}
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClass("inverted", "mb-8")}
          >
            <WhatsAppIcon className="h-4 w-4" />
            Chat via WhatsApp
          </a>

          {/* Sosial media */}
          <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-onink/50">
            Ikuti kami
          </p>
          <div className="mb-8 flex flex-wrap justify-center gap-3">
            {SOCIALS.map(({ href, handle, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${label} ${handle}`}
                className="inline-flex items-center gap-2 rounded-full border border-onink/25 px-4 py-2.5 text-sm font-medium text-onink/80 transition-all duration-200 hover:border-onink/60 hover:text-onink"
              >
                <Icon className="h-4 w-4" />
                {handle}
              </a>
            ))}
          </div>

          <p className="text-sm text-onink/50">
            Jam layanan: setiap hari, 09.00–20.00
          </p>
        </Reveal>
      </div>
    </section>
  );
}
