import React from 'react';

export default function Badge({ children, variant = 'info', className = '' }) {
  const baseStyles = 'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wide border';

  const variants = {
    info: 'bg-accent-blue/10 border-accent-blue/20 text-accent-blue',
    purple: 'bg-accent-purple/10 border-accent-purple/20 text-accent-purple',
    cyan: 'bg-accent-cyan/10 border-accent-cyan/20 text-accent-cyan',
    success: 'bg-accent-success/10 border-accent-success/20 text-accent-success',
    warning: 'bg-accent-warning/10 border-accent-warning/20 text-accent-warning',
    error: 'bg-accent-error/10 border-accent-error/20 text-accent-error',
    neutral: 'bg-surface-secondary/80 border-border-subtle text-text-secondary'
  };

  return (
    <span className={`${baseStyles} ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}
