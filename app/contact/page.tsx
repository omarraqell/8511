import Link from "next/link";
import Image from "next/image";

export default function Contact() {
  return (
    <main className="min-h-screen bg-[#F7F7F4] text-[#0A0A0A] overflow-hidden">
      
      {/* Hero Section */}
      <section className="relative w-full pt-32 pb-16 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto">
        <div className="inline-block px-4 py-1.5 border border-[#0A0A0A]/20 rounded-full mb-8">
          <span className="font-label text-xs tracking-[0.2em] uppercase text-[#0A0A0A]/80">Get In Touch</span>
        </div>
        <h1 className="font-headline text-5xl sm:text-7xl lg:text-9xl leading-[0.8] tracking-tight uppercase">
          COME SAY<br />
          <span className="text-primary italic">HELLO.</span>
        </h1>
      </section>

      {/* Main Grid */}
      <section className="w-full border-y border-[#0A0A0A]/10 bg-[#F7F7F4]">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#0A0A0A]/10">
          
          {/* Visit */}
          <div className="group relative flex flex-col p-8 md:p-12 lg:p-16 hover:bg-[#0A0A0A] transition-colors duration-500 min-h-[320px]">
            <p className="font-label text-[10px] tracking-[0.2em] uppercase text-[#0A0A0A]/40 group-hover:text-[#F7F7F4]/40 transition-colors duration-500 mb-8">Visit Us</p>
            <p className="font-headline text-3xl md:text-4xl uppercase text-[#0A0A0A] group-hover:text-[#F7F7F4] transition-colors duration-500 mt-auto">
              Swefieh Village<br />Amman, Jordan
            </p>
            <a
              href="https://maps.google.com/?cid=15121294295697539889"
              target="_blank"
              rel="noreferrer"
              className="absolute inset-0 z-10"
              aria-label="Open in Google Maps"
            />
            <div className="mt-8 flex items-center font-label tracking-[0.2em] uppercase text-xs text-[#0A0A0A] group-hover:text-primary transition-colors duration-500">
              <span className="mr-3">Get Directions</span>
              <span className="material-symbols-outlined text-sm transform group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform duration-500">
                north_east
              </span>
            </div>
          </div>

          {/* Email */}
          <div className="group relative flex flex-col p-8 md:p-12 lg:p-16 hover:bg-[#0A0A0A] transition-colors duration-500 min-h-[320px]">
            <p className="font-label text-[10px] tracking-[0.2em] uppercase text-[#0A0A0A]/40 group-hover:text-[#F7F7F4]/40 transition-colors duration-500 mb-8">Direct Line</p>
            <p className="font-headline text-2xl md:text-3xl lg:text-4xl uppercase text-[#0A0A0A] group-hover:text-[#F7F7F4] transition-colors duration-500 mt-auto break-words leading-tight">
              EightyFiveEleven<br />.8511@gmail.com
            </p>
            <a
              href="mailto:EightyFiveEleven.8511@gmail.com"
              className="absolute inset-0 z-10"
              aria-label="Send Email"
            />
            <div className="mt-8 flex items-center font-label tracking-[0.2em] uppercase text-xs text-[#0A0A0A] group-hover:text-primary transition-colors duration-500">
              <span className="mr-3">Send Email</span>
              <span className="material-symbols-outlined text-sm transform group-hover:translate-x-2 transition-transform duration-500">
                arrow_forward
              </span>
            </div>
          </div>

          {/* Social */}
          <div className="group relative flex flex-col p-8 md:p-12 lg:p-16 hover:bg-[#0A0A0A] transition-colors duration-500 min-h-[320px]">
            <p className="font-label text-[10px] tracking-[0.2em] uppercase text-[#0A0A0A]/40 group-hover:text-[#F7F7F4]/40 transition-colors duration-500 mb-8">Social</p>
            <p className="font-headline text-3xl md:text-4xl uppercase text-[#0A0A0A] group-hover:text-[#F7F7F4] transition-colors duration-500 mt-auto">
              @eightyfive<br />eleven
            </p>
            <a
              href="https://www.instagram.com/eightyfiveeleven"
              target="_blank"
              rel="noreferrer"
              className="absolute inset-0 z-10"
              aria-label="Instagram Profile"
            />
            <div className="mt-8 flex items-center font-label tracking-[0.2em] uppercase text-xs text-[#0A0A0A] group-hover:text-primary transition-colors duration-500">
              <span className="mr-3">Follow Us</span>
              <span className="material-symbols-outlined text-sm transform group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform duration-500">
                north_east
              </span>
            </div>
          </div>

        </div>
      </section>

      {/* AI Assistant Callout */}
      <section className="relative w-full min-h-[50vh] flex items-center justify-center bg-[#0A0A0A] text-[#F7F7F4] overflow-hidden">
        {/* Abstract typography background */}
        <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none select-none overflow-hidden">
          <span className="font-headline text-[25vw] leading-none whitespace-nowrap">8511 AI</span>
        </div>

        <div className="relative z-10 flex flex-col items-center text-center max-w-3xl mx-auto px-6 py-24">
          <span className="font-label text-primary text-xs tracking-[0.2em] uppercase mb-6">Digital Concierge</span>
          <h2 className="font-headline text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight mb-8">
            INSTANT ANSWERS
          </h2>
          <p className="font-body text-[#F7F7F4]/70 text-base md:text-lg mb-12 font-light leading-relaxed">
            Need immediate help with sizing, stock availability, service details, or sneaker history? Our trained digital assistant knows our entire catalog.
          </p>
          <Link
            href="/chat"
            className="group relative overflow-hidden bg-transparent border border-primary text-primary font-label tracking-[0.2em] uppercase text-xs px-12 py-5 transition-all duration-300"
          >
            <span className="relative z-10 group-hover:text-[#0A0A0A] transition-colors duration-300">Ask the Assistant</span>
            <div className="absolute inset-0 bg-primary transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500 ease-out" />
          </Link>
        </div>
      </section>

    </main>
  );
}
