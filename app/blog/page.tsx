import Image from "next/image";
import Link from "next/link";

// Mock data for the blog since there's no CMS integrated yet
const FEATURED_POST = {
  id: "featured",
  title: "The Evolution of Authentication",
  excerpt: "How our experts stay ahead of the curve in a market flooded with high-tier replicas. A look inside the 8511 authentication desk and the technology we use.",
  category: "Behind the Scenes",
  date: "Oct 12, 2026",
  image: "/images/services/authentication.jpg", // Reusing available assets
  slug: "#"
};

const POSTS = [
  {
    id: "post-1",
    title: "Restoring the Archives: AJ1 '85",
    excerpt: "A deep dive into our meticulous restoration process for vintage pairs, preserving history while making them wearable again.",
    category: "Restoration",
    date: "Sep 28, 2026",
    image: "/images/services/restoration.jpg",
    slug: "#"
  },
  {
    id: "post-2",
    title: "Sourcing Grails: The Global Network",
    excerpt: "How our concierge desk tracks down the rarest sneakers in the world for our most discerning clients.",
    category: "Concierge",
    date: "Sep 15, 2026",
    image: "/images/services/custom.jpg",
    slug: "#"
  },
  {
    id: "post-3",
    title: "The Art of Consignment",
    excerpt: "Maximize the value of your collection. Our guide to preparing your pairs for the 8511 showroom floor.",
    category: "Guide",
    date: "Aug 30, 2026",
    image: "/images/services/consignment.jpg",
    slug: "#"
  }
];

export default function Blog() {
  return (
    <main className="min-h-screen bg-[#F7F7F4] text-[#0A0A0A] pb-24">
      {/* Header */}
      <section className="pt-32 pb-16 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto border-b border-[#0A0A0A]/10">
        <h1 className="font-headline text-5xl sm:text-7xl lg:text-9xl leading-[0.8] tracking-tight uppercase">
          THE <span className="text-primary italic">JOURNAL</span>
        </h1>
        <p className="mt-8 font-body text-base md:text-lg text-[#0A0A0A]/60 max-w-2xl leading-relaxed">
          Insights, culture, and stories from inside the Eight Five Eleven studio.
        </p>
      </section>

      {/* Featured Post */}
      <section className="px-6 md:px-12 lg:px-24 max-w-7xl mx-auto py-12 md:py-24">
        <Link href={FEATURED_POST.slug} className="group block w-full relative">
          <div className="relative w-full aspect-video md:aspect-[21/9] overflow-hidden bg-[#0A0A0A]">
            <Image
              src={FEATURED_POST.image}
              alt={FEATURED_POST.title}
              fill
              className="object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out grayscale group-hover:grayscale-0 mix-blend-overlay"
              sizes="(max-width: 1024px) 100vw, 80vw"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/40 to-transparent" />
            
            <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full max-w-3xl text-[#F7F7F4]">
              <div className="flex items-center space-x-4 font-label text-[10px] tracking-[0.2em] uppercase text-primary mb-4">
                <span>{FEATURED_POST.category}</span>
                <span className="w-1 h-1 bg-[#F7F7F4]/40 rounded-full" />
                <span className="text-[#F7F7F4]/60">{FEATURED_POST.date}</span>
              </div>
              <h2 className="font-headline text-3xl md:text-5xl uppercase leading-tight mb-4 group-hover:text-primary transition-colors duration-300">
                {FEATURED_POST.title}
              </h2>
              <p className="font-body text-sm md:text-base text-[#F7F7F4]/80 line-clamp-2 md:line-clamp-none max-w-xl">
                {FEATURED_POST.excerpt}
              </p>
            </div>
          </div>
        </Link>
      </section>

      {/* Recent Posts Grid */}
      <section className="px-6 md:px-12 lg:px-24 max-w-7xl mx-auto">
        <div className="flex items-center justify-between border-b border-[#0A0A0A]/10 pb-6 mb-12">
          <h3 className="font-headline text-2xl uppercase">Latest Entries</h3>
          <span className="font-label text-xs tracking-[0.2em] uppercase text-[#0A0A0A]/40">0{POSTS.length} Articles</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 gap-y-16">
          {POSTS.map((post) => (
            <Link key={post.id} href={post.slug} className="group flex flex-col cursor-pointer">
              <div className="relative w-full aspect-[4/5] mb-6 overflow-hidden bg-[#EAEAEA]">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out will-change-transform grayscale group-hover:grayscale-0"
                />
              </div>
              
              <div className="flex-1 flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-label text-[10px] tracking-[0.2em] uppercase text-primary">{post.category}</span>
                  <span className="font-label text-[10px] tracking-[0.2em] uppercase text-[#0A0A0A]/40">{post.date}</span>
                </div>
                
                <h4 className="font-headline text-2xl uppercase text-[#0A0A0A] leading-tight mb-4 group-hover:text-primary transition-colors duration-300">
                  {post.title}
                </h4>
                
                <div className="w-0 h-[1px] bg-primary mb-4 group-hover:w-full transition-all duration-500 ease-out" />
                
                <p className="font-body text-sm text-[#0A0A0A]/70 leading-relaxed line-clamp-3 mb-6">
                  {post.excerpt}
                </p>

                <div className="mt-auto flex items-center text-[#0A0A0A] font-label tracking-[0.2em] text-[10px] uppercase group-hover:text-primary transition-colors duration-300">
                  <span className="mr-3">Read Article</span>
                  <span className="material-symbols-outlined text-sm transform group-hover:translate-x-2 transition-transform duration-300">
                    arrow_forward
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Newsletter / CTA */}
      <section className="px-6 md:px-12 lg:px-24 max-w-7xl mx-auto mt-24">
        <div className="bg-[#0A0A0A] text-[#F7F7F4] p-12 md:p-24 flex flex-col items-center text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
          
          <div className="relative z-10">
            <h3 className="font-headline text-4xl sm:text-5xl uppercase mb-6">Join the Culture</h3>
            <p className="font-body text-[#F7F7F4]/60 text-sm md:text-base max-w-md mx-auto mb-10">
              Subscribe to the 8511 journal for exclusive editorial content, release guides, and behind-the-scenes access.
            </p>
            
            <form className="flex flex-col sm:flex-row w-full max-w-lg mx-auto gap-4 sm:gap-0">
              <input 
                type="email" 
                placeholder="EMAIL ADDRESS" 
                className="flex-1 bg-transparent border border-[#F7F7F4]/20 px-6 py-4 text-sm font-label tracking-widest text-[#F7F7F4] placeholder:text-[#F7F7F4]/40 focus:border-primary focus:outline-none rounded-none"
                required
              />
              <button 
                type="submit"
                className="bg-primary text-[#0A0A0A] font-label tracking-[0.2em] text-xs uppercase px-8 py-4 hover:bg-white transition-colors duration-300"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
