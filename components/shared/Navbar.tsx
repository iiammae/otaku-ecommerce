"use client";

import React from 'react';
import { ShoppingCart, Search, Menu, UserCircle } from 'lucide-react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import toast from 'react-hot-toast';
import { useState } from 'react';

export const Navbar: React.FC = () => {
  const { itemCount } = useCart();
  const { isAuthenticated, user, logout } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();
  const pathname = usePathname();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/products?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  return (
    <header className="sticky top-0 z-50 glass-panel !border-l-0 !border-r-0 !border-t-0 !rounded-none bg-bg/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Left: Mobile Menu & Brand */}
        <div className="flex items-center gap-4">
          <button className="md:hidden text-muted hover:text-text transition-colors">
            <Menu className="w-6 h-6" />
          </button>
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-sm bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-glow-cyan transition-shadow group-hover:shadow-glow-magenta">
              <span className="font-display font-black text-bg text-sm">OB</span>
            </div>
            <span className="font-display font-bold text-xl tracking-wide hidden sm:block">
              Otaku<span className="text-primary italic">Box</span>
            </span>
          </Link>
        </div>

        {/* Center: Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 font-mono text-sm uppercase tracking-wider text-muted">
          <Link href="/products" className={`transition-colors ${pathname.startsWith('/products') ? 'text-primary drop-shadow-[0_0_8px_rgba(34,211,238,0.5)] font-bold' : 'hover:text-primary'}`}>Shop All</Link>
          <Link href="/pre-order" className={`transition-colors ${pathname.startsWith('/pre-order') ? 'text-gold drop-shadow-[0_0_8px_rgba(255,215,0,0.5)] font-bold' : 'hover:text-gold'}`}>Pre-Orders</Link>
          <Link href="/blind-boxes" className={`transition-colors ${pathname.startsWith('/blind-boxes') ? 'text-accent drop-shadow-[0_0_8px_rgba(217,70,239,0.5)] font-bold' : 'hover:text-accent'}`}>Blind Boxes</Link>
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center gap-4 sm:gap-6">
          <div className="hidden sm:flex items-center gap-4 border-r border-white/10 pr-6 mr-2 font-display text-xs font-bold tracking-widest">
            {isAuthenticated && user ? (
              <>
                <Link href="/account" className="text-primary hover:text-white transition-colors flex items-center gap-2">
                  <UserCircle className="w-4 h-4" />
                  {user.name}
                </Link>
                <button 
                  onClick={() => {
                    logout();
                    toast.success('Successfully logged out.');
                    router.push('/');
                  }} 
                  className="text-muted hover:text-accent transition-colors ml-2 uppercase text-[10px]"
                >
                  LOGOUT
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="text-muted hover:text-white transition-colors">LOGIN</Link>
                <Link href="/register" className="bg-primary/10 text-primary px-4 py-1.5 rounded-full hover:bg-primary hover:text-bg transition-all">REGISTER</Link>
              </>
            )}
          </div>

          <form 
            onSubmit={handleSearch} 
            suppressHydrationWarning={true}
            className="hidden sm:flex items-center bg-bg/50 border border-border rounded-full px-3 py-1.5 focus-within:border-primary/50 transition-colors"
          >
            <input 
              type="text" 
              placeholder="Search..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              suppressHydrationWarning={true}
              className="bg-transparent border-none outline-none text-xs text-text placeholder:text-muted w-24 focus:w-40 transition-all duration-300"
            />
            <button 
              type="submit" 
              className="text-muted hover:text-primary transition-colors"
              suppressHydrationWarning={true}
            >
              <Search className="w-4 h-4" />
            </button>
          </form>
          
          <Link href={isAuthenticated ? "/account" : "/login"} className="text-muted hover:text-accent transition-colors hidden sm:block">
            <UserCircle className="w-5 h-5" />
          </Link>

          <Link href="/cart" className="relative text-muted hover:text-primary transition-colors">
            <ShoppingCart className="w-5 h-5" />
            {itemCount > 0 && (
              <span className="absolute -top-2 -right-2 w-4 h-4 bg-primary text-bg text-[10px] font-bold flex items-center justify-center rounded-full">
                {itemCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
};
