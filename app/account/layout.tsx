"use client";

import React, { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { LayoutDashboard, Star, Package2, Settings, Heart, ArrowRightLeft, HelpCircle, LogOut } from 'lucide-react';
import Link from 'next/link';
import toast from 'react-hot-toast';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const pathname = usePathname();
    const { isAuthenticated, logout } = useAuth();

    useEffect(() => {
        if (!isAuthenticated) {
            router.push('/login');
        }
    }, [isAuthenticated, router]);

    if (!isAuthenticated) return null;

    const navItems = [
        { name: 'The Vault', href: '/vault', icon: Star },
        { name: 'Account Home', href: '/account', icon: LayoutDashboard },
        { name: 'Orders', href: '/account/orders', icon: Package2 },
        { name: 'Wishlist', href: '/account/wishlist', icon: Heart },
        { name: 'Settings', href: '/account/settings', icon: Settings },
    ];

    return (
        <div className="min-h-screen flex bg-bg relative font-body text-text">
            {/* Ambient Background Effects */}
            <div className="fixed top-24 -left-20 w-96 h-96 bg-primary/10 rounded-full blur-[120px] -z-10 pointer-events-none"></div>
            <div className="fixed bottom-0 -right-20 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[150px] -z-10 pointer-events-none"></div>

            {/* Sidebar Navigation */}
            <aside className="fixed left-0 top-20 h-[calc(100vh-80px)] flex flex-col z-40 bg-surface/40 backdrop-blur-xl w-64 border-r border-white/5 pt-8 hidden lg:flex">
                <div className="px-8 mb-10">
                    <p className="font-display font-black uppercase tracking-[0.2em] text-[10px] text-primary">Status: Elite Member</p>
                    <p className="text-xl font-display font-bold text-text uppercase tracking-tighter mt-1">Neon Sanctuary</p>
                </div>
                
                <nav className="flex-1 flex flex-col">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = pathname === item.href;
                        return (
                            <Link 
                                key={item.href}
                                href={item.href} 
                                className={`flex items-center gap-3 px-8 py-4 font-display font-black uppercase tracking-[0.2em] text-[10px] transition-all duration-300 relative group ${
                                    isActive 
                                    ? 'bg-primary/10 text-primary border-r-4 border-primary' 
                                    : 'text-muted hover:bg-white/5 hover:text-text'
                                }`}
                            >
                                <Icon size={16} className={isActive ? 'text-primary' : 'group-hover:text-primary transition-colors'} />
                                {item.name}
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-8 border-t border-white/5">
                    <button className="w-full bg-primary text-bg py-4 rounded-xl font-display font-black text-[10px] uppercase tracking-[0.2em] hover:bg-primary/80 transition-all shadow-glow-cyan active:scale-95">
                        Upgrade_Pro
                    </button>
                </div>
                
                <footer className="pb-8">
                    <Link href="#" className="flex items-center gap-3 text-muted px-8 py-3 hover:bg-white/5 hover:text-text transition-all font-display font-black uppercase tracking-[0.2em] text-[9px] group">
                        <HelpCircle size={14} className="group-hover:text-primary transition-colors" /> Support
                    </Link>
                    <button 
                        onClick={() => {
                            logout();
                            toast.success('Successfully logged out.');
                            router.push('/');
                        }} 
                        className="w-full flex items-center gap-3 text-muted px-8 py-3 hover:bg-white/5 hover:text-text transition-all font-display font-black uppercase tracking-[0.2em] text-[9px] text-left group"
                    >
                        <LogOut size={14} className="group-hover:text-red-500 transition-colors" /> Log Out
                    </button>
                </footer>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 lg:ml-64 w-full min-h-screen">
                {children}
            </main>

            {/* Mobile Bottom Navigation */}
            <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-surface/90 backdrop-blur-xl border-t border-white/5 px-6 py-4 flex justify-between items-center z-50">
                {navItems.slice(0, 4).map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href;
                    return (
                        <Link 
                            key={item.href}
                            href={item.href} 
                            className={`flex flex-col items-center gap-1 transition-all ${isActive ? 'text-primary scale-110' : 'text-muted hover:text-primary'}`}
                        >
                            <Icon size={20} />
                            <span className="text-[8px] font-display font-black uppercase tracking-widest">{item.name.split(' ')[0]}</span>
                        </Link>
                    );
                })}
            </div>
        </div>
    );
}
