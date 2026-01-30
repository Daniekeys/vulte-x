"use client";

import { useState } from 'react';
import Link from 'next/link';

export default function MarketingNavbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="w-full sticky top-0 z-50 bg-background-light dark:bg-background-dark border-b-4 border-black text-black dark:text-white">
      <div className="max-w-[1440px] mx-auto flex items-center justify-between px-6 py-4 md:px-12 lg:px-20">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="bg-primary border-2 border-black p-1 flex items-center justify-center group-hover:neo-shadow-sm transition-all">
              <span className="material-symbols-outlined font-bold text-black">account_balance_wallet</span>
            </div>
            <h2 className="text-2xl font-black tracking-tighter uppercase italic text-black dark:text-white">Vault-X</h2>
          </Link>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-10">
          <Link className="font-bold uppercase tracking-widest text-sm hover:underline decoration-4 underline-offset-4 text-black dark:text-white" href="/features">Features</Link>
          <Link className="font-bold uppercase tracking-widest text-sm hover:underline decoration-4 underline-offset-4 text-black dark:text-white" href="/pricing">Pricing</Link>
          <Link className="font-bold uppercase tracking-widest text-sm hover:underline decoration-4 underline-offset-4 text-black dark:text-white" href="/manifesto">Manifesto</Link>
        </nav>

        {/* Desktop Buttons */}
        <div className="hidden md:flex gap-4">
          <Link href="/dashboard" className="hidden sm:flex items-center justify-center bg-white dark:bg-zinc-800 border-2 border-black px-6 py-2 font-bold uppercase text-xs neo-shadow-sm neo-shadow-hover transition-all text-black dark:text-white">
            Login
          </Link>
          <Link href="/pricing" className="flex items-center justify-center bg-primary border-2 border-black px-6 py-2 font-bold uppercase text-xs neo-shadow-sm neo-shadow-hover transition-all text-black">
            Join Now
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden flex items-center justify-center w-10 h-10 border-2 border-black bg-white dark:bg-zinc-800 neo-shadow-sm active:translate-y-[2px] active:shadow-none transition-all"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          <span className="material-symbols-outlined font-black text-black dark:text-white">
            {isOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="absolute top-[100%] left-0 w-full bg-background-light dark:bg-background-dark border-b-4 border-black p-6 flex flex-col gap-6 md:hidden animate-in slide-in-from-top-2 duration-200 shadow-xl">
          <nav className="flex flex-col gap-4 text-center">
            <Link 
              className="block w-full font-black uppercase tracking-widest text-xl hover:bg-primary/20 py-2 border-b-2 border-transparent hover:border-black transition-all text-black dark:text-white" 
              href="/features"
              onClick={() => setIsOpen(false)}
            >
              Features
            </Link>
            <Link 
              className="block w-full font-black uppercase tracking-widest text-xl hover:bg-primary/20 py-2 border-b-2 border-transparent hover:border-black transition-all text-black dark:text-white" 
              href="/pricing"
              onClick={() => setIsOpen(false)}
            >
              Pricing
            </Link>
            <Link 
              className="block w-full font-black uppercase tracking-widest text-xl hover:bg-primary/20 py-2 border-b-2 border-transparent hover:border-black transition-all text-black dark:text-white" 
              href="/manifesto"
              onClick={() => setIsOpen(false)}
            >
              Manifesto
            </Link>
          </nav>
          <div className="flex flex-col gap-4">
            <Link 
              href="/dashboard" 
              className="flex w-full items-center justify-center bg-white dark:bg-zinc-800 border-4 border-black px-6 py-4 font-black uppercase text-sm neo-shadow-sm active:translate-y-[2px] active:shadow-none transition-all text-black dark:text-white"
              onClick={() => setIsOpen(false)}
            >
              Login
            </Link>
            <Link 
              href="/pricing" 
              className="flex w-full items-center justify-center bg-primary border-4 border-black px-6 py-4 font-black uppercase text-sm neo-shadow-sm active:translate-y-[2px] active:shadow-none transition-all text-black"
              onClick={() => setIsOpen(false)}
            >
              Join Now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
