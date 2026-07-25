import { loadKB } from "@/lib/catalog";
import Image from "next/image";

export default function About() {
  const about = loadKB().find(c => c.id === "about")!;
  
  return (
    <main className="min-h-screen bg-[#F7F7F4] overflow-hidden text-[#0A0A0A]">
      {/* Hero Section */}
      <section className="relative w-full h-[70vh] md:h-[85vh] flex items-end pb-16 md:pb-24 px-6 md:px-12 lg:px-24 bg-[#0A0A0A] text-[#F7F7F4]">
        <div className="absolute inset-0 opacity-40">
          {/* Using the hero image as a placeholder for the store */}
          <Image
            src="/images/services/hero.jpg" 
            alt="8511 Storefront"
            fill
            className="object-cover grayscale mix-blend-overlay"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/50 to-transparent" />
        </div>
        
        <div className="relative z-10 w-full max-w-5xl">
          <div className="inline-block px-4 py-1.5 border border-[#F7F7F4]/30 rounded-full mb-8">
            <span className="font-label text-xs tracking-[0.2em] uppercase text-[#F7F7F4]/80">Our Story</span>
          </div>
          <h1 className="font-headline text-5xl sm:text-7xl lg:text-[10rem] leading-[0.8] tracking-tight uppercase">
            ADVOCATES OF<br />
            <span className="text-primary italic">THE CULTURE</span>
          </h1>
        </div>
      </section>

      {/* Manifesto Section */}
      <section className="py-24 md:py-32 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
          <div className="lg:col-span-4 font-label text-[10px] tracking-[0.2em] uppercase text-[#0A0A0A]/40 leading-relaxed flex flex-col space-y-2">
            <p>EST. 2021</p>
            <p>SWEFIEH VILLAGE, AMMAN</p>
            <p className="mt-8 text-[#0A0A0A]/20">///</p>
          </div>
          
          <div className="lg:col-span-8">
            <h2 className="font-headline text-3xl md:text-5xl lg:text-6xl leading-[1.1] uppercase mb-12">
              More than a shop. <br />
              We are a sneaker boutique, an authentication desk, a restoration studio, and a custom-art atelier.
            </h2>
            <div className="w-16 h-[2px] bg-primary mb-12" />
            <p className="font-body text-base md:text-xl text-[#0A0A0A]/70 leading-relaxed font-light whitespace-pre-line">
              {about.text}
            </p>
          </div>
        </div>
      </section>

      {/* Details Grid */}
      <section className="bg-[#0A0A0A] text-[#F7F7F4] py-24 px-6 md:px-12 lg:px-24 relative overflow-hidden">
        {/* Subtle grid pattern background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 divide-y md:divide-y-0 md:divide-x divide-[#F7F7F4]/10">
          
          <div className="flex flex-col md:px-10 first:pl-0">
            <span className="font-label text-[10px] tracking-[0.2em] uppercase text-primary mb-6">Founded</span>
            <span className="font-headline text-5xl uppercase">2021</span>
            <p className="font-body text-sm text-[#F7F7F4]/60 mt-6 leading-relaxed">
              Born from a passion for authentic sneaker culture, streetwear fashion, and meticulous craftsmanship.
            </p>
          </div>

          <div className="flex flex-col md:px-10 pt-12 md:pt-0">
            <span className="font-label text-[10px] tracking-[0.2em] uppercase text-primary mb-6">Location</span>
            <span className="font-headline text-3xl uppercase">Swefieh Village</span>
            <span className="font-headline text-3xl uppercase text-[#F7F7F4]/60 mt-2 italic">Amman, Jordan</span>
            <p className="font-body text-sm text-[#F7F7F4]/60 mt-6 leading-relaxed">
              Our flagship destination blending retail with premium services under one roof.
            </p>
          </div>

          <div className="flex flex-col md:px-10 pt-12 md:pt-0">
            <span className="font-label text-[10px] tracking-[0.2em] uppercase text-primary mb-6">Our Focus</span>
            <ul className="font-headline text-xl uppercase space-y-4">
              <li className="flex items-center group cursor-default">
                <span className="w-1.5 h-1.5 bg-[#F7F7F4]/20 group-hover:bg-primary transition-colors duration-300 rounded-full mr-4" /> 
                <span className="group-hover:text-primary transition-colors duration-300">Sneakers</span>
              </li>
              <li className="flex items-center group cursor-default">
                <span className="w-1.5 h-1.5 bg-[#F7F7F4]/20 group-hover:bg-primary transition-colors duration-300 rounded-full mr-4" /> 
                <span className="group-hover:text-primary transition-colors duration-300">Streetwear</span>
              </li>
              <li className="flex items-center group cursor-default">
                <span className="w-1.5 h-1.5 bg-[#F7F7F4]/20 group-hover:bg-primary transition-colors duration-300 rounded-full mr-4" /> 
                <span className="group-hover:text-primary transition-colors duration-300">Authentication</span>
              </li>
              <li className="flex items-center group cursor-default">
                <span className="w-1.5 h-1.5 bg-[#F7F7F4]/20 group-hover:bg-primary transition-colors duration-300 rounded-full mr-4" /> 
                <span className="group-hover:text-primary transition-colors duration-300">Restoration & Art</span>
              </li>
            </ul>
          </div>
          
        </div>
      </section>
    </main>
  );
}
