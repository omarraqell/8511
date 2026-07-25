"use client";

import { useState, useEffect, useCallback } from "react";

const TESTIMONIALS = [
  {
    id: 1,
    name: "Ahmad K.",
    location: "Amman, JO",
    text: "Best sneaker store in Jordan, hands down. The curation is next-level — every pair feels handpicked. I've been coming back for two years straight.",
    rating: 5,
    product: "Air Jordan 4 Retro",
  },
  {
    id: 2,
    name: "Sara M.",
    location: "Dubai, UAE",
    text: "Ordered online and had it shipped to Dubai. Packaging was immaculate, authenticity guaranteed. This is the real deal for streetwear in the Middle East.",
    rating: 5,
    product: "Yeezy Boost 350 V2",
  },
  {
    id: 3,
    name: "Omar R.",
    location: "Amman, JO",
    text: "The staff actually knows the culture. They helped me find a pair I didn't even know existed. Supreme collabs, limited Jordans — they have it all.",
    rating: 5,
    product: "Supreme Box Logo Hoodie",
  },
  {
    id: 4,
    name: "Lina T.",
    location: "Riyadh, KSA",
    text: "Walked in looking for a gift and walked out with three bags. The store vibe is incredible — feels like stepping into a sneaker museum.",
    rating: 5,
    product: "Nike Dunk Low",
  },
];

export default function TestimonialCarousel() {
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const next = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setCurrent((c) => (c + 1) % TESTIMONIALS.length);
      setIsAnimating(false);
    }, 400);
  }, [isAnimating]);

  const prev = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setCurrent((c) => (c - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
      setIsAnimating(false);
    }, 400);
  }, [isAnimating]);

  /* Auto-advance every 5s */
  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  const t = TESTIMONIALS[current];

  return (
    <div className="relative flex flex-col items-center">
      {/* Stars */}
      <div className="flex gap-1 mb-6">
        {Array.from({ length: t.rating }).map((_, i) => (
          <span
            key={i}
            className="material-symbols-outlined text-primary text-[20px]"
            style={{ fontVariationSettings: '"FILL" 1' }}
          >
            star
          </span>
        ))}
      </div>

      {/* Quote */}
      <div
        className={`transition-all duration-400 ${
          isAnimating
            ? "opacity-0 translate-y-3"
            : "opacity-100 translate-y-0"
        }`}
      >
        <blockquote className="font-body text-lg sm:text-xl md:text-2xl text-center max-w-2xl leading-relaxed text-on-surface/85 mb-8">
          &ldquo;{t.text}&rdquo;
        </blockquote>

        <div className="text-center">
          <p className="font-label text-sm font-bold uppercase tracking-wider text-on-surface">
            {t.name}
          </p>
          <p className="font-label text-xs text-on-surface/50 uppercase tracking-widest mt-1">
            {t.location} — {t.product}
          </p>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center gap-6 mt-10">
        <button
          onClick={prev}
          className="w-11 h-11 rounded-full border border-on-surface/20 flex items-center justify-center hover:border-primary hover:bg-primary/10 transition-all duration-300"
          aria-label="Previous testimonial"
        >
          <span className="material-symbols-outlined text-[18px] text-on-surface/70">
            arrow_back
          </span>
        </button>

        {/* Dots */}
        <div className="flex gap-2">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === current
                  ? "w-8 bg-primary"
                  : "w-2 bg-on-surface/20 hover:bg-on-surface/40"
              }`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>

        <button
          onClick={next}
          className="w-11 h-11 rounded-full border border-on-surface/20 flex items-center justify-center hover:border-primary hover:bg-primary/10 transition-all duration-300"
          aria-label="Next testimonial"
        >
          <span className="material-symbols-outlined text-[18px] text-on-surface/70">
            arrow_forward
          </span>
        </button>
      </div>
    </div>
  );
}
