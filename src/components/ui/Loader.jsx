import React from 'react';

export default function Loader({ className = '' }) {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div className="relative w-10 h-10">
        <div className="absolute inset-0 rounded-full border-4 border-accent-blue/20" />
        <div className="absolute inset-0 rounded-full border-4 border-t-accent-purple animate-spin" />
      </div>
    </div>
  );
}

export function LoadingSkeleton({ className = '' }) {
  return (
    <div className={`animate-pulse rounded-xl bg-surface-secondary/70 border border-border-subtle/50 ${className}`} />
  );
}
