import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, RotateCcw } from 'lucide-react';

interface Viewer360ModalProps {
  isOpen: boolean;
  onClose: () => void;
  imageUrl: string;
}

export const Viewer360Modal: React.FC<Viewer360ModalProps> = ({ isOpen, onClose, imageUrl }) => {
  const [rotation, setRotation] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const startX = useRef(0);
  const lastRotation = useRef(0);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setRotation(0);
      lastRotation.current = 0;
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true);
    startX.current = e.clientX;
  };

  const handlePointerUp = () => {
    setIsDragging(false);
    lastRotation.current = rotation;
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return;
    const deltaX = e.clientX - startX.current;
    // Scale the rotation based on drag distance
    const newRotation = lastRotation.current + deltaX * 0.5;
    setRotation(newRotation);
  };

  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-bg/95 backdrop-blur-xl">
      <button 
        onClick={onClose}
        className="absolute top-8 right-8 p-3 rounded-full bg-surface border border-border text-text hover:text-primary transition-colors hover:shadow-glow-cyan z-50 pointer-events-auto"
      >
        <X size={24} />
      </button>

      <div className="absolute top-12 left-1/2 -translate-x-1/2 flex items-center gap-2 text-primary font-mono tracking-widest text-sm z-10 animate-pulse pointer-events-none">
        <RotateCcw size={16} />
        <span>CLICK AND DRAG TO ROTATE</span>
      </div>

      <div 
        className="relative w-full h-full flex items-center justify-center cursor-ew-resize select-none touch-none"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerUp}
      >
        {/* Glow behind */}
        <div className="absolute w-[40vw] h-[40vw] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />
        
        <div 
          className="relative w-[80vw] sm:w-[50vw] max-w-[800px] aspect-[4/5] "
          style={{ 
            transform: `perspective(1500px) rotateY(${rotation}deg)`,
            transition: isDragging ? 'none' : 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)',
            transformStyle: 'preserve-3d'
          }}
        >
          <img 
            src={imageUrl} 
            alt="360 view"
            className="w-full h-full object-contain pointer-events-none drop-shadow-[0_0_50px_rgba(83,221,252,0.3)] mix-blend-screen"
            draggable={false}
          />
        </div>
      </div>
    </div>,
    document.body
  );
};
