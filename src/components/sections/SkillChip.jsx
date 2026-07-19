import React from 'react';

export default function SkillChip({ name, level }) {
  return (
    <div className="flex flex-col gap-1 px-3.5 py-2.5 rounded-xl border border-border-subtle bg-surface-elevated/30 hover:bg-surface-elevated/70 transition-all select-none group">
      <span className="text-xs md:text-sm font-semibold text-text-primary group-hover:text-accent-blue transition-colors">
        {name}
      </span>
      <span className="text-[10px] md:text-[11px] font-mono text-text-muted">
        {level}
      </span>
    </div>
  );
}
