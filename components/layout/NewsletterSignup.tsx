"use client";

import { useState } from "react";

export default function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    setEmail("");
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto">
      {submitted ? (
        <div className="flex items-center justify-center gap-3 py-4 text-primary">
          <span
            className="material-symbols-outlined text-[28px]"
            style={{ fontVariationSettings: '"FILL" 1' }}
          >
            check_circle
          </span>
          <span className="font-label text-sm uppercase tracking-widest font-bold">
            You&apos;re on the list
          </span>
        </div>
      ) : (
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
            className="flex-1 bg-white/10 border border-white/20 focus:border-primary px-5 py-4 text-sm text-white placeholder-white/40 focus:outline-none transition-colors duration-300 rounded-lg font-body"
          />
          <button
            type="submit"
            className="bg-primary text-on-surface font-label text-xs uppercase tracking-widest font-bold px-8 py-4 rounded-lg hover:bg-primary/85 transition-colors duration-300 whitespace-nowrap"
          >
            SUBSCRIBE
          </button>
        </div>
      )}
    </form>
  );
}
