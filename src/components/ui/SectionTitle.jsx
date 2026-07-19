import React from 'react';
import { motion } from 'framer-motion';

export default function SectionTitle({ title, subtitle, align = 'left', className = '' }) {
  const isCenter = align === 'center';

  return (
    <div className={`space-y-3 mb-10 md:mb-14 ${isCenter ? 'text-center mx-auto' : 'text-left'} ${className}`}>
      {subtitle && (
        <span className="font-mono text-xs md:text-sm font-semibold tracking-widest text-accent-blue uppercase block">
          {subtitle}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-text-primary">
        {title}
      </h2>
      <div className={`h-1 w-12 rounded-full bg-gradient-to-r from-accent-blue to-accent-purple ${isCenter ? 'mx-auto' : ''}`} />
    </div>
  );
}
