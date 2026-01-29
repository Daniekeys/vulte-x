import Link from 'next/link';

export default function MarketingNavbar() {
  return (
    <header className="sticky top-0 z-50 bg-background-light dark:bg-background-dark border-b-4 border-black px-6 py-4 md:px-12 lg:px-20 text-black dark:text-white">
      <div className="max-w-[1440px] mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="bg-primary border-2 border-black p-1 flex items-center justify-center group-hover:neo-shadow-sm transition-all">
              <span className="material-symbols-outlined font-bold text-black">account_balance_wallet</span>
            </div>
            <h2 className="text-2xl font-black tracking-tighter uppercase italic text-black dark:text-white">Vault-X</h2>
          </Link>
        </div>
        <nav className="hidden md:flex items-center gap-10">
          <Link className="font-bold uppercase tracking-widest text-sm hover:underline decoration-4 underline-offset-4 text-black dark:text-white" href="/features">Features</Link>
          <Link className="font-bold uppercase tracking-widest text-sm hover:underline decoration-4 underline-offset-4 text-black dark:text-white" href="/pricing">Pricing</Link>
          <Link className="font-bold uppercase tracking-widest text-sm hover:underline decoration-4 underline-offset-4 text-black dark:text-white" href="/manifesto">Manifesto</Link>
        </nav>
        <div className="flex gap-4">
          <Link href="/dashboard" className="hidden sm:flex items-center justify-center bg-white dark:bg-zinc-800 border-2 border-black px-6 py-2 font-bold uppercase text-xs neo-shadow-sm neo-shadow-hover transition-all text-black dark:text-white">
            Login
          </Link>
          <Link href="/pricing" className="flex items-center justify-center bg-primary border-2 border-black px-6 py-2 font-bold uppercase text-xs neo-shadow-sm neo-shadow-hover transition-all text-black">
            Join Now
          </Link>
        </div>
      </div>
    </header>
  );
}
