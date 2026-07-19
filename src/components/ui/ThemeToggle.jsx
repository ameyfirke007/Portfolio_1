import React from 'react';
import { FiSun, FiMoon } from 'react-icons/fi';
import { motion } from 'framer-motion';

export default function ThemeToggle({ theme, toggleTheme }) {
  return (
    <motion.button
      onClick={toggleTheme}
      className="p-2.5 rounded-xl border border-border-subtle bg-surface-elevated/40 hover:bg-surface-secondary text-text-secondary hover:text-text-primary transition-colors cursor-pointer relative overflow-hidden focus:outline-none focus:ring-2 focus:ring-accent-blue/50"
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
      whileTap={{ scale: 0.95 }}
    >
      <motion.div
        initial={{ y: theme === 'dark' ? 0 : -30, opacity: theme === 'dark' ? 1 : 0 }}
        animate={{ y: theme === 'dark' ? 0 : -30, opacity: theme === 'dark' ? 1 : 0 }}
        transition={{ duration: 0.2 }}
        className="flex items-center justify-center"
      >
        <FiMoon size={18} />
      </motion.div>
      <motion.div
        initial={{ y: theme === 'light' ? 0 : 30, opacity: theme === 'light' ? 1 : 0 }}
        animate={{ y: theme === 'light' ? 0 : 30, opacity: theme === 'light' ? 1 : 0 }}
        transition={{ duration: 0.2 }}
        className="absolute inset-0 flex items-center justify-center"
      >
        <FiSun size={18} />
      </motion.div>
    </motion.button>
  );
}
