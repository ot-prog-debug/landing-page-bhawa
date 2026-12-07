import { SIZE_ROWS, SIZE_TIPS } from "@/data/sizes";
import { Reveal } from "./Reveal";

export function SizeGuide() {
  return (
    <section id="ukuran" className="scroll-mt-[68px] overflow-hidden bg-bg py-14 md:py-[72px]">
      <div className="mx-auto w-full max-w-[1080px] px-5">

        <Reveal direction="up">
          <div className="mb-9">
            <span className="mb-3 inline-block rounded-full border border-sage/30 bg-sage/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-sage">
              Panduan ukuran
            </span>
            <h2 className="mb-3 font-serif text-[clamp(2rem,5vw,3rem)] leading-[1.1] font-normal text-ink">
              Ukuranmu, pilihanmu.
            </h2>
            <p className="max-w-[56ch] text-base text-mute">
              Ukuran preloved bisa berbeda antar merek, jadi cocokkan dengan
              lingkar tubuhmu, bukan hanya huruf S/M/L.
            </p>
          </div>
        </Reveal>

        <Reveal direction="up" index={1}>
          <div className="mb-8 overflow-x-auto rounded-xl border border-line">
            <table className="w-full min-w-[520px] border-collapse text-left text-[0.95rem]">
              <caption className="sr-only">
                Tabel panduan ukuran lingkar dada, pinggang, dan pinggul dalam
                sentimeter
              </caption>
              <thead>
                <tr className="border-b-[1.5px] border-line bg-soft">
                  <th scope="col" className="px-4 py-3.5 font-bold text-ink">
                    Ukuran
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-bold text-ink">
                    Lingkar dada (cm)
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-bold text-ink">
                    Lingkar pinggang (cm)
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-bold text-ink">
                    Lingkar pinggul (cm)
                  </th>
                </tr>
              </thead>
              <tbody>
                {SIZE_ROWS.map((row) => (
                  <tr
                    key={row.size}
                    className="border-b border-line transition-colors duration-150 last:border-b-0 hover:bg-soft"
                  >
                    <th scope="row" className="px-4 py-3.5 font-bold text-sage">
                      {row.size}
                    </th>
                    <td className="px-4 py-3.5 text-ink">{row.chest}</td>
                    <td className="px-4 py-3.5 text-ink">{row.waist}</td>
                    <td className="px-4 py-3.5 text-ink">{row.hip}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SIZE_TIPS.map((tip, i) => (
            <Reveal key={tip.title} index={i} direction="up">
              <div className="group rounded-xl border border-line p-5 transition-all duration-300 hover:border-sage/50 hover:bg-soft hover:shadow-sm hover:shadow-sage/10">
                <h3 className="mb-1.5 font-serif text-[1.35rem] leading-snug font-normal text-ink group-hover:text-sage transition-colors duration-200">
                  {tip.title}
                </h3>
                <p className="text-[0.95rem] text-mute">{tip.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
