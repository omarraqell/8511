import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { loadProducts } from "@/lib/catalog";

export const dynamic = "force-dynamic";

function formatPrice(p: { basePrice: { toString(): string } | null }) {
  return p.basePrice ? `${p.basePrice.toString()} JOD` : null;
}

const BRANDS = ["nike", "adidas", "supreme", "hats", "all"] as const;
const BRAND_LABEL: Record<string, string> = {
  nike: "NIKE",
  adidas: "ADIDAS",
  supreme: "SUPREME",
  hats: "HATS",
  all: "ALL PRODUCTS",
};

const FILTERS: { href: string; label: string }[] = [
  { href: "/shop/all", label: "ALL" },
  { href: "/shop/nike", label: "NIKE" },
  { href: "/shop/adidas", label: "ADIDAS" },
  { href: "/shop/supreme", label: "SUPREME" },
  { href: "/shop/hats", label: "HATS" },
];

export default async function Brand({ params }: { params: Promise<{ brand: string }> }) {
  const { brand } = await params;
  if (!(BRANDS as readonly string[]).includes(brand)) notFound();
  const all = await loadProducts();
  const products = brand === "all" ? all : all.filter(p => p.brand.slug === brand);
  const label = BRAND_LABEL[brand];
  return (
    <main className="flex-grow">
      <section className="w-full bg-paper px-5 sm:px-8 py-10 sm:py-16 flex flex-col md:flex-row justify-between items-start md:items-end border-b border-ink/10 gap-6 md:gap-8">
        <h1 className="font-headline text-6xl sm:text-8xl md:text-9xl tracking-normal leading-none text-ink">
          {label}
        </h1>
        <div className="flex flex-wrap gap-2 mb-2">
          {FILTERS.map(f => {
            const active = (f.href === "/shop/all" && brand === "all") || f.href === `/shop/${brand}`;
            return (
              <Link
                key={f.href}
                href={f.href}
                className={
                  active
                    ? "px-4 py-2 bg-ink text-white font-label text-xs tracking-wider uppercase rounded-sm border border-ink hover:bg-accent hover:border-accent transition-colors"
                    : "px-4 py-2 bg-transparent text-ink font-label text-xs tracking-wider uppercase rounded-sm border border-ink/20 hover:border-accent hover:text-accent transition-colors"
                }
              >
                {f.label}
              </Link>
            );
          })}
        </div>
      </section>

      <section className="w-full px-5 sm:px-8 py-6 flex flex-col min-[420px]:flex-row gap-3 min-[420px]:items-center min-[420px]:justify-between bg-paper">
        <span className="font-label text-xs tracking-widest uppercase text-ink/60">
          {products.length} ITEMS
        </span>
        <button className="font-label text-xs tracking-widest uppercase text-ink flex items-center gap-1 hover:text-accent transition-colors">
          SORT: NEWEST <span className="material-symbols-outlined text-[16px]">arrow_downward</span>
        </button>
      </section>

      <section className="w-full px-5 sm:px-8 pb-16 sm:pb-24 bg-paper">
        <div className="grid grid-cols-1 min-[420px]:grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {products.map((p) => (
            <Link
              key={p.slug}
              href={`/product/${p.slug}`}
              className="group relative flex flex-col bg-white rounded-2xl overflow-hidden border border-ink/5 shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] hover:-translate-y-1.5 transition-all duration-500 ease-out"
            >
              {/* Accent line — reveals on hover */}
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left z-20" />

              {/* Image area */}
              <div className="relative aspect-square bg-[#FAFAFA] overflow-hidden flex items-center justify-center">
                {/* Brand badge — frosted glass */}
                <span className="absolute top-4 right-4 z-10 font-label text-[9px] uppercase tracking-[0.18em] bg-white/90 backdrop-blur-md text-ink/80 px-3.5 py-1.5 rounded-full font-semibold border border-ink/[0.06]">
                  {p.brand.name}
                </span>

                {/* Product image */}
                <div className="w-full h-full relative">
                  <Image
                    src={p.imageUrl}
                    alt={p.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                </div>

                {/* Details indicator — slides up on hover */}
                <div className="absolute bottom-0 inset-x-0 flex justify-center pb-5 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out z-10">
                  <span className="inline-flex items-center gap-2 bg-ink text-white font-label text-[10px] uppercase tracking-[0.18em] px-6 py-2.5 rounded-full font-semibold shadow-lg">
                    VIEW DETAILS
                    <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                  </span>
                </div>

                {/* Hover dim overlay */}
                <div className="absolute inset-0 bg-black/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </div>

              {/* Product info */}
              <div className="flex flex-col gap-2 px-5 py-5 border-t border-ink/5 bg-white">
                <span className="font-label text-[10px] tracking-widest uppercase text-ink/40 font-semibold">
                  {p.brand.name}
                </span>
                <h3 className="font-headline text-lg font-bold uppercase tracking-tight text-ink leading-snug line-clamp-2 min-h-[2.4em]">
                  {p.name}
                </h3>
                {formatPrice(p) && (
                  <div className="flex items-center gap-2.5 mt-1">
                    <span className="w-[3px] h-4 bg-accent rounded-full" />
                    <p className="font-label text-[14px] font-bold text-ink tracking-wide">
                      {formatPrice(p)}
                    </p>
                  </div>
                )}
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
