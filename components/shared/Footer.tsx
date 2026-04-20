import React from 'react';
import Link from 'next/link';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-border mt-24 bg-bg py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-sm">
          
          {/* Brand Col */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 opacity-50 grayscale">
              <div className="w-6 h-6 rounded-sm bg-text flex items-center justify-center">
                <span className="font-display font-black text-bg text-[10px]">OB</span>
              </div>
              <span className="font-display font-bold text-lg tracking-wide text-text">OtakuBox</span>
            </div>
            <p className="text-muted font-body leading-relaxed">
              The premier destination for authentic anime collectibles, scale figures, and blind boxes. Direct from Akihabara.
            </p>
          </div>

          {/* Links 1 */}
          <div>
            <h4 className="font-mono text-text font-bold uppercase tracking-wider mb-4">Shop</h4>
            <ul className="space-y-2 text-muted">
              <li><Link href="/products" className="hover:text-primary transition-colors">New Arrivals</Link></li>
              <li><Link href="/products?status=PRE_ORDER" className="hover:text-primary transition-colors">Pre-orders</Link></li>
              <li><Link href="/blind-boxes" className="hover:text-primary transition-colors">Blind Boxes</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Exclusives</Link></li>
            </ul>
          </div>

          {/* Links 2 */}
          <div>
            <h4 className="font-mono text-text font-bold uppercase tracking-wider mb-4">Support</h4>
            <ul className="space-y-2 text-muted">
              <li><Link href="#" className="hover:text-primary transition-colors">FAQ</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Shipping Information</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Returns Policy</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-mono text-text font-bold uppercase tracking-wider mb-4">Legal</h4>
            <ul className="space-y-2 text-muted">
              <li><Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Cookie Policy</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-dim font-mono">
          <p>© {new Date().getFullYear()} OtakuBox Collectibles. All rights reserved.</p>
          <p>Made with ❤️ for collectors.</p>
        </div>
      </div>
    </footer>
  );
};
