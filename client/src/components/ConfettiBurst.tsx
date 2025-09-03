import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

interface ConfettiBurstProps {
  onComplete: () => void;
}

export function ConfettiBurst({ onComplete }: ConfettiBurstProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (prefersReducedMotion) {
      onComplete();
      return;
    }

    // Simple confetti animation using emoji
    const container = containerRef.current;
    if (!container) return;

    const confettiEmojis = ['🎉', '🎊', '✨', '🌟', '💫', '🎈'];
    const confettiElements: HTMLElement[] = [];

    for (let i = 0; i < 12; i++) {
      const confetti = document.createElement('div');
      confetti.textContent = confettiEmojis[Math.floor(Math.random() * confettiEmojis.length)];
      confetti.style.position = 'absolute';
      confetti.style.fontSize = '1.5rem';
      confetti.style.pointerEvents = 'none';
      confetti.style.left = '50%';
      confetti.style.top = '50%';
      confetti.style.transform = 'translate(-50%, -50%)';
      confetti.style.zIndex = '1000';
      
      // Random animation
      confetti.style.animation = `confetti-${i} 1.5s ease-out forwards`;
      
      // Add random keyframes
      const style = document.createElement('style');
      const angle = (360 / 12) * i;
      const distance = 100 + Math.random() * 50;
      
      style.textContent = `
        @keyframes confetti-${i} {
          0% {
            transform: translate(-50%, -50%) rotate(0deg) scale(0);
            opacity: 1;
          }
          50% {
            opacity: 1;
          }
          100% {
            transform: translate(-50%, -50%) 
                       translate(${Math.cos(angle * Math.PI / 180) * distance}px, 
                                ${Math.sin(angle * Math.PI / 180) * distance}px) 
                       rotate(${angle}deg) scale(1);
            opacity: 0;
          }
        }
      `;
      
      document.head.appendChild(style);
      container.appendChild(confetti);
      confettiElements.push(confetti);
      
      setTimeout(() => {
        document.head.removeChild(style);
      }, 1500);
    }

    const cleanup = setTimeout(() => {
      confettiElements.forEach(el => {
        if (el.parentNode) {
          el.parentNode.removeChild(el);
        }
      });
      onComplete();
    }, 1500);

    return () => {
      clearTimeout(cleanup);
      confettiElements.forEach(el => {
        if (el.parentNode) {
          el.parentNode.removeChild(el);
        }
      });
    };
  }, [onComplete]);

  return (
    <motion.div 
      ref={containerRef}
      className="absolute inset-0 pointer-events-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    />
  );
}
