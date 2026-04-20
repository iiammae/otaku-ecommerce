"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import toast from 'react-hot-toast';

export default function LoginPage() {
    const router = useRouter();
    const { login } = useAuth();
    
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        
        const success = login(email, password);
        if (success) {
            toast.success('Successfully signed in!');
            router.push('/account');
        } else {
            setError('Invalid email or password.');
        }
    };

    return (
        <div className="min-h-screen relative overflow-x-hidden flex flex-col items-center justify-center">
            {/* Ambient Glows */}
            <div className="fixed top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/20 blur-[120px] rounded-full z-0 pointer-events-none"></div>
            <div className="fixed bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-accent/20 blur-[120px] rounded-full z-0 pointer-events-none"></div>
            
            {/* Login Container */}
            <main className="relative z-10 w-full max-w-md px-6 py-6">
                {/* Logo Header */}
                <header className="flex flex-col items-center mb-6">
                    <Link href="/" className="text-2xl font-black text-primary tracking-tighter uppercase font-display mb-2 hover:opacity-80 transition-opacity">OtakuBox</Link>
                    <div className="w-12 h-[2px] bg-primary rounded-full"></div>
                </header>

                {/* Auth Card */}
                <div className="glass-panel p-6 md:p-8 shadow-2xl bg-surface/40 backdrop-blur-xl border border-white/10 rounded-2xl">
                    <div className="mb-6">
                        <h1 className="font-display font-bold text-2xl tracking-tight text-white mb-1">Welcome Back</h1>
                        <p className="text-muted text-xs">Sign in to your account.</p>
                        {error && <p className="text-red-500 text-xs font-bold mt-2 animate-pulse">{error}</p>}
                    </div>

                    {/* Login Form */}
                    <form className="space-y-4" onSubmit={handleLogin}>
                        {/* Email Field */}
                        <div className="space-y-1">
                            <label className="block text-[10px] font-display font-bold uppercase tracking-widest text-primary/80 ml-1">Email Address</label>
                            <div className="relative group">
                                <input 
                                    className="w-full bg-surface border border-border rounded-full px-5 py-2.5 text-sm text-text placeholder:text-muted focus:ring-2 focus:ring-primary focus:bg-surface-highest focus:border-transparent outline-none transition-all duration-300" 
                                    placeholder="user@example.com" 
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        {/* Password Field */}
                        <div className="space-y-1">
                            <label className="block text-[10px] font-display font-bold uppercase tracking-widest text-primary/80 ml-1">Password</label>
                            <div className="relative group">
                                <input 
                                    className="w-full bg-surface border border-border rounded-full px-5 py-2.5 text-sm text-text placeholder:text-muted focus:ring-2 focus:ring-primary focus:bg-surface-highest focus:border-transparent outline-none transition-all duration-300" 
                                    type="password" 
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        {/* Utilities */}
                        <div className="flex items-center justify-between px-1">
                            <label className="flex items-center gap-2 cursor-pointer group">
                                <div className="relative flex items-center">
                                    <input className="peer appearance-none w-3.5 h-3.5 rounded border border-white/20 checked:bg-primary transition-all cursor-pointer" type="checkbox" />
                                </div>
                                <span className="text-[10px] text-muted group-hover:text-white transition-colors">Remember me</span>
                            </label>
                            <Link className="text-[10px] font-bold text-primary hover:text-white transition-colors tracking-tight" href="#">Forgot Password?</Link>
                        </div>

                        {/* Action Button */}
                        <button 
                            className="w-full bg-primary text-bg font-display font-black py-3 mt-2 rounded-full shadow-[0_0_20px_rgba(83,221,252,0.3)] hover:shadow-[0_0_30px_rgba(83,221,252,0.5)] hover:scale-[1.02] active:scale-95 transition-all duration-300 uppercase tracking-widest text-xs" 
                            type="submit"
                        >
                            Sign In
                        </button>
                    </form>

                    {/* Divider */}
                    <div className="relative my-6 flex items-center">
                        <div className="flex-grow border-t border-white/10"></div>
                        <span className="mx-4 text-[9px] font-medium text-muted uppercase tracking-[0.2em] font-body">or continue with</span>
                        <div className="flex-grow border-t border-white/10"></div>
                    </div>

                    {/* OAuth Options */}
                    <button className="w-full flex items-center justify-center gap-3 bg-white/5 border border-white/10 py-2.5 rounded-full hover:bg-white/10 transition-all duration-300 group">
                        <svg className="w-4 h-4" viewBox="0 0 24 24">
                            <path d="M5.266 9.765A7.077 7.077 0 0 1 12 4.909c1.69 0 3.218.6 4.418 1.582L19.91 3C17.782 1.145 15.055 0 12 0 7.27 0 3.198 2.698 1.24 6.65l4.026 3.115z" fill="#EA4335"></path>
                            <path d="M16.04 18.013c-1.09.588-2.346.914-3.682.914a7.077 7.077 0 0 1-6.734-4.858L1.598 17.184C3.558 21.302 7.832 24 12.75 24c3.055 0 5.782-1.145 7.91-3l-4.62-2.987z" fill="#34A853"></path>
                            <path d="M19.86 12.136c0-.818-.068-1.409-.205-2.018H12.75v3.832h4.091c-.177 1.05-.75 1.932-1.636 2.523l4.62 2.987c2.7-2.482 4.255-6.136 4.255-9.324z" fill="#4285F4"></path>
                            <path d="M5.624 14.069a7.103 7.103 0 0 1 0-4.304l-4.026-3.115a11.97 11.97 0 0 0 0 10.534l4.026-3.115z" fill="#FBBC05"></path>
                        </svg>
                        <span className="text-xs font-medium text-white group-hover:text-primary transition-colors">Google</span>
                    </button>
                </div>

                {/* Secondary CTA */}
                <div className="mt-6 text-center">
                    <Link className="inline-flex items-center gap-2 group" href="/register">
                        <span className="text-xs text-muted group-hover:text-white transition-colors">Don't have an account?</span>
                        <span className="text-xs font-bold text-primary border-b border-primary/20 group-hover:border-primary transition-all">Sign up →</span>
                    </Link>
                </div>
            </main>

            {/* Footer Identity */}
            <footer className="fixed bottom-0 w-full px-8 py-6 flex justify-between items-center z-40 bg-bg/50 backdrop-blur-md border-t border-white/5">
                <div className="text-primary font-bold font-mono text-[10px] uppercase tracking-widest">OTAKUBOX TERMINAL</div>
                <div className="flex gap-6">
                    <Link className="text-muted hover:text-primary transition-colors font-mono text-[10px] uppercase tracking-widest" href="#">Privacy</Link>
                    <Link className="text-muted hover:text-primary transition-colors font-mono text-[10px] uppercase tracking-widest" href="#">Support</Link>
                </div>
                <div className="text-muted font-mono text-[10px] uppercase tracking-widest hidden md:block">© 2026 OTAKUBOX TERMINAL. ALL RIGHTS RESERVED.</div>
            </footer>
        </div>
    );
}
