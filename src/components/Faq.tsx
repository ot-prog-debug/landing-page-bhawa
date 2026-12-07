import { FAQ_ITEMS } from "@/data/faq";
import { Reveal } from "./Reveal";

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-[68px] overflow-hidden bg-bg py-14 md:py-[72px]">
      <div className="mx-auto w-full max-w-[1080px] px-5">

        <Reveal direction="up">
          <div className="mx-auto mb-9 max-w-[780px]">
            <span className="mb-3 inline-block rounded-full border border-sage/30 bg-sage/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-sage">
              FAQ
            </span>
            <h2 className="mb-3 font-serif text-[clamp(2rem,5vw,3rem)] leading-[1.1] font-normal text-ink">
              Pertanyaan umum
            </h2>
            <p className="max-w-[56ch] text-base text-mute">
              Belum ketemu jawabannya? Tanya langsung lewat WhatsApp.
            </p>
          </div>
        </Reveal>

        <div className="mx-auto max-w-[780px] border-t border-line">
          {FAQ_ITEMS.map((item, i) => (
            <Reveal key={item.question} index={i} direction="up">
              <details className="group border-b border-line">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium text-ink transition-colors duration-200 hover:text-sage focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-sage [&::-webkit-details-marker]:hidden">
                  <span>{item.question}</span>
                  <span
                    aria-hidden="true"
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line text-mute transition-all duration-200 group-open:rotate-45 group-open:border-sage group-open:text-sage"
                  >
                    +
                  </span>
                </summary>
                <p className="max-w-[65ch] pb-5 text-[0.95rem] text-mute">
                  {item.answer}
                </p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
