import Link from "next/link";
import Image from "next/image";
import { loadKB } from "@/lib/catalog";

const SERVICE_IMAGE: Record<string, string> = {
  "svc-auth": "/images/services/authentication.jpg",
  "svc-consign": "/images/services/consignment.jpg",
  "svc-laundry": "/images/services/laundry.jpg",
  "svc-restoration": "/images/services/restoration.jpg",
  "svc-art": "/images/services/art.jpg",
  "svc-custom": "/images/services/custom.jpg",
  "svc-shipping": "/images/services/shipping.jpg",
  "svc-nikeid": "/images/services/nikeid.jpg",
};

export default function Services() {
  const services = loadKB().filter(c => c.type === "service");
  
  return (
    <main className="bg-[#F7F7F4] text-[#0A0A0A] overflow-hidden">
      {/* Hero Section */}
      <section className="relative w-full min-h-[70vh] flex flex-col md:flex-row bg-[#0A0A0A] text-[#F7F7F4]">
        <div className="w-full md:w-1/2 flex flex-col justify-center px-6 sm:px-12 py-20 lg:p-24 z-10">
          <div className="inline-block px-4 py-1.5 border border-[#F7F7F4]/30 rounded-full mb-8 w-max">
            <span className="font-label text-xs tracking-widest uppercase text-[#F7F7F4]/80">Our Expertise</span>
          </div>
          <h1 className="font-headline text-5xl sm:text-7xl lg:text-8xl xl:text-[9rem] leading-[0.8] tracking-tight uppercase mb-8">
            BEYOND<br />
            <span className="text-primary italic">RETAIL</span>
          </h1>
          <p className="font-body text-base md:text-lg text-[#F7F7F4]/70 max-w-lg leading-relaxed font-light">
            We are a premier sneaker boutique, authentication desk, restoration studio, and custom-art atelier. Eight dedicated services, under one roof.
          </p>
        </div>
        
        <div className="absolute inset-0 md:relative md:w-1/2 md:h-auto min-h-[400px] opacity-40 md:opacity-100">
          <Image
            src="/images/services/hero.jpg"
            alt="Craftsman hands working on a sneaker"
            fill
            className="object-cover object-center grayscale hover:grayscale-0 transition-all duration-1000 ease-in-out"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />
          {/* Subtle gradient overlay for better text legibility on mobile */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/80 to-transparent md:hidden" />
        </div>
      </section>

      {/* Services Grid */}
      <section className="w-full max-w-7xl mx-auto px-6 py-24 sm:py-32 bg-[#F7F7F4]">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 md:mb-24">
          <div className="max-w-2xl">
            <h2 className="font-headline text-4xl sm:text-5xl uppercase tracking-tight text-[#0A0A0A] leading-none mb-6">
              Our <br /> Signature Services
            </h2>
          </div>
          <p className="font-body text-[#0A0A0A]/60 max-w-sm mt-6 md:mt-0 text-sm md:text-base leading-relaxed">
            Elevating sneaker culture through meticulous craftsmanship, expert authentication, and personalized experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 gap-y-16">
          {services.map((s, idx) => (
            <div
              key={s.id}
              className="group flex flex-col cursor-pointer"
            >
              <div className="relative w-full aspect-[4/5] mb-8 overflow-hidden bg-[#EAEAEA]">
                <Image
                  src={SERVICE_IMAGE[s.id] ?? "/images/services/authentication.jpg"}
                  alt={`${s.title} visual`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out will-change-transform"
                />
                <div className="absolute inset-0 bg-[#0A0A0A]/0 group-hover:bg-[#0A0A0A]/20 transition-colors duration-500" />
                
                {/* Number indicator */}
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-[#0A0A0A] font-label text-xs tracking-widest px-3 py-1 rounded-full opacity-0 group-hover:opacity-100 transform -translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                  0{idx + 1}
                </div>
              </div>
              
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-headline text-2xl md:text-3xl uppercase text-[#0A0A0A] leading-none mb-4 group-hover:text-primary transition-colors duration-300">
                    {s.title}
                  </h3>
                  <div className="w-0 h-[1px] bg-primary mb-5 group-hover:w-full transition-all duration-500 ease-out" />
                  <p className="font-body text-[14px] text-[#0A0A0A]/70 leading-relaxed line-clamp-3">
                    {s.text}
                  </p>
                </div>
                
                <div className="mt-8 flex items-center text-[#0A0A0A] font-label tracking-widest text-xs uppercase group-hover:text-primary transition-colors duration-300">
                  <span className="mr-3">Discover</span>
                  <span className="material-symbols-outlined text-sm transform group-hover:translate-x-2 transition-transform duration-300">
                    arrow_forward
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Elevated CTA Strip */}
      <section className="relative w-full min-h-[60vh] flex items-center justify-center overflow-hidden bg-[#0A0A0A]">
        {/* Background Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        
        <div className="relative z-10 flex flex-col items-center justify-center py-24 px-6 text-center max-w-4xl mx-auto">
          <span className="font-label text-primary text-sm tracking-widest uppercase mb-6">Let's Connect</span>
          <h2 className="font-headline text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-[#F7F7F4] uppercase tracking-tight leading-[0.9] mb-8">
            READY TO ELEVATE <br />
            <span className="text-primary italic">YOUR PAIR?</span>
          </h2>
          <p className="font-body text-[#F7F7F4]/60 text-base md:text-lg mb-12 max-w-xl font-light">
            Whether you need expert authentication or a full custom restoration, our specialists are ready to assist you in store or online.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto">
            <Link
              href="/chat"
              className="group relative overflow-hidden border border-[#F7F7F4]/20 text-[#F7F7F4] bg-transparent font-label tracking-[0.2em] uppercase text-xs px-10 py-5 w-full sm:w-auto text-center transition-all duration-300 hover:border-primary"
            >
              <span className="relative z-10 group-hover:text-[#0A0A0A] transition-colors duration-300">Ask the Assistant</span>
              <div className="absolute inset-0 bg-primary transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500 ease-out" />
            </Link>
            <a
              href="https://maps.google.com/?cid=15121294295697539889"
              target="_blank"
              rel="noreferrer"
              className="group relative overflow-hidden bg-primary text-[#0A0A0A] border border-primary font-label tracking-[0.2em] uppercase text-xs px-10 py-5 w-full sm:w-auto text-center"
            >
              <span className="relative z-10">Visit Store</span>
              <div className="absolute inset-0 bg-white transform scale-x-0 origin-right group-hover:scale-x-100 transition-transform duration-500 ease-out" />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
