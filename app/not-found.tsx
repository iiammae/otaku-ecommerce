"use client";

import React from 'react';
import Link from 'next/link';

export default function NotFound() {
    return (
        <div className="min-h-screen relative font-body text-white selection:bg-primary/30 flex flex-col items-center justify-center bg-bg overflow-hidden">
            {/* Background Effects */}
            <div className="fixed inset-0 pointer-events-none radial-glow-cyan bg-[radial-gradient(circle_at_20%_30%,rgba(6,182,212,0.15)_0%,transparent_50%)]"></div>
            <div className="fixed inset-0 pointer-events-none radial-glow-magenta bg-[radial-gradient(circle_at_80%_70%,rgba(232,121,249,0.1)_0%,transparent_50%)]"></div>

            {/* Immersive Navbar */}
            <nav className="fixed top-0 w-full z-50 bg-bg/5 backdrop-blur-xl shadow-[0_4px_30px_rgba(0,0,0,0.1)] flex justify-between items-center px-6 py-4 border-b border-white/5">
                <div className="flex items-center gap-8">
                    <Link href="/" className="text-2xl font-black tracking-tighter text-primary font-display hover:opacity-80 transition-all uppercase">OTAKUBOX</Link>
                </div>
            </nav>

            <main className="relative z-10 flex flex-col items-center justify-center px-6 text-center w-full">
                <div className="relative mb-8">
                    <div className="absolute inset-0 blur-3xl bg-primary/20 scale-75 rounded-full"></div>
                    <h1 className="font-display font-black text-[140px] md:text-[160px] leading-none text-transparent bg-clip-text bg-gradient-to-br from-primary via-primary to-accent tracking-tighter" style={{ textShadow: '0 0 20px rgba(6, 182, 212, 0.4)' }}>
                        404
                    </h1>
                </div>

                <div className="max-w-md space-y-4">
                    <div className="mb-12 relative group">
                        <div className="absolute -inset-4 bg-primary/10 blur-xl rounded-full opacity-50 group-hover:opacity-100 transition-opacity"></div>
                        <img 
                            alt="Blind Box Illustration" 
                            className="w-32 h-32 mx-auto drop-shadow-[0_0_30px_rgba(6,182,212,0.3)] animate-bounce" 
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAgoMp1PKa1yZDksd_UYFFSWu7LsMycJFGQ_ldz9RuNptveGTwbgaAAnc8tipBNVwG0wDPwT4G3wiR98xscCQwnrUkglARh56hfg1VXTIhlA_-rtrsjgor453XeKMc6VTut7T9qFwEoGL8WreuSCrUN5MGWCHV1OAFWgWmO4_uJG6PrIXZPi81RzYB8vBBDBP-bRAkekN6yt2NaQFwR4o4817lFmvsSEGoj3VwQajFCD7zQSsyRX0k5wUfRBqrMpFzZ96NKEjHy7no" 
                        />
                    </div>

                    <div className="space-y-4">
                        <p className="text-xl font-display font-black uppercase tracking-tight text-white">This item doesn't exist in our catalog.</p>
                        <p className="font-mono text-[10px] tracking-widest text-muted uppercase opacity-70">ページが見つかりません</p>
                    </div>

                    <div className="pt-10 flex flex-col items-center gap-6">
                        <Link className="px-10 py-4 bg-primary text-bg font-display font-black rounded-full hover:shadow-glow-cyan transition-all active:scale-95 uppercase tracking-widest text-xs" href="/">
                            Return to Collection Hub
                        </Link>
                        <Link className="font-display text-[10px] font-black uppercase tracking-widest text-muted hover:text-primary transition-colors flex items-center gap-2" href="#">
                            Report a broken link_ protocol
                        </Link>
                    </div>
                </div>
            </main>

            <aside className="fixed right-6 bottom-6 flex flex-col gap-2 pointer-events-none z-50">
                <div className="px-3 py-1 bg-surface/50 backdrop-blur-md border border-white/10 rounded-full flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                    <span className="font-mono text-[8px] tracking-[0.2em] text-primary uppercase font-bold">Protocol 404 Active</span>
                </div>
                <div className="px-3 py-1 bg-surface/50 backdrop-blur-md border border-white/10 rounded-full flex items-center gap-2">
                    <span className="font-mono text-[8px] tracking-[0.2em] text-muted uppercase font-bold">System Error Detected</span>
                </div>
            </aside>

            {/* Left Decorator */}
            <div className="fixed left-0 top-1/2 -translate-y-1/2 hidden md:flex flex-col gap-8 px-6 opacity-30 z-0">
                <div className="h-24 w-[1px] bg-gradient-to-b from-transparent via-white/40 to-transparent"></div>
                <span className="font-mono text-[10px] [writing-mode:vertical-lr] tracking-[0.5em] text-white uppercase font-bold">X-COORDINATE: 000.404</span>
                <div className="h-24 w-[1px] bg-gradient-to-b from-transparent via-white/40 to-transparent"></div>
            </div>
        </div>
    );
}
