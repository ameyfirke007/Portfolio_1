import React from 'react';
import { FiGithub, FiLinkedin, FiMail, FiPhone } from 'react-icons/fi';
import { portfolioData } from '../../data/portfolioData';

export default function SocialLinks({ className = '', iconSize = 20 }) {
  const { personalInfo } = portfolioData;

  const links = [
    {
      name: 'GitHub',
      url: personalInfo.github,
      icon: <FiGithub size={iconSize} />,
      label: 'Visit Amey Firke on GitHub',
      color: 'hover:text-text-primary hover:border-text-primary'
    },
    {
      name: 'LinkedIn',
      url: personalInfo.linkedin,
      icon: <FiLinkedin size={iconSize} />,
      label: 'Connect with Amey Firke on LinkedIn (Placeholder)',
      color: 'hover:text-accent-blue hover:border-accent-blue'
    },
    {
      name: 'Email',
      url: `mailto:${personalInfo.email}`,
      icon: <FiMail size={iconSize} />,
      label: 'Email Amey Firke',
      color: 'hover:text-accent-purple hover:border-accent-purple'
    },
    {
      name: 'Phone',
      url: `tel:${personalInfo.phone}`,
      icon: <FiPhone size={iconSize} />,
      label: 'Call Amey Firke',
      color: 'hover:text-accent-cyan hover:border-accent-cyan'
    }
  ];

  return (
    <div className={`flex items-center gap-4 ${className}`}>
      {links.map((link) => (
        <a
          key={link.name}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`p-2.5 rounded-xl border border-border-subtle bg-surface-elevated/40 text-text-secondary transition-all duration-300 relative group focus:outline-none focus:ring-2 focus:ring-accent-blue/50 hover:-translate-y-0.5 shadow-sm ${link.color}`}
          aria-label={link.label}
        >
          {link.icon}
          {/* Simple Tooltip */}
          <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1 text-[10px] font-semibold text-white bg-slate-900 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap shadow-md border border-white/5 z-20">
            {link.name}
          </span>
        </a>
      ))}
    </div>
  );
}
