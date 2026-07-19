import React from 'react';
import { motion } from 'framer-motion';

export default function GlassCard({
  children,
  className = '',
  hover = true,
  onClick,
  ...props
}) {
  const Component = onClick ? motion.button : motion.div;

  return (
    <Component
      onClick={onClick}
      className={`glass-panel premium-card rounded-2xl p-6 md:p-8 text-left focus:outline-none focus:ring-2 focus:ring-accent-blue/50 ${
        hover ? 'hover:-translate-y-1 hover:shadow-lg hover:shadow-accent-blue/5' : ''
      } ${className}`}
      whileHover={hover && !onClick ? { y: -4 } : undefined}
      whileTap={onClick ? { scale: 0.98 } : undefined}
      {...props}
    >
      {children}
    </Component>
  );
}
