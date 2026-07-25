"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCart } from "@/components/cart/CartProvider";
import { useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "@/lib/firebase/client";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/services", label: "Services" },
  { href: "/inquire", label: "Inquire" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname() ?? "/";
  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(href);
  };
  const cart = useCart();
  const [displayName, setDisplayName] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    return onAuthStateChanged(auth, (u) => {
      setDisplayName(u?.displayName || u?.email || null);
    });
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  async function logout() {
    await signOut(auth);
    await fetch("/api/auth/session", { method: "DELETE" });
    await fetch("/api/cart", { method: "DELETE" });
    setDisplayName(null);
    window.location.href = "/";
  }

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-[#E5E5E5] transition-all">
      <div className="flex h-[72px] md:h-[90px] items-center justify-between px-4 sm:px-6 md:px-12">
      {/* Logo */}
      <Link href="/" className="flex min-w-0 items-center" aria-label="Eighty Five Eleven home">
        <Image
          src="/logo.png"
          alt="Eighty Five Eleven"
          width={180}
          height={60}
          className="h-[40px] w-auto object-contain sm:h-[46px] md:h-[50px]"
          style={{ filter: "invert(1)" }}
          priority
        />
      </Link>

      {/* Nav Menu */}
      <nav className="hidden md:flex items-center gap-5 lg:gap-8">
        {NAV.map(n => (
          <Link
            key={n.href}
            href={n.href}
            className={`text-sm font-medium transition-all duration-300 relative py-1 ${
              isActive(n.href) 
                ? "text-[#0A0A0A] border-b-2 border-[#0A0A0A]" 
                : "text-[#555555] hover:text-[#0A0A0A]"
            }`}
          >
            {n.label}
          </Link>
        ))}
      </nav>

      {/* Utility Actions */}
      <div className="flex items-center gap-3 sm:gap-5 md:gap-6">
        {/* Search Icon */}
        <button 
          className="hidden text-[#0A0A0A] hover:opacity-70 transition-opacity sm:flex items-center justify-center"
          aria-label="Search"
        >
          <span className="material-symbols-outlined text-[22px]">search</span>
        </button>

        {/* Cart Icon */}
        <button
          onClick={cart.open}
          className="relative text-[#0A0A0A] hover:opacity-70 transition-opacity flex items-center justify-center"
          aria-label="Open cart"
        >
          <span className="material-symbols-outlined text-[22px]">shopping_cart</span>
          {cart.itemCount > 0 && (
            <span className="absolute -top-1.5 -right-1.5 min-w-[16px] h-4 px-1 bg-[#c8ff00] text-[#0A0A0A] text-[9px] font-bold flex items-center justify-center rounded-full border border-white">
              {cart.itemCount}
            </span>
          )}
        </button>

        {/* User Auth (kept for functionality) */}
        {displayName ? (
          <div className="hidden sm:flex items-center gap-3">
            <span className="hidden lg:inline max-w-[160px] truncate text-xs text-[#555555]">{displayName}</span>
            <button 
              onClick={logout} 
              className="text-xs text-[#555555] hover:text-[#0A0A0A] font-semibold transition-colors"
            >
              LOG OUT
            </button>
          </div>
        ) : (
          <Link 
            href="/login" 
            className="hidden sm:inline text-xs text-[#555555] hover:text-[#0A0A0A] font-semibold transition-colors"
          >
            LOG IN
          </Link>
        )}

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          className="flex h-10 w-10 items-center justify-center border border-[#E5E5E5] text-[#0A0A0A] md:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          <span className="material-symbols-outlined text-[22px]">
            {menuOpen ? "close" : "menu"}
          </span>
        </button>
      </div>
      </div>

      <div
        className={`absolute top-full left-0 w-full md:hidden bg-white shadow-[0_20px_40px_rgba(0,0,0,0.08)] border-t border-[#E5E5E5] transition-all duration-300 ease-out origin-top ${
          menuOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-2 pointer-events-none"
        }`}
      >
        <nav className="flex flex-col px-6 py-4">
          {NAV.map(n => (
            <Link
              key={n.href}
              href={n.href}
              className={`border-b border-[#E5E5E5]/60 py-4 font-label text-xs font-bold uppercase tracking-[0.18em] transition-colors ${
                isActive(n.href) ? "text-[#0A0A0A]" : "text-[#555555] hover:text-[#0A0A0A]"
              }`}
            >
              {n.label}
            </Link>
          ))}
          <button
            type="button"
            className="flex items-center gap-2 border-b border-[#E5E5E5]/60 py-4 text-left font-label text-xs font-bold uppercase tracking-[0.18em] text-[#555555] hover:text-[#0A0A0A] transition-colors sm:hidden"
          >
            <span className="material-symbols-outlined text-[18px]">search</span>
            SEARCH
          </button>
          {displayName ? (
            <button
              onClick={logout}
              className="py-4 text-left font-label text-xs font-bold uppercase tracking-[0.18em] text-[#555555] hover:text-[#DA291C] transition-colors"
            >
              LOG OUT
            </button>
          ) : (
            <Link
              href="/login"
              className="py-4 font-label text-xs font-bold uppercase tracking-[0.18em] text-[#555555] hover:text-[#0A0A0A] transition-colors sm:hidden"
            >
              LOG IN
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
