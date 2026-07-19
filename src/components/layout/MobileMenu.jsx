import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../ui/Button';
import SocialLinks from '../ui/SocialLinks';

export default function MobileMenu({ isOpen, onClose, navLinks, onNavClick }) {
  // Prevent background scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const menuVariants = {
    closed: {
      opacity: 0,
      y: -20,
      transition: {
        staggerChildren: 0.05,
        staggerDirection: -1,
        when: 'afterChildren'
      }
    },
    open: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        damping: 25,
        stiffness: 150,
        staggerChildren: 0.07,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    closed: { opacity: 0, y: -10 },
    open: { opacity: 1, y: 0 }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial="closed"
          animate="open"
          exit="closed"
          variants={menuVariants}
          className="fixed inset-0 top-[65px] z-40 bg-bg-primary/95 backdrop-blur-xl border-t border-border-subtle md:hidden flex flex-col justify-between p-6 pb-12 select-none"
        >
          {/* Mobile navigation links */}
          <nav className="flex flex-col gap-3 py-6" role="navigation" aria-label="Mobile Navigation">
            {navLinks.map((link) => (
              <motion.a
                key={link.name}
                href={link.href}
                onClick={(e) => onNavClick(e, link.href)}
                variants={itemVariants}
                className="py-3 px-4 rounded-xl text-lg font-semibold tracking-wide text-text-secondary hover:text-text-primary hover:bg-surface-elevated transition-colors border border-transparent hover:border-border-subtle focus:outline-none focus:ring-2 focus:ring-accent-blue/30"
              >
                {link.name}
              </motion.a>
            ))}
          </nav>

          {/* Socials & Connect CTA at bottom */}
          <motion.div variants={itemVariants} className="space-y-6 pt-6 border-t border-border-subtle/60">
            <div className="space-y-2">
              <span className="text-xs font-mono tracking-widest text-text-muted uppercase block">
                Let's get in touch
              </span>
              <Button
                variant="primary"
                href="#contact"
                onClick={(e) => onNavClick(e, '#contact')}
                className="w-full"
              >
                Let's connect
              </Button>
            </div>
            <div className="flex justify-center">
              <SocialLinks iconSize={18} />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
