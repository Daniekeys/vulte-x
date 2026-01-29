import Link from 'next/link';

export default function MarketingFooter() {
  return (
    <footer className="bg-black text-white py-12 px-6 md:px-12">
      <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-2">
          <div className="bg-primary border-2 border-white p-1 flex items-center justify-center">
            <span className="material-symbols-outlined font-bold text-black">account_balance_wallet</span>
          </div>
          <h2 className="text-2xl font-black tracking-tighter uppercase italic">Vault-X</h2>
        </div>
        <div className="text-xs font-bold tracking-widest uppercase opacity-60">
          © {new Date().getFullYear()} Vault-X Financial. No rights reserved. Go wild.
        </div>
        <div className="flex gap-6">
          <Link className="hover:text-primary transition-colors" href="#">Twitter</Link>
          <Link className="hover:text-primary transition-colors" href="#">Discord</Link>
          <Link className="hover:text-primary transition-colors" href="#">Github</Link>
        </div>
      </div>
    </footer>
  );
}
