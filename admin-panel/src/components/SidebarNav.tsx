"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useToast } from "@/lib/toast";

interface SidebarNavProps {
  onLogout: () => Promise<unknown>;
}

export default function SidebarNav({ onLogout }: SidebarNavProps) {
  const pathname = usePathname();
  const { showToast } = useToast();
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [mobileNotificationsOpen, setMobileNotificationsOpen] = useState(false);
  const [mobileProfileOpen, setMobileProfileOpen] = useState(false);
  const mobileActionsRef = useRef<HTMLDivElement>(null);

  // Helper to determine if route is active
  const isDashboardActive = pathname === "/";
  const isProductsActive = pathname.startsWith("/products");
  const isInventoryActive = pathname === "/inventory";
  const isInquiriesActive = pathname === "/inquiries";
  const isSettingsActive = pathname.startsWith("/settings");
  const isVariantsActive = pathname === "/settings/variants";
  const isCategoriesActive = pathname === "/settings/categories";
  const isColorsActive = pathname === "/settings/colors";
  const isBrandsActive = pathname === "/settings/brands";

  useEffect(() => {
    function handlePointerDown(event: MouseEvent) {
      if (!mobileActionsRef.current?.contains(event.target as Node)) {
        setMobileNotificationsOpen(false);
        setMobileProfileOpen(false);
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, []);

  const linkClass = (isActive: boolean) =>
    `flex items-center gap-3 px-4 py-2.5 font-label text-xs tracking-[0.15em] uppercase font-semibold transition-all rounded-none ${
      isActive
        ? "bg-[#c8ff00] text-[#0A0A0A]"
        : "text-[#555555] hover:bg-[#FAFAFA] hover:text-[#0A0A0A]"
    }`;

  const navContent = (
    <>
      <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto min-h-0 select-none">
        <Link
          href="/"
          className={linkClass(isDashboardActive)}
          onClick={() => setMobileOpen(false)}
        >
          <span className="material-symbols-outlined text-[18px]">dashboard</span> Dashboard
        </Link>

        <Link
          href="/products"
          className={linkClass(isProductsActive)}
          onClick={() => setMobileOpen(false)}
        >
          <span className="material-symbols-outlined text-[18px]">inventory_2</span> Products
        </Link>

        <Link
          href="/inventory"
          className={linkClass(isInventoryActive)}
          onClick={() => setMobileOpen(false)}
        >
          <span className="material-symbols-outlined text-[18px]">list_alt</span> Inventory
        </Link>

        <Link
          href="/inquiries"
          className={linkClass(isInquiriesActive)}
          onClick={() => setMobileOpen(false)}
        >
          <span className="material-symbols-outlined text-[18px]">mail</span> Inquiries
        </Link>

        <Link
          href="#"
          className={linkClass(false)}
          onClick={(e) => {
            e.preventDefault();
            setMobileOpen(false);
          }}
        >
          <span className="material-symbols-outlined text-[18px]">sell</span> Drops
        </Link>

        <Link
          href="#"
          className={linkClass(false)}
          onClick={(e) => {
            e.preventDefault();
            setMobileOpen(false);
          }}
        >
          <span className="material-symbols-outlined text-[18px]">shopping_cart</span> Orders
        </Link>

        <Link
          href="#"
          className={linkClass(false)}
          onClick={(e) => {
            e.preventDefault();
            setMobileOpen(false);
          }}
        >
          <span className="material-symbols-outlined text-[18px]">group</span> Customers
        </Link>

        <Link
          href="#"
          className={linkClass(false)}
          onClick={(e) => {
            e.preventDefault();
            setMobileOpen(false);
          }}
        >
          <span className="material-symbols-outlined text-[18px]">monitoring</span> Analytics
        </Link>

        {/* Store Settings Dropdown */}
        <div>
          <button
            onClick={() => setSettingsOpen(!settingsOpen)}
            className={`w-full flex items-center justify-between px-4 py-2.5 font-label text-xs tracking-[0.15em] uppercase font-semibold transition-all rounded-none ${
              isSettingsActive
                ? "bg-[#c8ff00] text-[#0A0A0A]"
                : "text-[#555555] hover:bg-[#FAFAFA] hover:text-[#0A0A0A]"
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-[18px]">settings</span>
              Store Settings
            </div>
            <span className={`material-symbols-outlined text-[16px] transition-transform ${settingsOpen ? "rotate-180" : ""}`}>
              expand_more
            </span>
          </button>
          
          <div className={`overflow-hidden transition-[max-height,opacity] duration-300 ease-in-out ${settingsOpen ? "max-h-[300px] opacity-100" : "max-h-0 opacity-0"}`}>
            <div className="bg-[#FAFAFA] pl-[3.25rem] pr-4 py-1.5 border-y border-[#E5E5E5]/50 shadow-inner">
              <Link
                href="/settings/variants"
                className={`block py-2 font-label text-[10px] tracking-[0.15em] uppercase font-semibold transition-colors ${
                  isVariantsActive ? "text-[#0A0A0A]" : "text-[#777777] hover:text-[#0A0A0A]"
                }`}
                onClick={() => setMobileOpen(false)}
              >
                Variant Types
              </Link>
              <Link
                href="/settings/categories"
                className={`block py-2 font-label text-[10px] tracking-[0.15em] uppercase font-semibold transition-colors ${
                  isCategoriesActive ? "text-[#0A0A0A]" : "text-[#777777] hover:text-[#0A0A0A]"
                }`}
                onClick={() => setMobileOpen(false)}
              >
                Categories
              </Link>
              <Link
                href="/settings/colors"
                className={`block py-2 font-label text-[10px] tracking-[0.15em] uppercase font-semibold transition-colors ${
                  isColorsActive ? "text-[#0A0A0A]" : "text-[#777777] hover:text-[#0A0A0A]"
                }`}
                onClick={() => setMobileOpen(false)}
              >
                Colors
              </Link>
              <Link
                href="/settings/brands"
                className={`block py-2 font-label text-[10px] tracking-[0.15em] uppercase font-semibold transition-colors ${
                  isBrandsActive ? "text-[#0A0A0A]" : "text-[#777777] hover:text-[#0A0A0A]"
                }`}
                onClick={() => setMobileOpen(false)}
              >
                Brands / Vendors
              </Link>
            </div>
          </div>
        </div>

        {/* New Drop Button */}
        <div className="pt-4">
          <button 
            type="button" 
            className="w-full bg-[#0A0A0A] hover:bg-[#222222] text-white py-3 font-label text-[10px] tracking-[0.2em] uppercase font-bold transition-all rounded-none"
            onClick={() => showToast("Creating a new drop...", "info")}
          >
            NEW DROP
          </button>
        </div>
      </nav>

      <div className="p-4 border-t border-[#E5E5E5]">
        <button
          onClick={() => setShowLogoutModal(true)}
          className="w-full bg-[#FAFAFA] border border-[#CCCCCC] hover:border-[#0A0A0A] text-[#0A0A0A] py-3 font-label text-[10px] tracking-[0.2em] uppercase font-semibold transition-all rounded-none flex items-center justify-center gap-2"
        >
          <span className="material-symbols-outlined text-[14px]">logout</span> LOG OUT
        </button>
      </div>
    </>
  );

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-50 flex h-16 items-center justify-between border-b border-[#E5E5E5] bg-white px-4 md:hidden">
        <Link href="/" aria-label="Eighty Five Eleven admin home" className="flex min-w-0 items-center">
          <Image
            src="/logo.png"
            alt="Eighty Five Eleven"
            width={160}
            height={56}
            className="h-10 w-auto object-contain"
            style={{ filter: "invert(1)" }}
            priority
          />
        </Link>
        <div ref={mobileActionsRef} className="flex items-center gap-1.5">
          <div className="relative">
            <button
              type="button"
              aria-label="Notifications"
              aria-expanded={mobileNotificationsOpen}
              onClick={() => {
                setMobileNotificationsOpen((open) => !open);
                setMobileProfileOpen(false);
              }}
              className="flex h-10 w-10 items-center justify-center text-[#0A0A0A] hover:opacity-75"
            >
              <span className="material-symbols-outlined text-[22px]">notifications</span>
            </button>

            {mobileNotificationsOpen && (
              <div className="absolute right-0 top-12 w-[min(18rem,calc(100vw-2rem))] bg-white border border-[#E5E5E5] shadow-lg p-4">
                <span className="font-label text-[10px] tracking-[0.15em] uppercase font-bold text-[#0A0A0A]">
                  Notifications
                </span>
                <p className="mt-3 text-sm text-[#666666]">No new admin alerts.</p>
              </div>
            )}
          </div>

          <div className="relative">
            <button
              type="button"
              aria-label="Admin profile"
              aria-expanded={mobileProfileOpen}
              onClick={() => {
                setMobileProfileOpen((open) => !open);
                setMobileNotificationsOpen(false);
              }}
              className="flex h-10 w-10 items-center justify-center text-[#0A0A0A] hover:opacity-75"
            >
              <span className="material-symbols-outlined text-[23px]">account_circle</span>
            </button>

            {mobileProfileOpen && (
              <div className="absolute right-0 top-12 w-[min(14rem,calc(100vw-2rem))] bg-white border border-[#E5E5E5] shadow-lg p-2">
                <Link
                  href="/settings"
                  onClick={() => setMobileProfileOpen(false)}
                  className="flex items-center gap-2 px-3 py-3 font-label text-[11px] tracking-[0.1em] uppercase font-semibold text-[#555555] hover:bg-[#FAFAFA] hover:text-[#0A0A0A] transition-colors"
                >
                  <span className="material-symbols-outlined text-[18px]">manage_accounts</span>
                  Profile
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setMobileProfileOpen(false);
                    setShowLogoutModal(true);
                  }}
                  className="w-full flex items-center gap-2 px-3 py-3 font-label text-[11px] tracking-[0.1em] uppercase font-semibold text-[#555555] hover:bg-[#FAFAFA] hover:text-[#0A0A0A] transition-colors text-left"
                >
                  <span className="material-symbols-outlined text-[18px]">logout</span>
                  Log Out
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileOpen((open) => !open);
              setMobileNotificationsOpen(false);
              setMobileProfileOpen(false);
            }}
            className="flex h-10 w-10 items-center justify-center border border-[#E5E5E5] text-[#0A0A0A]"
            aria-label={mobileOpen ? "Close admin menu" : "Open admin menu"}
            aria-expanded={mobileOpen}
          >
            <span className="material-symbols-outlined text-[22px]">
              {mobileOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      <div
        onClick={() => setMobileOpen(false)}
        className={`fixed inset-0 z-40 bg-black/35 backdrop-blur-sm transition-opacity md:hidden ${
          mobileOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!mobileOpen}
      />

      <aside
        className={`fixed left-0 top-0 z-50 flex h-dvh w-[min(18rem,86vw)] flex-col overflow-hidden border-r border-[#E5E5E5] bg-white text-[#0A0A0A] transition-transform duration-300 md:sticky md:top-0 md:z-20 md:h-screen md:w-64 md:translate-x-0 md:shrink-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand Logo Header */}
        <div className="flex items-center justify-between border-b border-[#E5E5E5] px-5 py-4 md:justify-start md:px-6 md:py-5">
          <Link href="/" aria-label="Eighty Five Eleven home" className="hover:opacity-80 transition-opacity block min-w-0 md:w-full">
            <Image
              src="/logo.png"
              alt="Eighty Five Eleven"
              width={200}
              height={70}
              className="h-[44px] w-auto object-contain md:h-[56px]"
              style={{ filter: "invert(1)" }}
              priority
            />
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="flex h-9 w-9 items-center justify-center border border-[#E5E5E5] md:hidden"
            aria-label="Close admin menu"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {navContent}
      </aside>

      {/* Logout Confirmation Modal */}
      {showLogoutModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white border border-[#E5E5E5] rounded-md shadow-lg max-w-sm w-full p-8">
            <h3 className="font-display text-lg font-bold text-[#0A0A0A] mb-3 uppercase">
              LOG OUT
            </h3>
            <p className="text-sm text-[#666666] mb-8 font-body">
              Are you sure you want to log out?
            </p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setShowLogoutModal(false)}
                className="border border-[#E5E5E5] hover:border-[#0A0A0A] bg-white text-[#0A0A0A] px-6 py-2.5 font-label text-xs tracking-wider uppercase transition-colors rounded-none font-semibold"
              >
                CANCEL
              </button>
              <button
                onClick={async () => {
                  setShowLogoutModal(false);
                  await onLogout();
                  window.location.href = "/login";
                }}
                className="bg-red-500 hover:bg-red-600 text-white px-6 py-2.5 font-label text-xs tracking-wider uppercase font-bold transition-all rounded-none"
              >
                LOG OUT
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
