import Link from "next/link";

export default function Dashboard() {
  return (
    <div className="bg-background-light dark:bg-background-dark text-black dark:text-white font-display min-h-screen flex overflow-x-hidden">
      {/* Sidebar */}
      <aside className="w-72 bg-background-light dark:bg-background-dark border-r-4 border-black p-6 flex flex-col justify-between fixed h-full overflow-y-auto">
        <div className="flex flex-col gap-8">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-3">
              <div className="neo-border bg-primary p-1 neo-shadow">
                <span className="material-symbols-outlined text-black !text-3xl">bolt</span>
              </div>
              <h1 className="text-2xl font-bold tracking-tighter uppercase italic">Vault-X</h1>
            </Link>
          </div>
          {/* Profile Info */}
          <div className="neo-border bg-white dark:bg-zinc-800 p-4 neo-shadow">
            <div className="flex items-center gap-3">
              <div 
                className="size-10 neo-border bg-cover bg-center" 
                data-alt="Cyberpunk style digital nomad avatar profile" 
                style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuANUOQ-sSeOkPh68uyZTuoV7GY3YvmWymmG8g7vHVr4LqTpjInv3dV2w9fcVxJDaaB-G7FavnlKo3EfmL-S6jEpvC7mIqWryo1yGA-Qj8_NHX9qfagzie1kB-7A_Zyl1pE6GmPlN7FUXsncblDLnP4OtRjKUEIoHIZcLYM35SsoTbbHH5JBiGS-AjQQdhA_-_PLtgI7fuYXJujNNZ_by6Gt5dnw9dOd-vPRJmVQcXAM7zFDD68r9kYgyiVjXU2AAfHf5lNCP7Fbjuqx")' }}
              ></div>
              <div className="flex flex-col">
                <p className="text-xs font-bold uppercase tracking-widest text-zinc-500">Creator</p>
                <p className="text-sm font-bold">@nomad_dev</p>
              </div>
            </div>
          </div>
          {/* Navigation */}
          <nav className="flex flex-col gap-4">
            <Link className="flex items-center gap-4 p-3 neo-border bg-primary neo-shadow font-bold" href="/dashboard">
              <span className="material-symbols-outlined">dashboard</span> Dashboard
            </Link>
            <Link className="flex items-center gap-4 p-3 neo-border bg-white dark:bg-zinc-900 neo-shadow font-bold hover:bg-primary/20 transition-colors" href="#">
              <span className="material-symbols-outlined">wallet</span> Wallet
            </Link>
            <Link className="flex items-center gap-4 p-3 neo-border bg-white dark:bg-zinc-900 neo-shadow font-bold hover:bg-primary/20 transition-colors" href="#">
              <span className="material-symbols-outlined">bar_chart</span> Analytics
            </Link>
            <Link className="flex items-center gap-4 p-3 neo-border bg-white dark:bg-zinc-900 neo-shadow font-bold hover:bg-primary/20 transition-colors" href="#">
              <span className="material-symbols-outlined">description</span> Invoicing
            </Link>
            <Link className="flex items-center gap-4 p-3 neo-border bg-white dark:bg-zinc-900 neo-shadow font-bold hover:bg-primary/20 transition-colors" href="#">
              <span className="material-symbols-outlined">settings</span> Settings
            </Link>
          </nav>
        </div>
        <button className="w-full neo-border bg-black text-white p-4 font-bold uppercase tracking-tighter neo-shadow hover:bg-zinc-800 neo-shadow-active mt-8">
          New Payout Request
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col p-8 overflow-y-auto ml-72">
        {/* Top Nav */}
        <header className="flex justify-between items-center mb-10">
          <div className="flex-1 max-w-xl">
            <div className="relative">
              <input className="w-full neo-border p-4 pl-12 bg-white dark:bg-zinc-900 focus:ring-0 focus:border-black neo-shadow text-lg font-medium" placeholder="Search transactions..." type="text"/>
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2">search</span>
            </div>
          </div>
          <div className="flex items-center gap-4 ml-8">
            <button className="neo-border bg-neo-cyan p-4 neo-shadow neo-shadow-active">
              <span className="material-symbols-outlined text-black">notifications</span>
            </button>
            <button className="neo-border bg-white dark:bg-zinc-900 p-4 neo-shadow neo-shadow-active">
              <span className="material-symbols-outlined dark:text-white">help</span>
            </button>
          </div>
        </header>

        {/* Stats Section */}
        <section className="mb-12">
          <div className="flex flex-col gap-6">
            <div className="neo-border bg-white dark:bg-zinc-900 p-10 neo-shadow-lg flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
              <div>
                <h2 className="text-sm font-bold uppercase tracking-[0.2em] mb-4 text-zinc-500">Current Vault Balance</h2>
                <h3 className="text-7xl font-extrabold tracking-tighter">$142,500.00</h3>
                <div className="mt-4 flex items-center gap-2 text-green-600 font-bold">
                  <span className="material-symbols-outlined">trending_up</span>
                  <span>+12.4% vs last month</span>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="neo-border bg-neo-cyan p-6 neo-shadow text-center min-w-[160px]">
                  <p className="text-xs font-bold uppercase mb-2">Growth</p>
                  <p className="text-3xl font-black">+4.2k</p>
                </div>
                <div className="neo-border bg-primary p-6 neo-shadow text-center min-w-[160px]">
                  <p className="text-xs font-bold uppercase mb-2">Pending</p>
                  <p className="text-3xl font-black">$8.2k</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Transaction List */}
          <div className="lg:col-span-2">
            <div className="flex justify-between items-end mb-6 px-2">
              <h2 className="text-3xl font-black uppercase italic">Recent Flow</h2>
              <Link className="font-bold underline decoration-4 underline-offset-4 decoration-primary" href="#">View All History</Link>
            </div>
            <div className="flex flex-col gap-6">
              {/* Transaction Card 1 */}
              <div className="neo-border bg-white dark:bg-zinc-900 p-6 neo-shadow-lg flex items-center justify-between group hover:-translate-y-1 transition-transform">
                <div className="flex items-center gap-4">
                  <div className="size-14 neo-border bg-neo-cyan flex items-center justify-center neo-shadow">
                    <span className="material-symbols-outlined text-black !text-3xl">token</span>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold">Ethereum Royalties</h4>
                    <p className="text-sm font-medium text-zinc-500">Oct 24, 2023 • 14:02</p>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <span className="text-2xl font-black">+$4,250.00</span>
                  <span className="neo-border bg-primary px-3 py-0.5 text-xs font-black uppercase tracking-widest text-black">Royalties</span>
                </div>
              </div>
              {/* Transaction Card 2 */}
              <div className="neo-border bg-white dark:bg-zinc-900 p-6 neo-shadow-lg flex items-center justify-between group hover:-translate-y-1 transition-transform">
                <div className="flex items-center gap-4">
                  <div className="size-14 neo-border bg-neo-magenta flex items-center justify-center neo-shadow">
                    <span className="material-symbols-outlined text-black !text-3xl">campaign</span>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold">TechBrand Sponsorship</h4>
                    <p className="text-sm font-medium text-zinc-500">Oct 22, 2023 • 09:15</p>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <span className="text-2xl font-black">+$12,000.00</span>
                  <span className="neo-border bg-neo-cyan px-3 py-0.5 text-xs font-black uppercase tracking-widest text-black">Sponsorship</span>
                </div>
              </div>
              {/* Transaction Card 3 */}
              <div className="neo-border bg-white dark:bg-zinc-900 p-6 neo-shadow-lg flex items-center justify-between group hover:-translate-y-1 transition-transform">
                <div className="flex items-center gap-4">
                  <div className="size-14 neo-border bg-primary flex items-center justify-center neo-shadow">
                    <span className="material-symbols-outlined text-black !text-3xl">subscriptions</span>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold">Ad Revenue Share</h4>
                    <p className="text-sm font-medium text-zinc-500">Oct 20, 2023 • 18:45</p>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <span className="text-2xl font-black">+$1,120.50</span>
                  <span className="neo-border bg-neo-magenta px-3 py-0.5 text-xs font-black uppercase tracking-widest text-black">Ad Revenue</span>
                </div>
              </div>
            </div>
          </div>
          {/* Side Card: Quick Stats / Card */}
          <div className="flex flex-col gap-8">
            <div className="neo-border bg-black p-8 neo-shadow-lg text-white">
              <div className="flex justify-between items-start mb-12">
                <span className="material-symbols-outlined !text-4xl text-primary">credit_card</span>
                <p className="font-bold italic">VAULT-X PRESTIGE</p>
              </div>
              <p className="text-sm uppercase tracking-[0.3em] font-medium opacity-60 mb-2">Card Number</p>
              <p className="text-2xl font-bold tracking-widest mb-8">4452 •••• •••• 9901</p>
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-[10px] uppercase font-bold opacity-60">Holder</p>
                  <p className="font-bold">JORDAN NOMAD</p>
                </div>
                <div className="bg-primary text-black px-4 py-1 neo-border font-black text-xs">GOLD TIER</div>
              </div>
            </div>
            <div className="neo-border bg-white dark:bg-zinc-900 p-6 neo-shadow">
              <h3 className="font-black uppercase italic mb-4 text-xl">Tax Reserved (15%)</h3>
              <div className="w-full bg-zinc-200 dark:bg-zinc-800 h-8 neo-border relative overflow-hidden">
                <div className="bg-neo-cyan h-full neo-border" style={{ width: "65%" }}></div>
              </div>
              <p className="mt-4 font-bold text-lg">$21,375.00 reserved</p>
              <p className="text-xs font-medium text-zinc-500 uppercase mt-1">Automatic withholding enabled</p>
            </div>
            <div className="neo-border bg-neo-magenta p-6 neo-shadow flex flex-col items-center gap-4">
              <h3 className="font-black text-center text-xl uppercase italic">Ready for Payout?</h3>
              <p className="text-center font-bold text-sm">You have $8,230.00 available to bridge now.</p>
              <button className="neo-border bg-black text-white px-8 py-3 font-bold uppercase neo-shadow neo-shadow-active w-full">Bridge Funds</button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
