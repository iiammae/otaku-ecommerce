"use client";

import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { newsletterSchema } from '@/lib/schema/newsletterSchema';
import type { NewsletterFormData } from '@/lib/schema/newsletterSchema';
import { Toast } from '@/components/ui/Toast';

export const NewsletterSection: React.FC = () => {
  const [isMounted, setIsMounted] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  
  useEffect(() => {
    setIsMounted(true);
  }, []);
  
  const { register, handleSubmit, formState: { errors }, reset } = useForm<NewsletterFormData>({
    resolver: zodResolver(newsletterSchema)
  });

  const onSubmit = (data: NewsletterFormData) => {
    // Optimistic success
    console.log('Registered for circle:', data.email);
    setToastMessage(`Welcome to the inner circle! We will verify ${data.email} shortly.`);
    reset();
  };

  return (
    <>
      <section className="py-24 relative overflow-hidden">
        {/* Background glow fx */}
        <div className="absolute inset-0 bg-primary/5 pointer-events-none mix-blend-screen" />
        <div className="absolute right-1/4 top-1/2 -translate-y-1/2 w-96 h-96 bg-accent/10 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="max-w-3xl mx-auto px-4 text-center relative z-10 glass-panel p-12 border-primary/20 shadow-glow-cyan border-l-[3px] border-l-primary/50">
          <h2 className="font-display font-black text-3xl sm:text-4xl text-text tracking-tight mb-4 drop-shadow-glow-cyan">
            JOIN THE COLLECTOR CIRCLE
          </h2>
          <p className="font-body text-muted mb-8 max-w-xl mx-auto">
            Get exclusive early access to secret blind box drops, Q-scale pre-orders, and highly limited convention specials.
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-md mx-auto relative group">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1 relative">
                {isMounted ? (
                  <input 
                    type="email" 
                    placeholder="enter.your@email.com"
                    className="w-full h-12 glass-panel pl-4 pr-4 font-mono text-sm text-text placeholder:text-text/30 outline-none focus:border-primary focus:shadow-glow-cyan transition-all"
                    {...register('email')}
                    suppressHydrationWarning // Extra layer of protection
                  />
                ) : (
                  <div className="w-full h-12 glass-panel border border-primary/10 opacity-50" />
                )}
                {isMounted && errors.email && (
                  <p className="absolute -bottom-6 left-2 text-[10px] font-mono text-accent">{errors.email.message}</p>
                )}
              </div>
              <button 
                type="submit"
                className="h-12 px-8 bg-primary text-bg font-bold font-mono tracking-wider text-sm uppercase rounded-pill hover:bg-white hover:shadow-glow-cyan transition-all disabled:opacity-50"
                disabled={!isMounted}
              >
                Join Now
              </button>
            </div>
          </form>

          <p className="font-mono text-[10px] text-muted mt-10 tracking-widest uppercase">
            12,847 collectors already in
          </p>
        </div>
      </section>

      <Toast 
        isVisible={!!toastMessage} 
        message={toastMessage} 
        onClose={() => setToastMessage('')} 
      />
    </>
  );
};
