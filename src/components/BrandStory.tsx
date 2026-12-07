import { CheckIcon } from "./icons";
import { Reveal } from "./Reveal";

const ADVANTAGES = [
  {
    title: "Higienis",
    description: "Setiap item dicuci bersih, disetrika, dan dikemas rapi.",
  },
  {
    title: "Siap pakai",
    description: "Tidak perlu dicuci ulang. Buka paket, langsung pakai.",
  },
  {
    title: "Kondisi jujur",
    description: "Cacat sekecil apa pun kami foto dan tulis di deskripsi.",
  },
  {
    title: "Terkurasi",
    description: "Hanya yang layak: bahan nyaman, model timeless.",
  },
];

export function BrandStory() {
  return (
    <section
      id="tentang"
      className="scroll-mt-[68px] overflow-hidden bg-soft py-14 md:py-[72px]"
    >
      <div className="mx-auto grid w-full max-w-[1080px] grid-cols-1 gap-10 px-5 md:grid-cols-2 md:gap-14">

        <Reveal direction="left">
          <span className="mb-3 inline-block rounded-full border border-sage/30 bg-sage/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-sage">
            Tentang kami
          </span>
          <h2 className="mb-4 font-serif text-[clamp(2rem,5vw,3rem)] leading-[1.1] font-normal text-ink">
            Dari lemari kami,<br className="hidden sm:block" /> untuk lemarimu.
          </h2>
          <p className="max-w-[52ch] text-base text-mute">
            Almari adalah lemari: tempat baju disimpan dan dirawat. bhawa.clo
            lahir dari keyakinan bahwa baju yang masih bagus layak dipakai lagi,
            lebih hemat untukmu dan lebih ramah untuk bumi.
          </p>
        </Reveal>

        <ul className="space-y-4">
          {ADVANTAGES.map((item, index) => (
            <li key={item.title}>
              <Reveal index={index} direction="right" className="flex items-start gap-3.5 rounded-xl border border-line bg-bg p-4 transition-all duration-300 hover:border-sage/50 hover:shadow-sm hover:shadow-sage/10">
                <span className="mt-0.5 inline-flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full bg-sage text-onink">
                  <CheckIcon className="h-3.5 w-3.5" />
                </span>
                <div>
                  <h3 className="text-base font-bold text-ink">{item.title}</h3>
                  <p className="text-[0.95rem] text-mute">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
