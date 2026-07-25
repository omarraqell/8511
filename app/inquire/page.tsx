import InquiryForm from "./InquiryForm";
import Image from "next/image";

export default function Inquire() {
  return (
    <main className="min-h-screen bg-[#F7F7F4] flex flex-col lg:flex-row overflow-hidden">
      {/* Left Column - Editorial */}
      <div className="w-full lg:w-1/2 bg-[#0A0A0A] text-[#F7F7F4] p-8 sm:p-16 lg:p-24 flex flex-col justify-between relative min-h-[50vh] lg:min-h-screen">
        <div className="absolute inset-0 opacity-30">
          <Image
            src="/images/services/hero.jpg"
            alt="Source a Grail"
            fill
            className="object-cover grayscale mix-blend-overlay"
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/60 to-transparent" />
        </div>

        <div className="relative z-10 mt-8 lg:mt-0">
          <div className="inline-block px-4 py-1.5 border border-[#F7F7F4]/30 rounded-full mb-8">
            <span className="font-label text-xs tracking-[0.2em] uppercase text-[#F7F7F4]/80">Concierge Desk</span>
          </div>
          <h1 className="font-headline text-5xl sm:text-7xl lg:text-8xl leading-[0.8] tracking-tight uppercase mb-8">
            SOURCING <br />
            <span className="text-primary italic">THE ELUSIVE</span>
          </h1>
          <p className="font-body text-base md:text-lg text-[#F7F7F4]/70 max-w-md leading-relaxed font-light">
            Looking for a grail we don&apos;t have in stock? Tell us exactly what you&apos;re after. Our global network will source it.
          </p>
        </div>

        <div className="relative z-10 mt-16 lg:mt-0 font-label text-[10px] tracking-[0.3em] uppercase text-[#F7F7F4]/40">
          Eight Five Eleven // Amman
        </div>
      </div>

      {/* Right Column - Form */}
      <div className="w-full lg:w-1/2 p-8 sm:p-12 lg:p-24 flex items-center justify-center bg-[#F7F7F4]">
        <div className="w-full max-w-xl">
          <h2 className="font-headline text-3xl md:text-4xl uppercase text-[#0A0A0A] mb-3">Request an Item</h2>
          <p className="font-body text-[#0A0A0A]/60 mb-12 text-sm md:text-base leading-relaxed">
            Please provide as much detail as possible to help us track down your specific pair or piece.
          </p>
          <InquiryForm />
        </div>
      </div>
    </main>
  );
}
