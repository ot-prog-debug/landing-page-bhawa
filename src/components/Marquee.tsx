const MARQUEE_ITEMS = [
  "from our almari to yours",
  "preloved pilihan",
  "higienis",
  "siap pakai",
];

function MarqueeSequence() {
  return (
    <span className="inline-flex items-center">
      {MARQUEE_ITEMS.map((item) => (
        <span key={item} className="inline-flex items-center">
          <span className="px-3">{item}</span>
          <span className="px-2 text-sage">✦</span>
        </span>
      ))}
    </span>
  );
}

export function Marquee() {
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden border-y border-line bg-bg py-3"
    >
      {/* group hover pause */}
      <div className="group inline-block animate-marquee whitespace-nowrap font-serif text-[1.6rem] leading-none text-ink hover:[animation-play-state:paused] motion-reduce:animate-none">
        <MarqueeSequence />
        <MarqueeSequence />
      </div>
    </div>
  );
}
