"use client";

/**
 * Premium brand ticker — uses bold typographic wordmarks
 * separated by thin vertical lines. Renders on a dark strip
 * so all text is white/light.
 */

const BRANDS = [
  { name: "NIKE", style: "font-black text-[28px] tracking-[-0.04em] italic uppercase" },
  { name: "adidas", style: "font-black text-[26px] tracking-[-0.02em] lowercase" },
  { name: "JORDAN", style: "font-bold text-[24px] tracking-[0.2em] uppercase" },
  { name: "Supreme", style: "font-bold text-[20px] tracking-[-0.05em] italic bg-[#DA291C] text-white px-3 py-1 rounded-[2px]" },
  { name: "NEW ERA", style: "font-black text-[24px] tracking-[0.05em] uppercase" },
  { name: "VON DUTCH", style: "font-black text-[24px] tracking-tight uppercase" },
  { name: "ADEEN", style: "font-black text-[26px] tracking-[0.1em] uppercase" },
];

/* Premium star separator */
function Sep() {
  return <span className="text-[#c8ff00]/40 text-[14px] mx-8 flex-shrink-0">✦</span>;
}

/* One full set of all brands */
function LogoSet() {
  return (
    <div className="flex items-center px-4">
      {BRANDS.map((b, i) => (
        <div key={b.name + i} className="flex items-center">
          <span
            className={`leading-none whitespace-nowrap select-none hover:text-[#c8ff00] transition-colors duration-300 cursor-default ${b.style}`}
            style={{ fontFamily: b.name === 'Supreme' ? 'Futura, "Bebas Neue", sans-serif' : '"Bebas Neue", "Inter", system-ui, sans-serif' }}
          >
            {b.name}
          </span>
          <Sep />
        </div>
      ))}
    </div>
  );
}

export default function BrandMarquee() {
  return (
    <div
      className="flex items-center text-white/90"
      style={{
        width: "max-content",
        animation: "marquee 35s linear infinite",
      }}
    >
      <LogoSet />
      <LogoSet />
      <LogoSet />
      <LogoSet />
    </div>
  );
}
