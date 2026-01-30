import Link from "next/link";
import MarketingNavbar from "@/components/MarketingNavbar";
import MarketingFooter from "@/components/MarketingFooter";

export default function Manifesto() {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-brutalist-black dark:text-white transition-colors duration-200 min-h-screen flex flex-col">
      <MarketingNavbar />
      
      <main className="max-w-[1440px] mx-auto px-6 md:px-12 py-12 flex-grow">
        {/* Hero Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-0 border-4 border-brutalist-black">
          <div className="lg:col-span-8 p-8 md:p-16 border-b-4 lg:border-b-0 lg:border-r-4 border-brutalist-black flex flex-col justify-center">
            <h1 className="font-mega text-4xl sm:text-5xl md:text-8xl font-black leading-none uppercase tracking-tighter mb-8">
              Banks are a <span className="bg-primary px-2">legacy bug.</span><br/>
              We are the patch.
            </h1>
            <p className="text-xl md:text-2xl font-medium max-w-2xl leading-relaxed">
              A neo-brutalist financial platform for digital nomads and creators. Radical transparency, borderless by design, and strictly anti-establishment.
            </p>
          </div>
          <div className="lg:col-span-4 bg-primary p-8 flex flex-col items-center justify-center relative overflow-hidden min-h-[400px]">
            {/* Abstract Geometric Shape */}
            <div className="absolute inset-0 opacity-20 flex items-center justify-center">
              <div className="w-64 h-64 border-4 border-brutalist-black rotate-45"></div>
              <div className="w-64 h-64 border-4 border-brutalist-black -rotate-12 absolute"></div>
            </div>
            <div className="z-10 text-center">
              <div className="text-7xl font-mega font-black outline-text mb-4">0.00%</div>
              <p className="font-black uppercase text-xl tracking-widest text-black">Transaction Friction</p>
              <div className="mt-8 border-2 border-brutalist-black bg-white p-4 neo-shadow-sm">
                <span className="font-bold uppercase text-black">System Status: Active</span>
              </div>
            </div>
          </div>
        </section>
        
        {/* Ticker Tape */}
        <div className="overflow-hidden py-4 my-12">
          <div className="kinetic-scroll bg-brutalist-black text-white py-4 transform -rotate-1">
            <div className="flex gap-12 text-3xl font-black uppercase tracking-widest animate-none">
            <span>Decentralized Economy</span>
            <span className="text-primary">★</span>
            <span>No Borders</span>
            <span className="text-primary">★</span>
            <span>Total Privacy</span>
            <span className="text-primary">★</span>
            <span>Creator Equity</span>
            <span className="text-primary">★</span>
            <span>Decentralized Economy</span>
          </div>
        </div>
      </div>
        
        {/* Manifesto Philosophy */}
        <section className="mb-24">
          <div className="flex items-center gap-4 mb-12">
            <div className="h-1 bg-brutalist-black grow"></div>
            <h2 className="font-mega text-3xl font-black uppercase">The Anti-Bank Philosophy</h2>
            <div className="h-1 bg-brutalist-black w-24"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Point 01 */}
            <div className="border-4 border-brutalist-black p-8 bg-white dark:bg-neutral-900 neo-shadow">
              <div className="text-5xl font-mega font-black mb-6 text-neo-cyan">01.</div>
              <h3 className="text-2xl font-black uppercase mb-4">Decentralized by Nature</h3>
              <p className="text-lg leading-relaxed opacity-80">
                Traditional banks hold your money. We provide the infrastructure for you to hold your own. Your assets belong to you, not the system. No central point of failure.
              </p>
              <div className="mt-8 w-12 h-12 border-4 border-brutalist-black flex items-center justify-center bg-primary">
                <span className="material-symbols-outlined font-bold text-black">hub</span>
              </div>
            </div>
            {/* Point 02 */}
            <div className="border-4 border-brutalist-black p-8 bg-white dark:bg-neutral-900 neo-shadow">
              <div className="text-5xl font-mega font-black mb-6 text-neo-cyan">02.</div>
              <h3 className="text-2xl font-black uppercase mb-4">Borderless by Design</h3>
              <p className="text-lg leading-relaxed opacity-80">
                Geography is an outdated concept for the digital nomad. Move capital across continents in seconds, not days. Swift is dead. The future is instantaneous.
              </p>
              <div className="mt-8 w-12 h-12 border-4 border-brutalist-black flex items-center justify-center bg-primary">
                <span className="material-symbols-outlined font-bold text-black">language</span>
              </div>
            </div>
            {/* Point 03 */}
            <div className="border-4 border-brutalist-black p-8 bg-white dark:bg-neutral-900 neo-shadow">
              <div className="text-5xl font-mega font-black mb-6 text-neo-cyan">03.</div>
              <h3 className="text-2xl font-black uppercase mb-4">Creator-First Equity</h3>
              <p className="text-lg leading-relaxed opacity-80">
                The modern economy is built on creators. We offer wealth creation tools specifically designed for those who build, not those who extract.
              </p>
              <div className="mt-8 w-12 h-12 border-4 border-brutalist-black flex items-center justify-center bg-primary">
                <span className="material-symbols-outlined font-bold text-black">token</span>
              </div>
            </div>
          </div>
        </section>
        
        {/* Large Quote Section */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
          <div className="order-2 lg:order-1">
            <div className="relative">
              <div className="absolute -top-10 -left-10 w-32 h-32 bg-neo-cyan -z-10 border-4 border-brutalist-black"></div>
              <div className="border-4 border-brutalist-black bg-white dark:bg-neutral-800 p-8 md:p-12 relative">
                <h4 className="text-4xl md:text-5xl font-mega font-black uppercase leading-tight">
                  &quot;Transparency is not a feature. It is the core protocol.&quot;
                </h4>
                <div className="mt-8 flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-cover bg-center border-4 border-brutalist-black" data-alt="Avatar of Vault-X Founder" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBFq44O2qrarn3tbAnTvVSR8iku0kDjr97IBZsXlxBYG6LPJvRau53Pc8e_SzMKgQhpEhlrVl6aVJ4TXq6vqAGj3dD85EKuU_JfAUJU8X-OyYdfj2ajJeBJOWq5TD76N4dKMqsAcPVtmBHufGvr6nZj7d6_jrUVqlaLYnqeZq7e8FhTROZ38R5a9YX7uYublj_g7l0FiVLWBhTpd5yy4A71kF3Q2flYr0YfDQHb8V-16FpGPdYMLyPR33Tjt6OLlA0Tgi4csYJbs8nV")' }}></div>
                  <div>
                    <p className="font-black uppercase">The Architect</p>
                    <p className="text-sm opacity-60">Lead Protocol Designer</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2 space-y-6">
            <h2 className="text-4xl font-black font-mega uppercase underline decoration-primary decoration-8">Why Vault-X?</h2>
            <p className="text-xl leading-relaxed">
              Financial institutions are built on friction. They profit from delays, hidden fees, and complexity. We stripped away the legacy code to build a financial operating system that moves as fast as you do.
            </p>
            <ul className="space-y-4 font-bold uppercase">
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary font-bold">check_circle</span>
                No monthly maintenance fees
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary font-bold">check_circle</span>
                Real-time auditable reserves
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary font-bold">check_circle</span>
                Open-source core logic
              </li>
            </ul>
          </div>
        </section>
        
        {/* Final CTA Grid */}
        <section className="border-4 border-brutalist-black bg-primary grid grid-cols-1 md:grid-cols-2">
          <div className="p-12 border-b-4 md:border-b-0 md:border-r-4 border-brutalist-black">
            <h3 className="text-4xl font-mega font-black uppercase mb-6 text-black">Ready to exit the legacy system?</h3>
            <p className="text-xl font-bold mb-8 text-black">Join 45,000+ digital nomads who have already swapped their traditional bank accounts for Vault-X.</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-brutalist-black text-white px-8 py-4 font-black uppercase tracking-widest hover:bg-neutral-800 transition-colors">
                Create Account
              </button>
              <button className="bg-white text-brutalist-black border-2 border-brutalist-black px-8 py-4 font-black uppercase tracking-widest neo-shadow-sm hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">
                Read Whitepaper
              </button>
            </div>
          </div>
          <div className="bg-white p-0 relative min-h-[300px] overflow-hidden">
            <div className="absolute inset-0 grid grid-cols-6 grid-rows-6 opacity-10">
              {/* Grid pattern manually to avoid too many divs, or just use CSS grid background */}
              <div className="border border-brutalist-black w-full h-full col-span-6 row-span-6 grid grid-cols-6 grid-rows-6">
                {Array.from({ length: 36 }).map((_, i) => (
                  <div key={i} className="border border-brutalist-black"></div>
                ))}
              </div>
            </div>
            <div className="w-full h-full bg-center bg-no-repeat bg-cover" data-alt="Abstract neo-brutalist architectural pattern with yellow highlights" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDH41XXoVZbgGLNQZ0Rtja9KLHeoSIKUvgflEE2hBbmCPj2gsOyMqV00GeNByCtZFW9zk1mXYqg7VJCTDnw8Z55wKqEimidCqXr8WgbXTe_4QQGohftwBZPvVh9l9jP94jyozQvodM2KXXeLRjE7AkfS3Vky_arMet4SxEVenNzPs1mkUMnPZ3jMERklasexHUVQVKoDBTpxmJtwC_8mjY5DNaHgbPAwyaWQ5odwTuyq5xlwmsQZ8dupl4bxKSDb2IQR1rfCIt0llzb")' }}></div>
          </div>
        </section>
      </main>
      
      <MarketingFooter />
    </div>
  );
}
