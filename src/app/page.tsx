import Link from "next/link";
import MarketingNavbar from "@/components/MarketingNavbar";
import MarketingFooter from "@/components/MarketingFooter";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background-light dark:bg-background-dark font-display text-black dark:text-white selection:bg-primary selection:text-black overflow-x-hidden">
      <MarketingNavbar />
      
      {/* Main Hero Section */}
      <main className="relative min-h-[calc(100vh-80px)] flex flex-col justify-center px-6 md:px-12 lg:px-20 py-20">
        {/* Floating Abstract Shapes (Background) */}
        <div className="absolute top-20 right-[10%] w-32 h-32 border-4 border-black bg-primary rotate-12 -z-10 hidden lg:block" aria-hidden="true"></div>
        <div className="absolute bottom-40 left-[5%] w-24 h-24 border-4 border-black bg-white rounded-full -z-10 hidden lg:block" aria-hidden="true"></div>
        <div className="absolute top-[40%] right-[5%] -z-10 opacity-20 hidden lg:block">
          <span className="material-symbols-outlined text-[150px] font-black" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
        </div>
        
        <div className="max-w-[1440px] mx-auto w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="flex flex-col gap-8">
              <div className="inline-block bg-black text-white px-4 py-1 self-start font-bold uppercase tracking-[0.2em] text-xs">
                The Global Financial Engine
              </div>
              <h1 className="text-5xl md:text-8xl lg:text-[100px] font-black leading-[0.9] tracking-tighter uppercase italic break-words">
                Vault-X: <br/>
                <span className="text-primary" style={{ WebkitTextStroke: "3px black" }}>Banking</span> <br/>
                For The <br/>
                Bold
              </h1>
              <p className="max-w-md text-xl font-medium leading-relaxed border-l-8 border-black pl-6">
                The borderless financial engine for digital nomads, creators, and rebels. Take control of your global earnings with zero friction.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 mt-4">
                <Link href="/pricing" className="bg-primary border-4 border-black px-10 py-5 text-xl font-black uppercase tracking-wider neo-shadow neo-shadow-hover transition-all text-black inline-block text-center">
                  Get Started
                </Link>
                <Link href="/features" className="bg-white dark:bg-zinc-900 border-4 border-black px-10 py-5 text-xl font-black uppercase tracking-wider neo-shadow neo-shadow-hover transition-all inline-block text-center">
                  View Demo
                </Link>
              </div>
            </div>
            
            {/* Hero Stats Card */}
            <div className="relative">
              <div className="bg-white dark:bg-zinc-900 border-4 border-black p-8 neo-shadow relative z-10">
                <div className="flex justify-between items-start mb-12">
                  <h3 className="text-3xl sm:text-4xl font-black uppercase tracking-tighter">Live Network</h3>
                  <div className="flex gap-2">
                    <span className="w-3 h-3 bg-red-500 border-2 border-black rounded-full"></span>
                    <span className="w-3 h-3 bg-yellow-400 border-2 border-black rounded-full"></span>
                    <span className="w-3 h-3 bg-green-500 border-2 border-black rounded-full"></span>
                  </div>
                </div>
                <div className="space-y-8">
                  <div className="flex flex-col gap-2">
                    <p className="uppercase font-bold text-xs tracking-widest opacity-60">Total Processed</p>
                    <p className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tighter break-all">$200,458,912.00</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="border-2 border-black p-4 bg-primary/10">
                      <p className="uppercase font-bold text-[10px] tracking-widest opacity-60">Active Users</p>
                      <p className="text-2xl font-black italic">50,000+</p>
                    </div>
                    <div className="border-2 border-black p-4 bg-primary/10">
                      <p className="uppercase font-bold text-[10px] tracking-widest opacity-60">Regions</p>
                      <p className="text-2xl font-black italic">140+</p>
                    </div>
                  </div>
                </div>
                <div className="mt-8 pt-8 border-t-2 border-dashed border-black">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 border-2 border-black bg-primary flex items-center justify-center">
                      <span className="material-symbols-outlined font-bold text-black">language</span>
                    </div>
                    <div>
                      <p className="font-black text-sm uppercase">Global Settlement</p>
                      <p className="text-xs font-bold opacity-60">Average time: 0.4s</p>
                    </div>
                  </div>
                </div>
              </div>
              {/* Decorative back elements */}
              <div className="absolute -bottom-6 -right-6 w-full h-full bg-black -z-10"></div>
            </div>
          </div>
        </div>
      </main>

      {/* Ticker Section */}
      <section className="ticker-wrap border-y-4 border-black py-4 mt-auto">
        <div className="ticker">
          {/* First set */}
          <div className="inline-flex gap-12 items-center px-6">
            <span className="text-primary font-black uppercase italic text-2xl tracking-tighter flex items-center gap-2">
              <span className="material-symbols-outlined">trending_up</span> @creative_01 earned $450 via Brand Deal
            </span>
            <span className="text-white font-black uppercase italic text-2xl tracking-tighter">•</span>
            <span className="text-primary font-black uppercase italic text-2xl tracking-tighter flex items-center gap-2">
              <span className="material-symbols-outlined">globe_uk</span> @nomad_rebel earned $1,200 via Subscription
            </span>
            <span className="text-white font-black uppercase italic text-2xl tracking-tighter">•</span>
            <span className="text-primary font-black uppercase italic text-2xl tracking-tighter flex items-center gap-2">
              <span className="material-symbols-outlined">payments</span> @art_vandal earned $890 via NFT Sale
            </span>
            <span className="text-white font-black uppercase italic text-2xl tracking-tighter">•</span>
            <span className="text-primary font-black uppercase italic text-2xl tracking-tighter flex items-center gap-2">
              <span className="material-symbols-outlined">bolt</span> @dev_punk earned $2,400 via Github Sponsor
            </span>
            <span className="text-white font-black uppercase italic text-2xl tracking-tighter">•</span>
          </div>
          {/* Duplicate for seamless loop */}
          <div className="inline-flex gap-12 items-center px-6">
            <span className="text-primary font-black uppercase italic text-2xl tracking-tighter flex items-center gap-2">
              <span className="material-symbols-outlined">trending_up</span> @creative_01 earned $450 via Brand Deal
            </span>
            <span className="text-white font-black uppercase italic text-2xl tracking-tighter">•</span>
            <span className="text-primary font-black uppercase italic text-2xl tracking-tighter flex items-center gap-2">
              <span className="material-symbols-outlined">globe_uk</span> @nomad_rebel earned $1,200 via Subscription
            </span>
            <span className="text-white font-black uppercase italic text-2xl tracking-tighter">•</span>
            <span className="text-primary font-black uppercase italic text-2xl tracking-tighter flex items-center gap-2">
              <span className="material-symbols-outlined">payments</span> @art_vandal earned $890 via NFT Sale
            </span>
            <span className="text-white font-black uppercase italic text-2xl tracking-tighter">•</span>
            <span className="text-primary font-black uppercase italic text-2xl tracking-tighter flex items-center gap-2">
              <span className="material-symbols-outlined">bolt</span> @dev_punk earned $2,400 via Github Sponsor
            </span>
            <span className="text-white font-black uppercase italic text-2xl tracking-tighter">•</span>
          </div>
        </div>
      </section>

      {/* Features Quick Grid */}
      <section className="px-6 md:px-12 lg:px-20 py-24 bg-white dark:bg-background-dark">
        <div className="max-w-[1440px] mx-auto">
          <h2 className="text-5xl font-black uppercase tracking-tighter italic mb-16 border-b-8 border-primary inline-block">Engineered for Rebels</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="border-4 border-black p-8 bg-background-light dark:bg-zinc-800 neo-shadow hover:translate-y-[-4px] transition-all group">
              <span className="material-symbols-outlined text-5xl mb-6 block group-hover:scale-110 transition-transform">public</span>
              <h3 className="text-2xl font-black uppercase mb-4">Borderless Flow</h3>
              <p className="font-medium opacity-80">Receive payments in 50+ currencies instantly. No conversion fees, no delays, no nonsense.</p>
            </div>
            {/* Card 2 */}
            <div className="border-4 border-black p-8 bg-primary neo-shadow hover:translate-y-[-4px] transition-all group text-black">
              <span className="material-symbols-outlined text-5xl mb-6 block group-hover:scale-110 transition-transform">encrypted</span>
              <h3 className="text-2xl font-black uppercase mb-4">Steel Security</h3>
              <p className="font-black">Military-grade encryption for your digital wealth. You hold the keys, we provide the vault.</p>
            </div>
            {/* Card 3 */}
            <div className="border-4 border-black p-8 bg-background-light dark:bg-zinc-800 neo-shadow hover:translate-y-[-4px] transition-all group">
              <span className="material-symbols-outlined text-5xl mb-6 block group-hover:scale-110 transition-transform">rocket_launch</span>
              <h3 className="text-2xl font-black uppercase mb-4">Hyper-Growth</h3>
              <p className="font-medium opacity-80">Built-in analytics and invoicing tools designed specifically for the creator economy.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="border-t-4 border-black bg-primary py-24 px-6 text-center overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none" style={{ backgroundImage: "radial-gradient(#000 2px, transparent 2px)", backgroundSize: "30px 30px" }}></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter italic mb-8 text-black">
            Ready to go <br/>borderless?
          </h2>
          <p className="text-xl font-bold uppercase tracking-widest mb-12 text-black/80">
            Join 50,000+ creators who redefined their financial freedom.
          </p>
          <div className="flex justify-center">
            <Link href="/pricing" className="bg-black text-white border-4 border-white px-12 py-6 text-2xl font-black uppercase tracking-widest neo-shadow-hover transition-all inline-block">
              Open Your Vault
            </Link>
          </div>
        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}
