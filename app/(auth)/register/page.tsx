"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import toast from 'react-hot-toast';

export default function RegisterPage() {
    const router = useRouter();
    const { register } = useAuth();
    
    const [handle, setHandle] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');

    const handleRegister = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        
        if (password !== confirmPassword) {
            return setError('Passwords do not match.');
        }

        const success = register(email, password, handle);
        if (success) {
            toast.success('Account created successfully! Please sign in.');
            router.push('/login');
        } else {
            setError('Email address is already in use.');
        }
    };

    return (
        <div className="min-h-screen flex flex-col overflow-x-hidden relative">
            {/* TopNavBar */}
            <header className="flex justify-between items-center w-full px-6 py-4 absolute top-0 z-50 bg-transparent">
                <Link href="/" className="text-2xl font-black text-primary tracking-tighter uppercase font-display hover:opacity-80 transition-opacity">
                    OtakuBox
                </Link>
            </header>

            <main className="flex-grow flex items-center justify-center px-4 py-12 relative overflow-hidden">
                {/* Background Glows */}
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 blur-[120px] rounded-full -z-10"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 blur-[120px] rounded-full -z-10"></div>

                {/* Register Card */}
                <div className="glass-panel bg-surface/40 backdrop-blur-xl w-full max-w-lg rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden mt-6 border border-white/10">
                    {/* Decorative corner accent */}
                    <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-primary/10 to-transparent rotate-45 translate-x-12 -translate-y-12"></div>
                    
                    <div className="space-y-6">
                        <div className="text-center md:text-left">
                            <h1 className="font-display font-bold text-3xl tracking-tight text-text mb-1">
                                Create an <span className="text-primary">Account</span>
                            </h1>
                            <p className="text-muted text-sm font-medium">Sign up to start collecting today.</p>
                        </div>

                        {error && <p className="text-red-500 text-xs font-bold mb-4 animate-pulse text-center w-full">{error}</p>}
                        <form className="space-y-3" onSubmit={handleRegister}>
                            {/* Username */}
                            <div className="space-y-1">
                                <label className="font-display text-[10px] font-bold uppercase tracking-widest text-muted px-1">Username</label>
                                <div className="relative group">
                                    <input 
                                        className="w-full bg-surface border border-border focus:bg-surface-highest focus:border-primary rounded-full px-5 py-2.5 text-sm text-text placeholder:text-muted transition-all outline-none" 
                                        placeholder="e.g. NeonGhost_99" 
                                        type="text"
                                        value={handle}
                                        onChange={(e) => setHandle(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            {/* Email */}
                            <div className="space-y-1">
                                <label className="font-display text-[10px] font-bold uppercase tracking-widest text-muted px-1">Email Address</label>
                                <div className="relative group">
                                    <input 
                                        className="w-full bg-surface border border-border focus:bg-surface-highest focus:border-primary rounded-full px-5 py-2.5 text-sm text-text placeholder:text-muted transition-all outline-none" 
                                        placeholder="user@example.com" 
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            {/* Password */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                <div className="space-y-1">
                                    <label className="font-display text-[10px] font-bold uppercase tracking-widest text-muted px-1">Password</label>
                                    <input 
                                        className="w-full bg-surface border border-border focus:bg-surface-highest focus:border-primary rounded-full px-5 py-2.5 text-sm text-text placeholder:text-muted transition-all outline-none" 
                                        placeholder="••••••••" 
                                        type="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                        minLength={6}
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="font-display text-[10px] font-bold uppercase tracking-widest text-muted px-1">Confirm Password</label>
                                    <input 
                                        className="w-full bg-surface border border-border focus:bg-surface-highest focus:border-primary rounded-full px-5 py-2.5 text-sm text-text placeholder:text-muted transition-all outline-none" 
                                        placeholder="••••••••" 
                                        type="password"
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            {/* Terms */}
                            <div className="flex items-start gap-3 px-1 mt-4 relative z-20">
                                <div className="flex items-center pt-0.5">
                                    <input 
                                        id="terms-checkbox"
                                        className="peer hidden" 
                                        type="checkbox" 
                                        required 
                                    />
                                    <label 
                                        htmlFor="terms-checkbox"
                                        className="w-5 h-5 border border-white/20 rounded-md cursor-pointer flex items-center justify-center transition-all peer-checked:bg-primary peer-checked:border-primary hover:border-primary/50"
                                    >
                                        <svg className="w-3.5 h-3.5 text-bg opacity-0 peer-checked:opacity-100 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="4">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                        </svg>
                                    </label>
                                </div>
                                <label htmlFor="terms-checkbox" className="text-[11px] text-muted font-medium leading-tight cursor-pointer hover:text-white transition-colors">
                                    I accept the <span className="text-primary underline underline-offset-4 font-bold">Terms and Conditions</span> and <span className="text-primary underline underline-offset-4 font-bold">Privacy Policy</span>.
                                </label>
                            </div>

                            {/* CTA Actions */}
                            <div className="pt-2 space-y-3">
                                <button className="w-full bg-primary text-bg font-display font-bold py-3 rounded-full shadow-[0_0_20px_rgba(83,221,252,0.3)] hover:scale-[0.98] transition-transform active:scale-95 uppercase tracking-wider text-sm" type="submit">
                                    Create Account
                                </button>

                                <div className="relative flex items-center py-1">
                                    <div className="flex-grow border-t border-white/10"></div>
                                    <span className="flex-shrink mx-4 font-mono text-[9px] text-muted">OR</span>
                                    <div className="flex-grow border-t border-white/10"></div>
                                </div>

                                <button className="w-full bg-transparent border border-white/20 hover:border-primary/50 text-white font-display font-medium py-2.5 rounded-full flex items-center justify-center gap-3 transition-all text-sm" type="button">
                                    <svg className="w-4 h-4" viewBox="0 0 24 24">
                                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="currentColor"></path>
                                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="currentColor"></path>
                                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="currentColor"></path>
                                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="currentColor"></path>
                                    </svg>
                                    Continue with Google
                                </button>
                            </div>
                        </form>

                        <div className="text-center pt-2">
                            <p className="text-muted text-[11px] font-medium">
                                Already have an account? <Link className="text-primary font-bold hover:underline underline-offset-4 decoration-2 inline-flex items-center gap-1 transition-all" href="/login">Sign in</Link>
                            </p>
                        </div>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="w-full px-8 py-6 flex justify-between items-center z-40 bg-bg/50 backdrop-blur-md border-t border-white/5 absolute bottom-0">
                <div className="text-primary font-bold font-mono text-[10px] uppercase tracking-widest">
                    OTAKUBOX TERMINAL
                </div>
                <div className="flex gap-6 font-mono text-[10px] uppercase tracking-widest">
                    <Link className="text-muted hover:text-primary transition-colors" href="#">Privacy</Link>
                    <Link className="text-muted hover:text-primary transition-colors" href="#">Support</Link>
                </div>
                <div className="hidden md:block text-muted font-mono text-[10px] uppercase tracking-widest">
                    © 2026 OTAKUBOX TERMINAL. ALL RIGHTS RESERVED.
                </div>
            </footer>
        </div>
    );
}
