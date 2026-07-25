import Link from "next/link";
import Image from "next/image";
import { loadProducts, loadKB } from "@/lib/catalog";
import BrandMarquee from "@/components/layout/BrandMarquee";
import TrendingScroll from "@/components/layout/TrendingScroll";
import CountdownTimer from "@/components/layout/CountdownTimer";
import TestimonialCarousel from "@/components/layout/TestimonialCarousel";
import NewsletterSignup from "@/components/layout/NewsletterSignup";

export const dynamic = "force-dynamic";

function formatPrice(p: { basePrice: { toString(): string } | null }) {
  return p.basePrice ? `${p.basePrice.toString()} JOD` : null;
}

export default async function Home() {
  const rawProducts = await loadProducts();
  
  // Serialize products for Client Components to prevent Prisma Decimal/Date errors
  const serializedProducts = rawProducts.map((p) => ({
    slug: p.slug,
    name: p.name,
    imageUrl: p.imageUrl,
    basePrice: p.basePrice ? p.basePrice.toString() : null,
    brand: {
      name: p.brand.name,
    },
  }));

  const featured = rawProducts.slice(0, 3);
  const trending = serializedProducts.slice(3, 9);
  const services = loadKB().filter(c => c.type === "service").slice(0, 4);

  return (
    <main className="flex-grow">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[calc(100svh-72px)] overflow-hidden border-b border-on-surface/15 bg-white grid grid-cols-1 md:h-[calc(100vh-90px)] md:grid-cols-[42%_58%]">
        {/* Mobile Background Image (absolute on mobile) */}
        <div className="absolute inset-0 z-0 md:hidden">
          <Image
            src="/mobile-hero.png"
            alt="Featured sneaker"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[center_60%]"
          />
          {/* Gradient overlay to ensure top text is readable */}
          <div className="absolute inset-0 bg-gradient-to-b from-white via-white/85 to-transparent" />
        </div>

        {/* LEFT — Text content */}
        <div className="relative z-10 flex flex-col justify-center px-5 pt-16 pb-12 sm:px-6 md:px-10 md:py-10 lg:pl-20 lg:pr-12 md:bg-white h-full">
          <p className="font-label text-[10px] uppercase tracking-[0.28em] sm:tracking-[0.42em] text-on-surface/50 mb-5 md:mb-6 reveal delay-100">
            EST. 2021 — AMMAN
          </p>
          <h1 className="font-headline text-[3.8rem] sm:text-[4.5rem] md:text-[96px] lg:text-[110px] xl:text-[120px] font-black uppercase tracking-normal leading-[0.9] md:leading-[0.85] mb-6 md:mb-8 text-on-surface reveal delay-200">
            EIGHTY<br />FIVE<br />ELEVEN
          </h1>
          <p className="font-body text-[14px] sm:text-[15px] md:text-[16px] lg:text-[17px] text-on-surface/75 max-w-[380px] mb-8 md:mb-10 leading-[1.65] reveal delay-300">
            Advocates of the sneaker streetwear culture.
            High-fashion editorial meets street culture in
            the heart of Jordan.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 reveal delay-400">
            <Link
              href="/shop"
              className="inline-flex h-[48px] md:h-[52px] w-full min-w-0 items-center justify-center bg-on-surface text-surface font-label text-[11px] uppercase tracking-[0.18em] px-7 hover:bg-primary hover:text-on-surface transition-colors duration-300 rounded-[4px] sm:w-auto sm:min-w-[180px] font-bold"
            >
              SHOP NOW <span className="material-symbols-outlined ml-4 text-[20px] md:text-[22px]">arrow_forward</span>
            </Link>
            <Link
              href="/chat"
              className="inline-flex h-[48px] md:h-[52px] w-full min-w-0 items-center justify-center border border-on-surface text-on-surface bg-white/55 font-label text-[11px] uppercase tracking-[0.18em] px-7 hover:border-primary hover:text-on-surface hover:bg-primary transition-colors duration-300 rounded-[4px] sm:w-auto sm:min-w-[220px] font-semibold backdrop-blur-[2px]"
            >
              ASK THE ASSISTANT
            </Link>
          </div>
        </div>

        {/* RIGHT — Sneaker image (Desktop) */}
        <div className="relative hidden md:block">
          <Image
            src="/hero.png"
            alt="Featured sneaker"
            fill
            priority
            sizes="58vw"
            className="object-cover object-[center_center]"
          />
          {/* Gradient fade on left edge of image to blend into white */}
          <div className="absolute inset-y-0 left-0 w-[120px] bg-[linear-gradient(90deg,#ffffff_0%,rgba(255,255,255,0.6)_40%,rgba(255,255,255,0)_100%)]" />
        </div>
      </section>

      {/* 2. BRAND TICKER */}
      <div className="relative w-full h-[72px] md:h-[90px] bg-[#0A0A0A] border-y border-on-surface/10 overflow-hidden flex items-center">
        <div className="absolute left-0 top-0 bottom-0 w-24 z-10 bg-[linear-gradient(to_right,#0A0A0A,transparent)]" />
        <div className="absolute right-0 top-0 bottom-0 w-24 z-10 bg-[linear-gradient(to_left,#0A0A0A,transparent)]" />
        <BrandMarquee />
      </div>

      {/* 3. SHOP BY CATEGORY (Shopify-Style Grid) */}
      <section className="px-5 sm:px-6 md:px-10 lg:px-20 py-16 md:py-24 bg-surface">
        <div className="text-center mb-12 reveal">
          <p className="font-label text-[10px] uppercase tracking-[0.3em] text-on-surface/40 mb-3">
            CURATED COLLECTIONS
          </p>
          <h2 className="font-headline text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-normal text-on-surface">
            SHOP BY BRAND
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {[
            { name: "NIKE", query: "nike", img: "/images/sneaker-collection.png" },
            { name: "ADIDAS", query: "adidas", img: "/hero.png" },
            { name: "SUPREME", query: "supreme", img: "/images/lifestyle-flatlay.png" },
            { name: "JORDAN", query: "jordan", img: "/hero1.png" },
          ].map((cat, idx) => (
            <Link
              key={cat.name}
              href={`/shop?brand=${cat.query}`}
              className={`group relative aspect-[4/5] overflow-hidden rounded-2xl bg-black reveal-scale ${
                idx === 1 ? "delay-100" : idx === 2 ? "delay-200" : idx === 3 ? "delay-300" : ""
              }`}
            >
              <Image
                src={cat.img}
                alt={cat.name}
                fill
                className="object-cover opacity-75 group-hover:scale-105 group-hover:opacity-60 transition-all duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-5 inset-x-0 text-center">
                <h3 className="font-headline text-2xl sm:text-3xl font-black tracking-wider text-white uppercase group-hover:text-primary transition-colors">
                  {cat.name}
                </h3>
                <span className="inline-flex items-center gap-1 font-label text-[10px] text-white/70 uppercase tracking-widest mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  EXPLORE <span className="material-symbols-outlined text-[12px]">arrow_forward</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. TRENDING NOW & DROP COUNTDOWN (Shopify-Style Highlight) */}
      <section className="px-5 sm:px-6 md:px-10 lg:px-20 py-16 md:py-24 border-t border-on-surface/10 bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-[30%_70%] gap-12 items-center">
          <div className="reveal">
            <span className="font-label text-[10px] uppercase tracking-[0.3em] text-on-surface/40">
              URGENT DROPS
            </span>
            <h2 className="font-headline text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-normal text-on-surface mt-2 mb-6 leading-none">
              NEXT DROP COUNTDOWN
            </h2>
            <p className="font-body text-sm text-on-surface/75 mb-8 max-w-sm">
              Exclusive items are releasing soon. Set your calendar. Don&apos;t miss out on authentic high-demand street culture releases.
            </p>
            <CountdownTimer />
          </div>

          <div className="reveal-right">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-headline text-2xl sm:text-3xl font-black uppercase tracking-tight text-on-surface">
                TRENDING NOW
              </h3>
              <Link
                href="/shop"
                className="font-label text-[11px] uppercase tracking-[0.18em] text-on-surface/60 hover:text-primary transition-colors flex items-center gap-1"
              >
                BROWSE ALL <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
              </Link>
            </div>
            {trending.length > 0 ? (
              <TrendingScroll products={trending} />
            ) : (
              <div className="py-12 text-center text-on-surface/40 font-label text-sm uppercase tracking-wider">
                New arrivals releasing soon.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 5. FEATURED DROPS (Original Product Grid, cleaned up) */}
      <section className="px-5 sm:px-6 md:px-10 lg:px-20 py-16 md:py-28 bg-surface border-t border-on-surface/10">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-4 reveal">
          <div>
            <p className="font-label text-[10px] uppercase tracking-[0.3em] text-on-surface/40 mb-3">
              LATEST ARRIVALS
            </p>
            <h2 className="font-headline text-4xl sm:text-5xl md:text-7xl font-black uppercase tracking-normal text-on-surface leading-none">
              FEATURED DROPS
            </h2>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 font-label text-[11px] uppercase tracking-[0.2em] text-on-surface/70 hover:text-on-surface transition-colors group"
          >
            VIEW ALL RELEASES
            <span className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
          </Link>
        </div>
        {/* Thin rule */}
        <div className="w-full h-px bg-on-surface/10 mb-14 reveal" />

        {/* Product grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-7 md:gap-9">
          {featured.map((p, i) => (
            <Link
              key={p.slug}
              href={`/product/${p.slug}`}
              className={`group relative flex flex-col bg-white rounded-xl sm:rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 ease-out will-change-transform reveal-scale ${
                i === 1 ? "delay-150" : i === 2 ? "delay-300" : ""
              }`}
            >
              {/* Accent line — reveals on hover */}
              <div className="absolute top-0 left-0 right-0 h-[2px] sm:h-1 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out origin-center z-20" />

              {/* Image area */}
              <div className="relative aspect-square bg-white overflow-hidden">
                {/* Brand badge — frosted glass */}
                <span className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 font-label text-[8px] sm:text-[9px] uppercase tracking-[0.18em] bg-white/90 backdrop-blur-md text-on-surface/85 px-2.5 py-1 sm:px-3.5 sm:py-1.5 rounded-full font-semibold border border-on-surface/[0.08]">
                  {p.brand.name}
                </span>

                {/* Product image */}
                <Image
                  src={p.imageUrl}
                  alt={p.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out will-change-transform"
                />

                {/* Quick View button — slides up on hover */}
                <div className="absolute inset-x-0 bottom-0 flex justify-center pb-4 sm:pb-6 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 ease-out z-10">
                  <span className="inline-flex items-center gap-1.5 sm:gap-2 bg-on-surface text-surface font-label text-[8px] sm:text-[10px] uppercase tracking-[0.18em] px-4 py-2 sm:px-6 sm:py-2.5 rounded-full font-semibold shadow-lg hover:bg-primary hover:text-on-surface transition-colors">
                    QUICK VIEW
                    <span className="material-symbols-outlined text-[12px] sm:text-[14px]">arrow_outward</span>
                  </span>
                </div>

                {/* Hover dim overlay */}
                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </div>

              {/* Product info */}
              <div className="flex flex-col gap-1 sm:gap-2 px-4 py-4 sm:px-6 sm:py-5">
                <p className="font-label text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-on-surface/40">
                  {p.brand.name}
                </p>
                <h3 className="font-headline text-sm sm:text-lg md:text-xl font-bold uppercase tracking-tight text-on-surface leading-snug line-clamp-2">
                  {p.name}
                </h3>
                {formatPrice(p) && (
                  <div className="flex items-center gap-2 mt-1 sm:gap-2.5">
                    <span className="w-[2px] h-3 sm:w-[3px] sm:h-4 bg-primary rounded-full" />
                    <p className="font-label text-xs sm:text-[14px] font-bold text-on-surface tracking-wide">
                      {formatPrice(p)}
                    </p>
                  </div>
                )}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. EDITORIAL PROMOTION BANNER */}
      <section className="relative w-full min-h-[500px] flex items-center justify-center bg-black overflow-hidden py-20 px-5 sm:px-6 md:px-10 lg:px-20 border-t border-on-surface/10">
        <Image
          src="/images/editorial-lookbook.png"
          alt="Streetwear Lookbook"
          fill
          className="object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />

        <div className="relative z-10 max-w-2xl mr-auto text-white reveal-left">
          <p className="font-label text-[11px] uppercase tracking-[0.3em] text-primary mb-4 font-bold">
            NEW LEVEL EDITORIAL
          </p>
          <h2 className="font-headline text-5xl sm:text-6xl md:text-8xl font-black uppercase tracking-normal leading-none mb-6">
            CULTURE <br />IS AN ART
          </h2>
          <p className="font-body text-sm sm:text-base text-white/80 max-w-lg mb-8 leading-relaxed">
            Eighty Five Eleven is more than e-commerce. We showcase streetwear as a medium of self-expression. Dive deep into the aesthetic curated directly in Amman, Jordan.
          </p>
          <Link
            href="/about"
            className="inline-flex h-[52px] items-center justify-center bg-primary text-on-surface font-label text-[11px] uppercase tracking-[0.18em] px-8 hover:bg-white hover:text-black transition-colors duration-300 rounded-[4px] font-bold"
          >
            OUR STORY <span className="material-symbols-outlined ml-4 text-[22px]">arrow_forward</span>
          </Link>
        </div>
      </section>

      {/* 7. MORE THAN A SHOP (Services) */}
      <section className="px-5 sm:px-6 md:px-10 lg:px-20 py-16 md:py-24 bg-surface border-t border-on-surface/10">
        <h2 className="font-headline text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-normal text-on-surface mb-10 md:mb-16 reveal">
          MORE THAN A SHOP
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
          {services.map((s, i) => (
            <div
              key={s.id}
              className={`flex items-start gap-4 sm:gap-6 group cursor-default pb-8 border-b border-on-surface/10 ${
                i % 2 === 0 ? "reveal-left" : "reveal-right delay-150"
              }`}
            >
              <span className="font-headline text-4xl font-bold text-primary leading-none">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-headline text-2xl font-bold uppercase tracking-tight text-on-surface mb-2 group-hover:text-primary transition-colors">
                  {s.title}
                </h3>
                <p className="font-body text-sm text-on-surface/70">{s.text}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-12 reveal">
          <Link
            href="/services"
            className="inline-flex items-center justify-center border border-on-surface text-on-surface font-label text-xs uppercase tracking-widest px-8 py-4 hover:border-primary hover:text-primary transition-colors duration-300 rounded"
          >
            ALL EIGHT SERVICES <span className="material-symbols-outlined ml-2 text-sm">arrow_forward</span>
          </Link>
        </div>
      </section>

      {/* 8. SOCIAL PROOF / REVIEWS CAROUSEL */}
      <section className="px-5 sm:px-6 md:px-10 lg:px-20 py-16 md:py-24 bg-white border-t border-on-surface/10">
        <div className="max-w-4xl mx-auto reveal">
          <div className="text-center mb-10">
            <p className="font-label text-[10px] uppercase tracking-[0.3em] text-on-surface/40 mb-3">
              WHAT THEY SAY
            </p>
            <h2 className="font-headline text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-normal text-on-surface">
              THE STREET COMMUNITY
            </h2>
          </div>
          <TestimonialCarousel />
        </div>
      </section>

      {/* 9. SOCIAL FEED / INSTAGRAM GALLERY */}
      <section className="px-5 sm:px-6 md:px-10 lg:px-20 py-16 md:py-24 bg-surface border-t border-on-surface/10">
        <div className="text-center mb-12 reveal">
          <p className="font-label text-[10px] uppercase tracking-[0.3em] text-on-surface/40 mb-3">
            GET INSPIRED
          </p>
          <h2 className="font-headline text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-normal text-on-surface">
            @EIGHTYFIVEELEVEN
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { img: "/images/lifestyle-flatlay.png", link: "https://instagram.com" },
            { img: "/images/sneaker-collection.png", link: "https://instagram.com" },
            { img: "/images/editorial-lookbook.png", link: "https://instagram.com" },
            { img: "/hero.png", link: "https://instagram.com" },
          ].map((feed, idx) => (
            <a
              key={idx}
              href={feed.link}
              target="_blank"
              rel="noreferrer"
              className={`group relative aspect-square overflow-hidden rounded-2xl bg-black reveal-scale ${
                idx === 1 ? "delay-100" : idx === 2 ? "delay-200" : idx === 3 ? "delay-300" : ""
              }`}
            >
              <Image
                src={feed.img}
                alt="Instagram Streetwear Look"
                fill
                className="object-cover opacity-90 group-hover:scale-105 group-hover:opacity-70 transition-all duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="material-symbols-outlined text-white text-[32px] translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
                  photo_camera
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* 10. NEWSLETTER / EMAIL CAPTURE BANNER */}
      <section className="relative bg-[#0A0A0A] text-white px-5 sm:px-8 md:px-16 py-20 text-center border-t border-on-surface/10 overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(ellipse_at_center,var(--color-primary),transparent_70%)]" />
        <div className="relative z-10 max-w-xl mx-auto reveal-scale">
          <p className="font-label text-xs uppercase tracking-[0.25em] text-primary mb-4 font-bold">
            JOIN THE CLUB
          </p>
          <h2 className="font-headline text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-normal mb-4">
            GET 10% OFF YOUR FIRST DROP
          </h2>
          <p className="font-body text-xs sm:text-sm text-white/60 mb-8 max-w-md mx-auto">
            Subscribe to receive notifications for premium collections, restocking alerts, and exclusive events.
          </p>
          <NewsletterSignup />
        </div>
      </section>

      {/* 11. STORE LOCATOR */}
      <section className="px-5 sm:px-6 md:px-10 lg:px-20 py-20 md:py-32 bg-[#09090b] text-[#fafaf9] flex flex-col items-center text-center overflow-hidden">
        <h2 className="font-headline text-4xl md:text-5xl lg:text-7xl font-black uppercase tracking-normal mb-8 leading-tight reveal-scale">
          VISIT US — SWEFIEH VILLAGE<br />AMMAN · JORDAN
        </h2>
        <p className="font-label text-sm uppercase tracking-widest text-[#fafaf9]/70 mb-12 max-w-lg reveal-scale delay-150">
          Experience the curation in person. Open daily from 12:00 PM to 10:00 PM.
        </p>
        <div className="reveal-scale delay-300">
          <a
            href="https://maps.google.com/?cid=15121294295697539889"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center bg-[#fafaf9] text-[#09090b] font-label text-xs uppercase tracking-widest px-8 py-4 hover:bg-primary hover:text-white transition-colors duration-300 rounded"
          >
            OPEN IN GOOGLE MAPS <span className="material-symbols-outlined ml-2 text-sm">arrow_forward</span>
          </a>
        </div>
      </section>
    </main>
  );
}
