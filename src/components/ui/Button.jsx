import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Button({
  children,
  to,
  href,
  onClick,
  variant = 'primary', // 'primary' | 'secondary' | 'ghost' | 'icon'
  className = '',
  iconRight,
  iconLeft,
  disabled = false,
  loading = false,
  download,
  ariaLabel,
  ...props
}) {
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-xl transition-all duration-300 relative focus:outline-none focus:ring-2 focus:ring-accent-blue/50 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    primary: 'bg-gradient-to-r from-accent-blue via-accent-purple to-accent-cyan text-white shadow-md shadow-accent-blue/15 hover:shadow-accent-purple/20 hover:brightness-110 active:scale-[0.98] py-3 px-6 text-sm md:text-base font-semibold',
    secondary: 'bg-surface-elevated/80 text-text-primary border border-border-subtle hover:bg-surface-secondary hover:border-text-muted/30 py-3 px-6 text-sm md:text-base',
    ghost: 'text-text-secondary hover:text-text-primary hover:bg-surface-elevated/40 py-2.5 px-4 text-sm',
    icon: 'p-2.5 rounded-xl border border-border-subtle bg-surface-elevated/40 text-text-secondary hover:text-text-primary hover:bg-surface-secondary'
  };

  const content = (
    <>
      {loading ? (
        <span className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
      ) : (
        iconLeft && <span className="mr-2 inline-flex items-center">{iconLeft}</span>
      )}
      <span>{children}</span>
      {!loading && iconRight && <span className="ml-2 inline-flex items-center">{iconRight}</span>}
    </>
  );

  const buttonClasses = `${baseStyles} ${variants[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={buttonClasses} aria-label={ariaLabel} {...props}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        download={download}
        className={buttonClasses}
        aria-label={ariaLabel}
        {...props}
      >
        {content}
      </a>
    );
  }

  return (
    <motion.button
      onClick={onClick}
      disabled={disabled || loading}
      className={buttonClasses}
      aria-label={ariaLabel}
      whileTap={{ scale: 0.98 }}
      {...props}
    >
      {content}
    </motion.button>
  );
}
