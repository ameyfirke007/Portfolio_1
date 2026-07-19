import React from 'react';
import { motion } from 'framer-motion';

export default function ProgressBar({ label, percentage, proficiency, className = '' }) {
  return (
    <div className={`space-y-1.5 ${className}`}>
      <div className="flex justify-between text-xs md:text-sm font-medium">
        <span className="text-text-primary font-mono">{label}</span>
        <span className="text-text-muted">{proficiency}</span>
      </div>
      <div className="h-2 w-full rounded-full bg-surface-secondary overflow-hidden border border-border-subtle/50">
        <motion.div
          className="h-full bg-gradient-to-r from-accent-blue via-accent-purple to-accent-cyan rounded-full"
          initial={{ width: 0 }}
          whileInView={{ width: `${percentage}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}
