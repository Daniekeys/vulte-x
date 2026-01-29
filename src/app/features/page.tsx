import Link from "next/link";
import MarketingNavbar from "@/components/MarketingNavbar";
import MarketingFooter from "@/components/MarketingFooter";

export default function Features() {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-[#1d1a0c] dark:text-white antialiased min-h-screen flex flex-col">
      <MarketingNavbar />
      
      <main className="max-w-[1200px] mx-auto px-6 py-12 flex-grow">
        {/* Hero Section */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
          <div className="max-w-2xl">
            <h2 className="text-6xl md:text-8xl font-black leading-none uppercase tracking-tighter mb-6">
              Banking Without <span className="bg-neo-cyan px-2 border-2 border-black shadow-[4px_4px_0px_0px_#000]">Borders</span>
            </h2>
            <p className="text-xl font-bold text-black/70 dark:text-white/70 max-w-lg">
              A neo-brutalist financial platform built for the digital nomad generation. Organize, save, and spend with zero friction.
            </p>
          </div>
          <div className="flex flex-col gap-4 w-full md:w-auto">
            <button className="neo-brutal-button bg-white dark:bg-zinc-800 px-8 py-4 font-black uppercase text-lg w-full">
              View Demo
            </button>
            <Link href="/pricing" className="neo-brutal-button bg-primary px-8 py-4 font-black uppercase text-lg w-full text-black text-center">
              Open Account
            </Link>
          </div>
        </div>
        
        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Feature: Sub-accounts (Large Card) */}
          <div className="md:col-span-8 neo-brutal-card bg-white dark:bg-zinc-900 p-8 flex flex-col justify-between overflow-hidden relative">
            <div className="z-10">
              <span className="bg-black text-white px-3 py-1 text-xs font-black uppercase mb-6 inline-block">Popular</span>
              <h3 className="text-4xl font-black uppercase mb-4">Sub-accounts: Organize your hustle</h3>
              <p className="text-lg font-bold text-black/60 dark:text-white/60 max-w-md">Partition your funds for rent, travel, or equipment effortlessly. No more mental math.</p>
            </div>
            <div className="mt-12 flex gap-4 overflow-x-auto pb-4">
              <div className="min-w-[200px] neo-brutal-card bg-neo-cyan p-4">
                <p className="font-black uppercase text-xs mb-2">Travel Fund</p>
                <p className="text-2xl font-black">$4,200.00</p>
              </div>
              <div className="min-w-[200px] neo-brutal-card bg-primary p-4">
                <p className="font-black uppercase text-xs mb-2">Rent &amp; Utils</p>
                <p className="text-2xl font-black">$1,850.00</p>
              </div>
              <div className="min-w-[200px] neo-brutal-card bg-white p-4">
                <p className="font-black uppercase text-xs mb-2">New Camera</p>
                <p className="text-2xl font-black">$900.00</p>
              </div>
            </div>
            <div className="absolute -right-8 -top-8 opacity-10">
              <span className="material-symbols-outlined !text-[200px]">account_balance_wallet</span>
            </div>
          </div>
          
          {/* Feature: Instant Tax */}
          <div className="md:col-span-4 neo-brutal-card bg-primary p-8 flex flex-col items-center text-center justify-center">
            <div className="bg-white border-4 border-black p-6 rounded-full mb-6 shadow-[4px_4px_0px_0px_#000]">
              <span className="material-symbols-outlined text-black">percent</span>
            </div>
            <h3 className="text-2xl font-black uppercase mb-2">Instant Tax Withholding</h3>
            <p className="font-bold text-black/80">Automatically set aside percentages so you never fear the taxman again.</p>
            <div className="mt-8 w-full bg-white border-4 border-black h-4 relative">
              <div className="absolute top-0 left-0 bg-black h-full w-1/3"></div>
            </div>
            <div className="flex justify-between w-full mt-2 font-black text-xs uppercase">
              <span>0%</span>
              <span>Set to 30%</span>
              <span>100%</span>
            </div>
          </div>
          
          {/* Feature: Global Spend Cards */}
          <div className="md:col-span-4 neo-brutal-card bg-neo-cyan p-8">
            <h3 className="text-2xl font-black uppercase mb-4">Global Spend Cards</h3>
            <p className="font-bold text-black/80 mb-8">Spend anywhere, literally, with high-contrast physical and virtual cards.</p>
            <div className="neo-brutal-card bg-black p-6 aspect-[1.58/1] flex flex-col justify-between text-white rotate-3 hover:rotate-0 transition-transform cursor-pointer">
              <div className="flex justify-between items-start">
                <span className="material-symbols-outlined">contactless</span>
                <span className="font-black italic text-xl uppercase">Vault-X</span>
              </div>
              <div>
                <p className="font-mono text-lg tracking-widest">**** **** **** 8821</p>
                <div className="flex justify-between items-end mt-4">
                  <p className="font-black uppercase text-[10px]">Digital Nomad</p>
                  <div className="flex -space-x-2">
                    <div className="size-6 rounded-full bg-primary border-2 border-black"></div>
                    <div className="size-6 rounded-full bg-neo-cyan border-2 border-black"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Feature: Multi-Currency */}
          <div className="md:col-span-8 neo-brutal-card bg-white dark:bg-zinc-900 p-8 flex flex-col md:flex-row gap-8 items-center">
            <div className="flex-1">
              <h3 className="text-4xl font-black uppercase mb-4">40+ Currencies</h3>
              <p className="text-lg font-bold text-black/60 dark:text-white/60">Hold, exchange, and receive payments in 40+ currencies with real market rates and zero markup.</p>
              <div className="grid grid-cols-4 gap-4 mt-8">
                <div className="neo-brutal-button bg-zinc-100 dark:bg-zinc-800 p-3 text-center font-black">USD</div>
                <div className="neo-brutal-button bg-zinc-100 dark:bg-zinc-800 p-3 text-center font-black">EUR</div>
                <div className="neo-brutal-button bg-zinc-100 dark:bg-zinc-800 p-3 text-center font-black">GBP</div>
                <div className="neo-brutal-button bg-zinc-100 dark:bg-zinc-800 p-3 text-center font-black">JPY</div>
              </div>
            </div>
            <div className="flex-1 w-full h-48 bg-center bg-no-repeat bg-cover neo-brutal-card" data-alt="Abstract world map in neo-brutalist style" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCmJP4MrZEsigdlexua86uAQYKVGMFu4a5KGu7bpi64rGwnax7fItyyphQ4UOyVqM10KFv-DJhW4bx351OCkpZnSHPIfQuxatwsKYjYSPoDDL1zxKTn4Hjp4zu-gtXw4NhgT2TsyzXLSXdIDkcUfUovTfsSfVpKd6--_tT88iRcqnJBzKO9d7q0m9FiQfmQ4W3qqYzE43pNQGNme8Y4ntDRr5Y53U-tqJVJWnmA4kavoLkAfkzD68r9kYgyiVjXU2AAfHf5lNCP7Fbjuqx")' }}>
            </div>
          </div>
        </div>
        
        {/* Section Header */}
        <div className="mt-24 mb-12 flex flex-col items-center text-center">
          <h2 className="text-5xl font-black uppercase tracking-tighter mb-4">The Vault-X Advantage</h2>
          <div className="w-24 h-4 bg-primary border-4 border-black"></div>
        </div>
        
        {/* Text Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="neo-brutal-card bg-white dark:bg-zinc-900 p-6">
            <span className="material-symbols-outlined mb-4">payments</span>
            <h4 className="text-xl font-black uppercase mb-2">No Hidden Fees</h4>
            <p className="font-bold text-black/60 dark:text-white/60">What you see is what you get. We hate surprises too.</p>
          </div>
          <div className="neo-brutal-card bg-white dark:bg-zinc-900 p-6">
            <span className="material-symbols-outlined mb-4">notifications_active</span>
            <h4 className="text-xl font-black uppercase mb-2">Real-time Alerts</h4>
            <p className="font-bold text-black/60 dark:text-white/60">Push notifications for every cent. Stay in control.</p>
          </div>
          <div className="neo-brutal-card bg-white dark:bg-zinc-900 p-6">
            <span className="material-symbols-outlined mb-4">currency_bitcoin</span>
            <h4 className="text-xl font-black uppercase mb-2">Crypto Ready</h4>
            <p className="font-bold text-black/60 dark:text-white/60">Bridge the gap between fiat and digital assets instantly.</p>
          </div>
          <div className="neo-brutal-card bg-white dark:bg-zinc-900 p-6">
            <span className="material-symbols-outlined mb-4">security</span>
            <h4 className="text-xl font-black uppercase mb-2">Military Grade</h4>
            <p className="font-bold text-black/60 dark:text-white/60">Your assets are protected by top-tier encryption tech.</p>
          </div>
        </div>
        
        {/* Final CTA Section */}
        <section className="mt-24 neo-brutal-card bg-black p-12 text-center">
          <h2 className="text-5xl md:text-7xl font-black uppercase text-white mb-8 italic tracking-tighter">Ready to Upgrade?</h2>
          <div className="flex flex-col md:flex-row gap-6 justify-center">
            <Link href="/pricing" className="neo-brutal-button bg-primary px-12 py-6 text-2xl font-black uppercase text-black inline-block">
              Get Started Now
            </Link>
            <button className="neo-brutal-button bg-white px-12 py-6 text-2xl font-black uppercase text-black">
              Contact Sales
            </button>
          </div>
          <p className="text-white/50 mt-10 font-bold uppercase tracking-widest text-sm">No credit card required to start.</p>
        </section>
      </main>
      
      <MarketingFooter />
    </div>
  );
}
