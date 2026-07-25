"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/cart/CartProvider";

interface Variant {
  id: number;
  sizeEu: string;
  stock: number;
  price: any;
}

interface Product {
  id: number;
  name: string;
  slug: string;
  description: string;
  imageUrl: string;
  basePrice: any;
  brand: {
    name: string;
    slug: string;
  };
  variants: Variant[];
  images?: { url: string }[];
}

interface ProductDetailClientProps {
  product: Product;
  related: Product[];
}

export default function ProductDetailClient({ product, related }: ProductDetailClientProps) {
  const cart = useCart();
  const [selectedVariant, setSelectedVariant] = useState<Variant | null>(
    product.variants.find(v => v.stock > 0) || product.variants[0] || null
  );
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<string | null>(null);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [is3DOpen, setIs3DOpen] = useState(false);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const thumbnailsRef = useRef<HTMLDivElement>(null);

  const scrollThumbnails = (direction: "left" | "right") => {
    if (thumbnailsRef.current) {
      const scrollAmount = 200;
      thumbnailsRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    if (thumbnailsRef.current && thumbnailsRef.current.children[activeImageIdx]) {
      const activeChild = thumbnailsRef.current.children[activeImageIdx] as HTMLElement;
      // Scroll the container so the active child is visible, centering it if possible
      activeChild.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  }, [activeImageIdx]);

  // Conversion: EU to US sneaker sizes
  function euToUs(eu: string) {
    const num = parseFloat(eu);
    if (isNaN(num)) return eu;
    if (num === 36) return "4Y";
    if (num === 37.5) return "5Y";
    if (num === 38) return "5.5Y";
    if (num === 39) return "6.5Y";
    if (num === 40) return "7";
    if (num === 40.5) return "7.5";
    if (num === 41) return "8";
    if (num === 42) return "8.5";
    if (num === 42.5) return "9";
    if (num === 43) return "9.5";
    if (num === 44) return "10";
    if (num === 44.5) return "10.5";
    if (num === 45) return "11";
    if (num === 45.5) return "11.5";
    if (num === 46) return "12";
    if (num === 47.5) return "13";
    return (num - 33).toString();
  }

  // Gallery images (retrieved from database, falling back to primary imageUrl)
  const images = product.images && product.images.length > 0 
    ? [product.imageUrl, ...product.images.map(img => img.url).filter(url => url !== product.imageUrl)] 
    : [product.imageUrl];

  const visibleImages = images.slice(0, 4);
  const colsClass = visibleImages.length === 2 ? "grid-cols-2" : visibleImages.length === 3 ? "grid-cols-3" : "grid-cols-4";

  const originalPrice = product.basePrice ? Number(product.basePrice) * 1.15 : 0;
  const currentPrice = product.basePrice ? Number(product.basePrice) : 0;

  async function handleAddToCart() {
    if (!selectedVariant) return;
    setIsAdding(true);
    try {
      await cart.addItem({
        productId: product.id,
        variantId: selectedVariant.id,
        quantity: quantity,
      });
      cart.open();
    } catch (err) {
      console.error(err);
    } finally {
      setIsAdding(false);
    }
  }

  // Toggle Accordion Tabs
  const toggleTab = (tab: string) => {
    setActiveTab(prev => (prev === tab ? null : tab));
  };

  // WhatsApp contact link
  const sizeLabel = selectedVariant ? `US ${euToUs(selectedVariant.sizeEu)} (EU ${selectedVariant.sizeEu})` : "";
  const whatsAppText = encodeURIComponent(
    `Hello Eighty Five Eleven, I'm interested in the "${product.name}" in size ${sizeLabel}. Is it currently available at Swefieh Village?`
  );
  const whatsAppUrl = `https://wa.me/962798511851?text=${whatsAppText}`;

  return (
    <div className="w-full">
      {/* 3D AR Viewer Mock Modal */}
      {is3DOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-3 sm:p-4">
          <div className="relative max-h-[92svh] w-full max-w-3xl overflow-y-auto bg-white border border-[#E5E5E5] p-5 sm:p-8 flex flex-col items-center">
            <button
              onClick={() => setIs3DOpen(false)}
              className="absolute right-4 top-4 text-black hover:opacity-70 transition-opacity"
            >
              <span className="material-symbols-outlined text-3xl">close</span>
            </button>
            <h3 className="font-display text-2xl font-black uppercase tracking-tight text-[#0A0A0A] mb-4">
              3D AR VIEWER
            </h3>
            <div className="w-full aspect-video bg-[#EAEAEA] relative overflow-hidden flex items-center justify-center border border-[#E5E5E5]">
              {/* Spinner & Mock interactive canvas */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                <span className="material-symbols-outlined text-5xl text-black animate-spin mb-4">
                  hourglass_empty
                </span>
                <span className="font-label text-xs uppercase tracking-widest font-bold text-black">
                  Loading Interactive 3D Model...
                </span>
                <p className="text-[11px] text-[#555555] max-w-md mt-2 font-body leading-relaxed">
                  Scan QR code on your mobile device to view this sneaker in Augmented Reality (AR) directly in your room.
                </p>
              </div>
              <Image
                src={product.imageUrl}
                alt={product.name}
                fill
                className="object-contain p-12 opacity-30 animate-pulse"
              />
            </div>
            <div className="mt-6 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
              <div className="w-16 h-16 bg-black flex items-center justify-center text-white font-black text-xl">
                8511
              </div>
              <div>
                <h4 className="font-label text-xs font-bold uppercase tracking-wider text-black">
                  Augmented Reality Active
                </h4>
                <p className="text-[11px] text-[#888888] font-body mt-0.5">
                  Point your camera to inspect textures, stitching, and proportions in high fidelity.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main product display section */}
      <section className="flex flex-col lg:flex-row lg:min-h-[700px] border-b border-[#E5E5E5]">
        {/* LEFT: images */}
        <div className="w-full lg:w-1/2 p-4 sm:p-6 md:p-8 flex flex-col gap-3 sm:gap-4 lg:border-r border-[#E5E5E5] bg-white">
          {/* Main Display Image (Slider) */}
          <div className="aspect-square bg-white border border-[#E5E5E5] w-full relative group overflow-hidden">
            {/* Slider Track */}
            <div 
              className="absolute inset-0 flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${activeImageIdx * 100}%)` }}
            >
              {images.map((img, idx) => (
                <div key={idx} className="relative w-full h-full shrink-0 flex items-center justify-center">
                  <Image
                    src={img}
                    alt={`${product.name} - Image ${idx + 1}`}
                    fill
                    priority={idx === 0}
                    className="object-contain p-4 sm:p-8 md:p-12 transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              ))}
            </div>
            {/* View in 3D Action */}
            <button
              onClick={() => setIs3DOpen(true)}
              className="absolute bottom-3 right-3 sm:bottom-6 sm:right-6 bg-[#c8ff00] text-[#0A0A0A] hover:bg-black hover:text-white px-3 sm:px-4 py-2 text-[9px] sm:text-[10px] font-label font-bold uppercase tracking-widest transition-all duration-300 flex items-center gap-1.5 shadow-[0_4px_12px_rgba(0,0,0,0.08)] z-10"
            >
              <span className="material-symbols-outlined text-[14px]">view_in_ar</span>
              VIEW IN 3D
            </button>

            {/* Slider Arrows */}
            {images.length > 1 && (
              <>
                <button
                  onClick={() => setActiveImageIdx((prev) => (prev === 0 ? images.length - 1 : prev - 1))}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 bg-white/90 text-black hover:bg-black hover:text-[#c8ff00] flex items-center justify-center transition-all duration-300 shadow-[0_4px_12px_rgba(0,0,0,0.1)] opacity-0 group-hover:opacity-100 z-10 rounded-none border border-[#E5E5E5]"
                >
                  <span className="material-symbols-outlined text-[24px]">chevron_left</span>
                </button>
                <button
                  onClick={() => setActiveImageIdx((prev) => (prev === images.length - 1 ? 0 : prev + 1))}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 bg-white/90 text-black hover:bg-black hover:text-[#c8ff00] flex items-center justify-center transition-all duration-300 shadow-[0_4px_12px_rgba(0,0,0,0.1)] opacity-0 group-hover:opacity-100 z-10 rounded-none border border-[#E5E5E5]"
                >
                  <span className="material-symbols-outlined text-[24px]">chevron_right</span>
                </button>
                
                {/* Image Counter Indicator */}
                <div className="absolute top-4 left-4 bg-black text-white text-[9px] font-label font-bold uppercase tracking-widest px-3 py-1.5 z-10">
                  {activeImageIdx + 1} / {images.length}
                </div>
              </>
            )}
          </div>

          {/* Thumbnails row (Scrollable via Arrows) */}
          {images.length > 1 && (
            <div className="relative group/thumbs h-20 sm:h-24">
              {/* Left Arrow */}
              <button
                onClick={() => scrollThumbnails("left")}
                className="absolute left-0 top-1/2 -translate-y-1/2 w-6 h-full bg-white/80 hover:bg-white text-black flex items-center justify-center z-10 opacity-0 group-hover/thumbs:opacity-100 transition-opacity border-r border-[#E5E5E5]"
              >
                <span className="material-symbols-outlined text-[20px]">chevron_left</span>
              </button>

              <div 
                ref={thumbnailsRef}
                className="flex gap-2 sm:gap-4 h-full overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
              >
                {images.map((img, idx) => {
                  const isActive = idx === activeImageIdx;

                  return (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIdx(idx)}
                      className={`shrink-0 w-20 sm:w-24 h-full bg-white border p-1 transition-all relative overflow-hidden flex items-center justify-center snap-start ${
                        isActive ? "border-black border-2" : "border-[#E5E5E5] opacity-60 hover:opacity-100 hover:border-gray-400"
                      }`}
                    >
                      <Image
                        src={img}
                        alt=""
                        fill
                        className="object-contain p-1"
                      />
                    </button>
                  );
                })}
              </div>

              {/* Right Arrow */}
              <button
                onClick={() => scrollThumbnails("right")}
                className="absolute right-0 top-1/2 -translate-y-1/2 w-6 h-full bg-white/80 hover:bg-white text-black flex items-center justify-center z-10 opacity-0 group-hover/thumbs:opacity-100 transition-opacity border-l border-[#E5E5E5]"
              >
                <span className="material-symbols-outlined text-[20px]">chevron_right</span>
              </button>
            </div>
          )}
        </div>

        {/* RIGHT: meta information and selectors */}
        <div className="w-full lg:w-1/2 p-5 sm:p-6 md:p-12 lg:p-16 flex flex-col justify-center bg-white">
          {/* Status Badges */}
          <div className="flex flex-wrap gap-2 mb-6">
            <span className="bg-black text-white text-[9px] font-label font-bold uppercase tracking-widest px-3 py-1.5">
              BRAND: {product.brand.name.toUpperCase()}
            </span>
            <span className="bg-[#c8ff00] text-[#0A0A0A] text-[9px] font-label font-bold uppercase tracking-widest px-3 py-1.5">
              IN STOCK
            </span>
          </div>

          {/* Title */}
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-normal leading-[0.95] text-black mb-6">
            {product.name}
          </h1>

          {/* Short Copy */}
          <p className="text-[13px] text-[#555555] font-body leading-relaxed mb-6 max-w-xl">
            The {product.name} brings back the iconic shape and craftsmanship that started it all, featuring premium materials, sleek lines, and unparalleled details built to elevate your street style collection.
          </p>

          {/* Price Container */}
          {product.basePrice && (
            <div className="flex items-baseline gap-4 mb-8">
              <span className="text-3xl md:text-4xl font-display font-black text-black">
                ${currentPrice.toFixed(2)}
              </span>
              <span className="text-[#888888] font-mono text-sm line-through">
                ${originalPrice.toFixed(2)}
              </span>
            </div>
          )}

          {/* Size Grid Container */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-3">
              <span className="font-label text-[10px] uppercase tracking-[0.2em] font-extrabold text-black">
                SELECT SIZE (US)
              </span>
              <button
                type="button"
                onClick={() => alert("Size Guide: Standard Nike/Adidas sizing applies. Choose your regular sneaker size.")}
                className="font-label text-[10px] uppercase tracking-[0.2em] text-[#888888] hover:text-black transition-colors underline font-bold"
              >
                SIZE GUIDE
              </button>
            </div>

            {/* Custom grids representing standard sizes */}
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
              {product.variants.map(v => {
                const isSelected = selectedVariant?.id === v.id;
                const soldOut = v.stock <= 0;
                const usSize = euToUs(v.sizeEu);

                return (
                  <button
                    key={v.id}
                    type="button"
                    disabled={soldOut}
                    onClick={() => {
                      setSelectedVariant(v);
                      // Auto-reset quantity constraints if stock is lower
                      if (quantity > v.stock) {
                        setQuantity(v.stock);
                      }
                    }}
                    className={`h-12 text-xs font-mono font-bold transition-all duration-300 rounded-none flex items-center justify-center ${
                      soldOut
                        ? "border border-[#E5E5E5] text-[#CCCCCC] line-through cursor-not-allowed"
                        : isSelected
                        ? "border-2 border-black bg-white text-black"
                        : "border border-[#E5E5E5] bg-white text-black hover:border-black"
                    }`}
                  >
                    {usSize}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity Selector & Add to Cart */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-4">
            {/* Quantity */}
            <div className="flex w-full sm:w-auto border border-[#E5E5E5] h-14 bg-white items-center shrink-0">
              <button
                type="button"
                disabled={quantity <= 1}
                onClick={() => setQuantity(prev => prev - 1)}
                className="w-12 h-full hover:bg-gray-50 flex items-center justify-center font-bold text-sm text-black disabled:opacity-20 transition-colors"
              >
                -
              </button>
              <span className="flex-1 sm:w-10 text-center font-mono text-xs font-bold text-black">
                {quantity}
              </span>
              <button
                type="button"
                disabled={selectedVariant ? quantity >= selectedVariant.stock : true}
                onClick={() => setQuantity(prev => prev + 1)}
                className="w-12 h-full hover:bg-gray-50 flex items-center justify-center font-bold text-sm text-black disabled:opacity-20 transition-colors"
              >
                +
              </button>
            </div>

            {/* Action Button */}
            <button
              onClick={handleAddToCart}
              disabled={isAdding || !selectedVariant || selectedVariant.stock === 0}
              className="flex-1 h-14 bg-black text-white hover:bg-[#222222] font-label uppercase tracking-widest text-[11px] font-bold transition-colors duration-300 rounded-none disabled:opacity-50"
            >
              {isAdding ? "ADDING..." : "ADD TO CART"}
            </button>
          </div>

          {/* WhatsApp Action Button */}
          <a
            href={whatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full h-14 border border-[#E5E5E5] hover:border-black text-black bg-white font-label uppercase tracking-widest text-[11px] font-bold transition-colors duration-300 rounded-none flex items-center justify-center gap-2 mb-8"
          >
            {/* SVG WhatsApp icon */}
            <svg
              className="w-5 h-5 text-[#25D366]"
              viewBox="0 0 24 24"
              fill="currentColor"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.888-.788-1.487-1.761-1.66-2.06-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
            </svg>
            INQUIRE ON WHATSAPP
          </a>

          {/* Trust Badges */}
          <div className="grid grid-cols-1 min-[420px]:grid-cols-3 gap-3 min-[420px]:gap-2 pt-6 border-t border-[#E5E5E5] mb-8 text-center">
            <div className="flex flex-col items-center justify-start">
              <span className="material-symbols-outlined text-[20px] text-black mb-1">
                verified
              </span>
              <span className="font-label text-[8px] tracking-[0.1em] font-extrabold uppercase text-black leading-tight">
                100% Authentic<br />Guaranteed
              </span>
            </div>
            <div className="flex flex-col items-center justify-start">
              <span className="material-symbols-outlined text-[20px] text-black mb-1">
                local_shipping
              </span>
              <span className="font-label text-[8px] tracking-[0.1em] font-extrabold uppercase text-black leading-tight">
                Worldwide<br />Shipping
              </span>
            </div>
            <div className="flex flex-col items-center justify-start">
              <span className="material-symbols-outlined text-[20px] text-black mb-1">
                assignment_return
              </span>
              <span className="font-label text-[8px] tracking-[0.1em] font-extrabold uppercase text-black leading-tight">
                Easy<br />Returns
              </span>
            </div>
          </div>

          {/* Accordion List */}
          <div className="border-t border-[#E5E5E5] divide-y divide-[#E5E5E5]">
            {/* Product Details */}
            <div className="py-4">
              <button
                onClick={() => toggleTab("details")}
                className="w-full flex items-center justify-between text-left font-label text-[10px] tracking-[0.2em] font-extrabold text-black uppercase"
              >
                <span>PRODUCT DETAILS</span>
                <span className={`material-symbols-outlined text-[16px] transition-transform duration-300 ${
                  activeTab === "details" ? "rotate-180" : ""
                }`}>
                  keyboard_arrow_down
                </span>
              </button>
              <div className={`overflow-hidden transition-all duration-300 ${
                activeTab === "details" ? "max-h-96 mt-4" : "max-h-0"
              }`}>
                <div className="font-body text-xs leading-relaxed text-[#555555] space-y-3 whitespace-pre-line">
                  {product.description}
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#F5F5F5] font-mono text-[10px] uppercase">
                    <div>
                      <span className="text-[#888888] block">Brand:</span>
                      <span className="font-bold text-black">{product.brand.name}</span>
                    </div>
                    <div>
                      <span className="text-[#888888] block">Model:</span>
                      <span className="font-bold text-black">{product.name}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Shipping & Returns */}
            <div className="py-4">
              <button
                onClick={() => toggleTab("shipping")}
                className="w-full flex items-center justify-between text-left font-label text-[10px] tracking-[0.2em] font-extrabold text-black uppercase"
              >
                <span>SHIPPING & RETURNS</span>
                <span className={`material-symbols-outlined text-[16px] transition-transform duration-300 ${
                  activeTab === "shipping" ? "rotate-180" : ""
                }`}>
                  keyboard_arrow_down
                </span>
              </button>
              <div className={`overflow-hidden transition-all duration-300 ${
                activeTab === "shipping" ? "max-h-96 mt-4" : "max-h-0"
              }`}>
                <div className="font-body text-xs leading-relaxed text-[#555555] space-y-2">
                  <p>
                    <strong>DOMESTIC SHIPPING:</strong> Free express shipping across Amman. Same-day delivery available for orders placed before 3:00 PM.
                  </p>
                  <p>
                    <strong>INTERNATIONAL SHIPPING:</strong> Shipped via DHL Express within 3-5 business days. Taxes and duties calculated at checkout.
                  </p>
                  <p>
                    <strong>RETURNS:</strong> Returns accepted within 7 days of delivery. Sneaker boxes must remain unopened and double-boxed.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products Grid */}
      {related.length > 0 && (
        <section className="p-6 md:p-12 lg:p-16 bg-[#F9F9F9]">
          <h2 className="font-display text-3xl md:text-4xl font-black uppercase tracking-normal text-black mb-10 text-center sm:text-left">
            YOU MIGHT ALSO LIKE
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {related.map(r => {
              const relOriginalPrice = r.basePrice ? Number(r.basePrice) * 1.12 : 0;
              const relPrice = r.basePrice ? Number(r.basePrice) : 0;

              return (
                <Link key={r.slug} href={`/product/${r.slug}`} className="group flex flex-col bg-white border border-[#E5E5E5] hover:shadow-xl transition-all duration-500">
                  {/* Image container */}
                  <div className="aspect-square bg-white border-b border-[#E5E5E5] relative flex items-center justify-center overflow-hidden">
                    <Image
                      src={r.imageUrl}
                      alt={r.name}
                      fill
                      className="object-cover transform group-hover:scale-105 transition-transform duration-500"
                    />
                    {/* Badge */}
                    <span className="absolute top-4 left-4 bg-black text-[#c8ff00] text-[9px] font-label font-bold uppercase tracking-widest px-2.5 py-1">
                      NEW
                    </span>
                  </div>

                  {/* Info */}
                  <div className="p-5 flex flex-col flex-1">
                    <span className="font-label text-[9px] tracking-wider text-[#888888] uppercase block mb-1">
                      {r.brand.name}
                    </span>
                    <h3 className="font-display text-base font-bold uppercase tracking-tight text-black line-clamp-1 group-hover:text-[#c8ff00] transition-colors mb-2">
                      {r.name}
                    </h3>
                    <div className="mt-auto flex items-baseline gap-2">
                      <span className="font-mono text-sm font-bold text-black">
                        ${relPrice.toFixed(2)}
                      </span>
                      {relOriginalPrice > 0 && (
                        <span className="font-mono text-xs text-[#888888] line-through">
                          ${relOriginalPrice.toFixed(2)}
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
