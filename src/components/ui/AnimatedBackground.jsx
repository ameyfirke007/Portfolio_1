import React from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export default function AnimatedBackground() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="fixed inset-0 -z-50 overflow-hidden pointer-events-none select-none">
      {/* Background surface base */}
      <div className="absolute inset-0 bg-bg-primary transition-colors duration-300" />

      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 grid-pattern opacity-[0.3] md:opacity-[0.4]" />

      {/* Ambient background glows */}
      {!shouldReduceMotion && (
        <div className="absolute inset-0">
          {/* Top Left Blue Glow */}
          <div className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] rounded-full bg-accent-blue/10 blur-[120px] mix-blend-screen animate-pulse-slow" />
          
          {/* Right Purple Glow */}
          <div className="absolute top-[30%] -right-[10%] w-[60%] h-[60%] rounded-full bg-accent-purple/10 blur-[130px] mix-blend-screen animate-float" />
          
          {/* Bottom Left Cyan Glow */}
          <div className="absolute -bottom-[10%] left-[20%] w-[55%] h-[55%] rounded-full bg-accent-cyan/8 blur-[110px] mix-blend-screen animate-float-delayed" />
        </div>
      )}

      {/* Noise Texture Overlay */}
      <div className="absolute inset-0 noise-overlay mix-blend-overlay" />
    </div>
  );
}
