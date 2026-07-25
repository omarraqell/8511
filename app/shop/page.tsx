import Link from "next/link";
import Image from "next/image";
import { loadProducts } from "@/lib/catalog";

export const dynamic = "force-dynamic";

export default async function ShopPage() {
  const rawProducts = await loadProducts();

  const categories = [
    {
      name: "NIKE",
      slug: "nike",
      image: "/images/sneaker-collection.png",
      count: rawProducts.filter((p) => p.brand.slug === "nike").length,
      description: "Iconic Air Jordans, Dunks, and premium Nike releases.",
    },
    {
      name: "ADIDAS",
      slug: "adidas",
      image: "/hero.png",
      count: rawProducts.filter((p) => p.brand.slug === "adidas").length,
      description: "Classic daily streetwear silhouettes and high-comfort sneakers.",
    },
    {
      name: "SUPREME",
      slug: "supreme",
      image: "/images/lifestyle-flatlay.png",
      count: rawProducts.filter((p) => p.brand.slug === "supreme").length,
      description: "Exclusive box logos, drops, and limited accessories.",
    },
    {
      name: "HATS",
      slug: "hats",
      image: "/hero1.png",
      count: rawProducts.filter((p) => p.brand.slug === "hats").length,
      description: "Curated collection of high-end headwear and caps.",
    },
  ];

  const totalProductsCount = rawProducts.length;

  return (
    <main className="min-h-screen bg-surface px-5 sm:px-8 md:px-16 py-12 md:py-20 flex flex-col gap-10 sm:gap-14">
      {/* Breadcrumb & Header */}
      <div className="space-y-2 max-w-4xl reveal">
        <div className="text-[10px] font-label font-bold uppercase tracking-[0.25em] text-on-surface/40">
          HOME / SHOP
        </div>
        <h1 className="font-headline text-5xl sm:text-7xl md:text-8xl font-black uppercase tracking-normal text-on-surface leading-none">
          COLLECTIONS
        </h1>
        <p className="font-body text-sm sm:text-base text-on-surface/60 max-w-xl">
          Browse Jordan streetwear, sneaker releases, and caps curated by Sixty Five Eleven. Select a collection below to view products.
        </p>
      </div>

      {/* Categories / Collections Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        {categories.map((cat, idx) => (
          <Link
            key={cat.slug}
            href={`/shop/${cat.slug}`}
            className={`group relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden rounded-2xl bg-black border border-on-surface/10 hover:border-primary transition-all duration-500 shadow-sm hover:shadow-[0_20px_50px_rgba(0,0,0,0.15)] reveal-scale ${
              idx % 2 === 1 ? "delay-150" : ""
            }`}
          >
            {/* Background Image */}
            <Image
              src={cat.image}
              alt={cat.name}
              fill
              className="object-cover opacity-80 group-hover:scale-105 group-hover:opacity-60 transition-all duration-700 ease-out"
            />
            {/* Ambient Dark Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

            {/* Collection Details */}
            <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-label text-[10px] uppercase tracking-[0.25em] text-primary font-bold">
                    {cat.count} ITEMS
                  </span>
                  <h2 className="font-headline text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-wider text-white mt-1 group-hover:text-primary transition-colors">
                    {cat.name} COLLECTION
                  </h2>
                  <p className="font-body text-xs text-white/70 max-w-sm mt-2 leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {cat.description}
                  </p>
                </div>
                
                {/* Arrow Button */}
                <div className="w-12 h-12 rounded-full bg-white/10 group-hover:bg-primary text-white group-hover:text-on-surface flex items-center justify-center transition-all duration-300 shrink-0">
                  <span className="material-symbols-outlined text-[20px] group-hover:translate-x-0.5 transition-transform">
                    arrow_forward
                  </span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Shop All Banner */}
      <div className="reveal-scale delay-200">
        <Link
          href="/shop/all"
          className="group relative flex items-center justify-center min-h-[220px] rounded-2xl bg-on-surface text-surface overflow-hidden p-8 border border-on-surface hover:border-primary transition-all duration-500 shadow-md"
        >
          <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(ellipse_at_center,var(--color-primary),transparent_70%)]" />
          
          <div className="relative z-10 text-center space-y-4">
            <span className="font-label text-[10px] uppercase tracking-[0.3em] text-primary font-bold">
              THE COMPLETE ARCHIVE
            </span>
            <h2 className="font-headline text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-normal text-white leading-none">
              SHOP ALL PRODUCTS
            </h2>
            <p className="font-body text-xs sm:text-sm text-white/60 max-w-md mx-auto">
              Explore our complete collection of {totalProductsCount} sneakers, hoodies, caps, and exclusive collectibles.
            </p>
            <div className="inline-flex items-center gap-2 font-label text-[11px] uppercase tracking-[0.2em] text-primary group-hover:text-white transition-colors">
              VIEW ALL {totalProductsCount} RELEASES
              <span className="material-symbols-outlined text-[14px] group-hover:translate-x-1 transition-transform">
                arrow_forward
              </span>
            </div>
          </div>
        </Link>
      </div>
    </main>
  );
}
