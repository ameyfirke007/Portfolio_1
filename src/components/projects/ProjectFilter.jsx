import React from 'react';
import { motion } from 'framer-motion';

export default function ProjectFilter({ categories, activeCategory, onCategoryChange }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2 mb-10 md:mb-14 select-none">
      {categories.map((category) => {
        const isActive = activeCategory === category;
        return (
          <button
            key={category}
            onClick={() => onCategoryChange(category)}
            className={`px-4 py-2 text-xs md:text-sm font-semibold rounded-xl border transition-all duration-300 relative focus:outline-none focus:ring-2 focus:ring-accent-blue/30 cursor-pointer ${
              isActive
                ? 'border-accent-blue/40 text-white'
                : 'border-border-subtle bg-surface-elevated/40 text-text-secondary hover:text-text-primary hover:bg-surface-secondary'
            }`}
          >
            {/* Background animated capsule for active item */}
            {isActive && (
              <motion.span
                layoutId="activeFilter"
                className="absolute inset-0 rounded-xl bg-gradient-to-r from-accent-blue to-accent-purple -z-10 opacity-90 shadow-md"
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              />
            )}
            {category}
          </button>
        );
      })}
    </div>
  );
}
