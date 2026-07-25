"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

interface Product {
  slug: string;
  name: string;
  imageUrl: string;
  basePrice: { toString(): string } | null;
  brand: { name: string };
}

function TrendingCard({ p }: { p: Product }) {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <Link
      href={`/product/${p.slug}`}
      className="flex-shrink-0 w-[260px] sm:w-[300px] group/card snap-start"
    >
      <div className="relative aspect-square rounded-2xl overflow-hidden bg-on-surface/[0.03] shadow-sm group-hover/card:shadow-xl transition-all duration-500">
        {/* Shimmer/Skeleton loader background */}
        <div
          className={`absolute inset-0 bg-[linear-gradient(90deg,#f3f3f3_25%,#e5e5e5_37%,#f3f3f3_63%)] bg-[length:400%_100%] animate-[shimmer_1.4s_infinite] transition-opacity duration-500 ${
            isLoaded ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
          style={{
            backgroundImage: "linear-gradient(90deg, rgba(0,0,0,0.03) 25%, rgba(0,0,0,0.08) 37%, rgba(0,0,0,0.03) 63%)",
            backgroundSize: "400% 100%",
          }}
        />

        {/* Product image with smooth opacity fade-in */}
        <Image
          src={p.imageUrl}
          alt={p.name}
          fill
          onLoad={() => setIsLoaded(true)}
          className={`object-cover group-hover/card:scale-105 transition-all duration-700 ease-out ${
            isLoaded ? "opacity-100 scale-100" : "opacity-0 scale-95"
          }`}
        />
        <div className="absolute bottom-0 inset-x-0 h-1/3 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-500" />
        <span className="absolute top-3 left-3 font-label text-[9px] uppercase tracking-[0.18em] bg-on-surface text-primary px-3 py-1.5 rounded-full font-semibold">
          NEW
        </span>
      </div>
      <div className="mt-4 px-1">
        <p className="font-label text-[10px] uppercase tracking-[0.2em] text-on-surface/40">
          {p.brand.name}
        </p>
        <h3 className="font-headline text-lg font-bold uppercase tracking-tight text-on-surface leading-snug mt-1 line-clamp-2">
          {p.name}
        </h3>
        {p.basePrice && (
          <p className="font-label text-sm font-bold text-on-surface mt-2">
            {p.basePrice.toString()} JOD
          </p>
        )}
      </div>
    </Link>
  );
}

export default function TrendingScroll({ products }: { products: Product[] }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  function updateScroll() {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 10);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 10);
  }

  useEffect(() => {
    updateScroll();
    const el = scrollRef.current;
    el?.addEventListener("scroll", updateScroll, { passive: true });
    return () => el?.removeEventListener("scroll", updateScroll);
  }, []);

  function scroll(dir: "left" | "right") {
    const el = scrollRef.current;
    if (!el) return;

    // Calculate exact card step size
    const firstCard = el.querySelector(".group\\/card") as HTMLElement;
    const cardWidth = firstCard ? firstCard.offsetWidth : 300;
    const gap = 20; // gap-5 is 20px
    const scrollStep = cardWidth + gap;

    const directionMultiplier = dir === "left" ? -1 : 1;
    const targetScroll = el.scrollLeft + directionMultiplier * scrollStep;

    // Use scrollTo with behavior: "smooth" (native CSS scroll-behavior: smooth handles this beautifully)
    el.scrollTo({
      left: targetScroll,
      behavior: "smooth",
    });
  }

  return (
    <div className="relative group/scroll">
      {/* Scroll arrows */}
      {canScrollLeft && (
        <button
          onClick={() => scroll("left")}
          className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/90 backdrop-blur-md shadow-lg flex items-center justify-center hover:bg-primary transition-colors duration-300 opacity-0 group-hover/scroll:opacity-100"
          aria-label="Scroll left"
        >
          <span className="material-symbols-outlined text-on-surface text-[20px]">
            arrow_back
          </span>
        </button>
      )}
      {canScrollRight && (
        <button
          onClick={() => scroll("right")}
          className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/90 backdrop-blur-md shadow-lg flex items-center justify-center hover:bg-primary transition-colors duration-300 opacity-0 group-hover/scroll:opacity-100"
          aria-label="Scroll right"
        >
          <span className="material-symbols-outlined text-on-surface text-[20px]">
            arrow_forward
          </span>
        </button>
      )}

      {/* Scroll container */}
      <div
        ref={scrollRef}
        className="flex gap-5 overflow-x-auto scrollbar-none px-1 py-2 snap-x snap-mandatory scroll-smooth"
      >
        {products.map((p) => (
          <TrendingCard key={p.slug} p={p} />
        ))}
      </div>
    </div>
  );
}
