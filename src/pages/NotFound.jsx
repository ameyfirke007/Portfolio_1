import React from 'react';
import { FiHome, FiAlertCircle } from 'react-icons/fi';
import Button from '../components/ui/Button';

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center space-y-6 px-6 text-center select-none">
      
      {/* Visual icon representation */}
      <div className="w-20 h-20 rounded-3xl bg-accent-error/10 border border-accent-error/20 flex items-center justify-center text-accent-error relative">
        <FiAlertCircle size={36} />
        <div className="absolute inset-0 rounded-3xl border border-accent-error/30 animate-ping opacity-25 pointer-events-none" />
      </div>

      <div className="space-y-2">
        <h1 className="text-4xl font-extrabold tracking-tight text-text-primary">404 — Page Not Found</h1>
        <p className="text-sm md:text-base text-text-secondary max-w-md mx-auto">
          The link you followed may be broken, or the page has been migrated. Please return to the developer portal dashboard.
        </p>
      </div>

      <div className="pt-2">
        <Button variant="primary" to="/" iconLeft={<FiHome size={16} />}>
          Back to Home
        </Button>
      </div>
    </div>
  );
}
