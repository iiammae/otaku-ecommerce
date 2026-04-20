import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { CheckCircle2, X } from 'lucide-react';

interface ToastProps {
  message: string;
  isVisible: boolean;
  onClose: () => void;
}

/**
 * Top-center notification toast component. 
 */
export const Toast: React.FC<ToastProps> = ({ message, isVisible, onClose }) => {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(onClose, 3000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  if (!isVisible) return null;

  return createPortal(
    <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 animate-in slide-in-from-top-10 fade-in duration-300 pointer-events-none">
      <div className="glass-panel flex items-center gap-3 px-4 py-3 shadow-glow-cyan pointer-events-auto">
        <CheckCircle2 className="w-5 h-5 text-primary" />
        <span className="font-body text-sm font-medium pr-4">{message}</span>
        <button onClick={onClose} className="text-muted hover:text-text transition-colors">
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>,
    document.body
  );
};
