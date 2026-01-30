import Link from "next/link";
import MarketingNavbar from "@/components/MarketingNavbar";
import MarketingFooter from "@/components/MarketingFooter";

export default function Pricing() {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-black dark:text-white min-h-screen flex flex-col">
      <MarketingNavbar />
      
      <main className="max-w-[1280px] mx-auto px-6 py-12 md:py-20 flex-grow">
        {/* Page Heading */}
        <div className="flex flex-col items-center text-center mb-16 gap-6">
          <h2 className="font-mega text-3xl md:text-6xl font-black uppercase leading-none tracking-tighter max-w-4xl">
            Power Up Your <span className="bg-primary px-2">Global Wealth</span>
          </h2>
          <p className="text-xl font-medium max-w-2xl text-zinc-600 dark:text-zinc-400">
            Transparent pricing for the next generation of digital creators and nomads. No hidden fees, no bullshit.
          </p>
          {/* Segmented Buttons */}
          <div className="neo-border p-1 bg-white dark:bg-zinc-800 flex flex-col sm:flex-row items-center gap-1 mt-4 shadow-neobrutal w-full sm:w-auto">
            <button className="bg-primary px-8 py-3 font-black uppercase text-sm border-2 border-black text-black w-full sm:w-auto">Monthly</button>
            <button className="px-8 py-3 font-black uppercase text-sm hover:bg-zinc-100 dark:hover:bg-zinc-700 w-full sm:w-auto">Yearly (-20%)</button>
          </div>
        </div>
        
        {/* Pricing Cards Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {/* Tier 1: Free */}
          <div className="bg-white dark:bg-zinc-900 neo-border p-8 flex flex-col gap-8 neo-shadow-lg hover:-translate-y-1 transition-transform">
            <div className="flex flex-col gap-2">
              <h3 className="font-mega text-2xl font-black uppercase tracking-tight">Free</h3>
              <div className="flex items-baseline gap-1">
                <span className="text-5xl font-black">$0</span>
                <span className="text-xl font-bold">/mo</span>
              </div>
              <p className="font-bold text-zinc-500 uppercase text-xs">Essential for starters</p>
            </div>
            <Link href="/dashboard" className="w-full bg-white dark:bg-zinc-800 neo-border py-4 font-black uppercase neo-shadow neo-brutal-button hover:bg-zinc-50 dark:hover:bg-zinc-700 block text-center">
              Select Plan
            </Link>
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 font-bold">
                <span className="material-symbols-outlined text-green-600 font-black">check_circle</span>
                <span>Basic Global Wallet</span>
              </div>
              <div className="flex items-center gap-3 font-bold">
                <span className="material-symbols-outlined text-green-600 font-black">check_circle</span>
                <span>1 Virtual Nomad Card</span>
              </div>
              <div className="flex items-center gap-3 font-bold">
                <span className="material-symbols-outlined text-green-600 font-black">check_circle</span>
                <span>Standard Support</span>
              </div>
              <div className="flex items-center gap-3 font-bold">
                <span className="material-symbols-outlined text-green-600 font-black">check_circle</span>
                <span>Standard FX Fees</span>
              </div>
            </div>
          </div>
          
          {/* Tier 2: Creator (Most Popular) */}
          <div className="bg-primary neo-border p-8 flex flex-col gap-8 neo-shadow-lg relative md:scale-105 z-10 hover:-translate-y-1 transition-transform">
            <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-black text-white px-4 py-1 font-black uppercase text-xs tracking-widest border-2 border-black">
              Most Popular
            </div>
            <div className="flex flex-col gap-2 text-black">
              <h3 className="font-mega text-2xl font-black uppercase tracking-tight">Creator</h3>
              <div className="flex items-baseline gap-1">
                <span className="text-5xl font-black">$19</span>
                <span className="text-xl font-bold">/mo</span>
              </div>
              <p className="font-black opacity-60 uppercase text-xs">For serious freelancers</p>
            </div>
            <Link href="/dashboard" className="w-full bg-black text-white border-2 border-black py-4 font-black uppercase shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] neo-brutal-button block text-center">
              Select Plan
            </Link>
            <div className="flex flex-col gap-4 text-black">
              <div className="flex items-center gap-3 font-black">
                <span className="material-symbols-outlined font-black">check_circle</span>
                <span>Custom Invoices</span>
              </div>
              <div className="flex items-center gap-3 font-black">
                <span className="material-symbols-outlined font-black">check_circle</span>
                <span>5 Virtual Cards</span>
              </div>
              <div className="flex items-center gap-3 font-black">
                <span className="material-symbols-outlined font-black">check_circle</span>
                <span>Multi-currency Accounts</span>
              </div>
              <div className="flex items-center gap-3 font-black">
                <span className="material-symbols-outlined font-black">check_circle</span>
                <span>Priority Support</span>
              </div>
              <div className="flex items-center gap-3 font-black">
                <span className="material-symbols-outlined font-black">check_circle</span>
                <span>Travel Insurance (Basic)</span>
              </div>
            </div>
          </div>
          
          {/* Tier 3: Mogul */}
          <div className="bg-white dark:bg-zinc-900 neo-border p-8 flex flex-col gap-8 neo-shadow-lg hover:-translate-y-1 transition-transform">
            <div className="flex flex-col gap-2">
              <h3 className="font-mega text-2xl font-black uppercase tracking-tight">Mogul</h3>
              <div className="flex items-baseline gap-1">
                <span className="text-5xl font-black">$49</span>
                <span className="text-xl font-bold">/mo</span>
              </div>
              <p className="font-bold text-zinc-500 uppercase text-xs">High stakes global play</p>
            </div>
            <Link href="/dashboard" className="w-full bg-white dark:bg-zinc-800 neo-border py-4 font-black uppercase neo-shadow neo-brutal-button hover:bg-zinc-50 dark:hover:bg-zinc-700 block text-center">
              Select Plan
            </Link>
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 font-bold">
                <span className="material-symbols-outlined text-green-600 font-black">check_circle</span>
                <span>Concierge Service</span>
              </div>
              <div className="flex items-center gap-3 font-bold">
                <span className="material-symbols-outlined text-green-600 font-black">check_circle</span>
                <span>Metal Physical Card</span>
              </div>
              <div className="flex items-center gap-3 font-bold">
                <span className="material-symbols-outlined text-green-600 font-black">check_circle</span>
                <span>Unlimited Sub-accounts</span>
              </div>
              <div className="flex items-center gap-3 font-bold">
                <span className="material-symbols-outlined text-green-600 font-black">check_circle</span>
                <span>Zero FX Fees Globally</span>
              </div>
              <div className="flex items-center gap-3 font-bold">
                <span className="material-symbols-outlined text-green-600 font-black">check_circle</span>
                <span>Airport Lounge Access</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Section Header: Comparison */}
        <div className="flex flex-col items-center mb-10">
          <h2 className="font-mega text-3xl font-black uppercase neo-border bg-white dark:bg-zinc-800 px-8 py-3 neo-shadow">
            Compare Features
          </h2>
        </div>
        
        {/* Comparison Table */}
        <div className="overflow-x-auto max-w-full">
          <table className="w-full neo-border border-collapse text-left bg-white dark:bg-zinc-900 min-w-[600px]">
            <thead>
              <tr className="neo-border bg-zinc-100 dark:bg-zinc-800">
                <th className="p-6 font-mega text-sm uppercase">Feature</th>
                <th className="p-6 font-mega text-sm uppercase text-center">Free</th>
                <th className="p-6 font-mega text-sm uppercase text-center bg-primary/20">Creator</th>
                <th className="p-6 font-mega text-sm uppercase text-center">Mogul</th>
              </tr>
            </thead>
            <tbody className="font-bold divide-y-4 divide-black">
              <tr>
                <td className="p-6 border-r-4 border-black">Global Currencies</td>
                <td className="p-6 border-r-4 border-black text-center">3</td>
                <td className="p-6 border-r-4 border-black text-center bg-primary/10">25+</td>
                <td className="p-6 text-center">Unlimited</td>
              </tr>
              <tr>
                <td className="p-6 border-r-4 border-black">Physical Card</td>
                <td className="p-6 border-r-4 border-black text-center text-zinc-400">$10 Fee</td>
                <td className="p-6 border-r-4 border-black text-center bg-primary/10">Plastic (Free)</td>
                <td className="p-6 text-center">Metal (Free)</td>
              </tr>
              <tr>
                <td className="p-6 border-r-4 border-black">Crypto Exchange</td>
                <td className="p-6 border-r-4 border-black text-center"><span className="material-symbols-outlined text-zinc-300">close</span></td>
                <td className="p-6 border-r-4 border-black text-center bg-primary/10">1.5% Fee</td>
                <td className="p-6 text-center">0.5% Fee</td>
              </tr>
              <tr>
                <td className="p-6 border-r-4 border-black">ATM Withdrawals</td>
                <td className="p-6 border-r-4 border-black text-center">$200/mo</td>
                <td className="p-6 border-r-4 border-black text-center bg-primary/10">$1,000/mo</td>
                <td className="p-6 text-center">$5,000/mo</td>
              </tr>
            </tbody>
          </table>
        </div>
        
        {/* Trust/Regulator Bar */}
        <div className="mt-20 border-t-4 border-black pt-10 flex flex-wrap justify-center gap-12 grayscale opacity-60">
          <div className="flex items-center gap-2 font-mega text-lg font-black italic">
            <span className="material-symbols-outlined">security</span>
            SECURED
          </div>
          <div className="flex items-center gap-2 font-mega text-lg font-black italic">
            <span className="material-symbols-outlined">account_balance</span>
            FCA REGISTERED
          </div>
          <div className="flex items-center gap-2 font-mega text-lg font-black italic">
            <span className="material-symbols-outlined">verified_user</span>
            GDPR COMPLIANT
          </div>
          <div className="flex items-center gap-2 font-mega text-lg font-black italic">
            <span className="material-symbols-outlined">language</span>
            GLOBAL ISO
          </div>
        </div>
      </main>
      
      <MarketingFooter />
    </div>
  );
}
