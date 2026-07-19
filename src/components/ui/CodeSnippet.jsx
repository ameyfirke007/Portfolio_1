import React, { useState } from 'react';
import { FiCopy, FiCheck } from 'react-icons/fi';

export default function CodeSnippet({ code, language = 'bash', fileName = 'terminal.sh' }) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full rounded-xl border border-border-subtle bg-[#0c0f16] overflow-hidden text-left shadow-2xl font-mono text-xs md:text-sm">
      {/* Terminal Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-[#0f131c] border-b border-border-subtle/60 select-none">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-accent-error/80" />
          <div className="w-3 h-3 rounded-full bg-accent-warning/80" />
          <div className="w-3 h-3 rounded-full bg-accent-success/80" />
          <span className="ml-2 text-text-muted text-xs font-semibold">{fileName}</span>
        </div>
        <button
          onClick={copyToClipboard}
          className="p-1 rounded text-text-muted hover:text-text-primary hover:bg-surface-secondary/80 transition-colors focus:outline-none focus:ring-1 focus:ring-accent-blue/30 cursor-pointer"
          aria-label="Copy code snippet"
        >
          {copied ? <FiCheck size={14} className="text-accent-success" /> : <FiCopy size={14} />}
        </button>
      </div>

      {/* Terminal Content */}
      <div className="p-4 overflow-x-auto text-text-secondary whitespace-pre-wrap leading-relaxed select-text">
        <span className="text-accent-purple select-none mr-2">$</span>
        {code}
      </div>
    </div>
  );
}
