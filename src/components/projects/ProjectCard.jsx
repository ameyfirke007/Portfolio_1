import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink, FiArrowRight, FiBookOpen } from 'react-icons/fi';
import GlassCard from '../ui/GlassCard';
import Badge from '../ui/Badge';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export default function ProjectCard({ project, layout = 'standard' }) {
  const { id, title, subtitle, tags, category, github, live, status, summary, imageGlow } = project;
  const shouldReduceMotion = useReducedMotion();
  const [imageLoaded, setImageLoaded] = useState(true); // Always true since we render interactive SVGs

  const isFeatured = layout === 'featured';

  // SVG abstract design mockups based on project ID
  const renderProjectMockup = () => {
    if (id === 'bookbridge') {
      return (
        <svg className="w-full h-full" viewBox="0 0 400 220" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="220" fill="#0b0f17" />
          <defs>
            <linearGradient id="bbGlow" x1="0" y1="0" x2="400" y2="220" gradientUnits="userSpaceOnUse">
              <stop stopColor="#3b82f6" stopOpacity="0.15" />
              <stop offset="0.5" stopColor="#8b5cf6" stopOpacity="0.15" />
              <stop offset="1" stopColor="#06b6d4" stopOpacity="0.05" />
            </linearGradient>
          </defs>
          <rect width="400" height="220" fill="url(#bbGlow)" />
          {/* Simulated search bar */}
          <rect x="40" y="30" width="320" height="28" rx="8" fill="#141b29" stroke="#2a354f" strokeWidth="1" />
          <circle cx="56" cy="44" r="5" fill="#3b82f6" />
          <rect x="72" y="41" width="120" height="6" rx="3" fill="#a7b0c0" opacity="0.5" />
          {/* Marketplace Grid mockups */}
          <rect x="40" y="78" width="95" height="110" rx="8" fill="#101521" stroke="#222b3d" strokeWidth="1" />
          <rect x="152" y="78" width="95" height="110" rx="8" fill="#101521" stroke="#222b3d" strokeWidth="1" />
          <rect x="265" y="78" width="95" height="110" rx="8" fill="#101521" stroke="#222b3d" strokeWidth="1" />
          {/* Inside grid content */}
          <rect x="52" y="90" width="71" height="50" rx="4" fill="#1d263b" />
          <rect x="164" y="90" width="71" height="50" rx="4" fill="#1d263b" />
          <rect x="277" y="90" width="71" height="50" rx="4" fill="#1d263b" />
          
          <rect x="52" y="152" width="60" height="6" rx="3" fill="#f5f7fb" />
          <rect x="164" y="152" width="60" height="6" rx="3" fill="#f5f7fb" />
          <rect x="277" y="152" width="60" height="6" rx="3" fill="#f5f7fb" />
          
          <rect x="52" y="166" width="40" height="5" rx="2" fill="#3b82f6" />
          <rect x="164" y="166" width="40" height="5" rx="2" fill="#8b5cf6" />
          <rect x="277" y="166" width="40" height="5" rx="2" fill="#06b6d4" />
        </svg>
      );
    }
    
    if (id === 'naysetu') {
      return (
        <svg className="w-full h-full" viewBox="0 0 400 220" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="220" fill="#0b0f17" />
          <defs>
            <linearGradient id="nsGlow" x1="0" y1="0" x2="400" y2="220" gradientUnits="userSpaceOnUse">
              <stop stopColor="#06b6d4" stopOpacity="0.15" />
              <stop offset="0.5" stopColor="#3b82f6" stopOpacity="0.15" />
              <stop offset="1" stopColor="#8b5cf6" stopOpacity="0.05" />
            </linearGradient>
          </defs>
          <rect width="400" height="220" fill="url(#nsGlow)" />
          {/* Simulated Mobile Device Frame */}
          <rect x="145" y="20" width="110" height="180" rx="16" fill="#101521" stroke="#2d3748" strokeWidth="2" />
          <rect x="155" y="32" width="90" height="156" rx="10" fill="#080b12" />
          {/* Header notch */}
          <rect x="185" y="24" width="30" height="4" rx="2" fill="#2d3748" />
          {/* Content inside mobile screen */}
          <rect x="162" y="44" width="76" height="30" rx="6" fill="#141b29" stroke="#3b82f6" strokeWidth="0.5" />
          <circle cx="174" cy="59" r="6" fill="#3b82f6" opacity="0.3" />
          <rect x="186" y="55" width="44" height="4" rx="2" fill="#a7b0c0" />
          <rect x="186" y="63" width="30" height="3" rx="1.5" fill="#a7b0c0" opacity="0.5" />
          
          <rect x="162" y="82" width="76" height="42" rx="6" fill="#141b29" stroke="#8b5cf6" strokeWidth="0.5" />
          <rect x="168" y="90" width="64" height="4" rx="2" fill="#8b5cf6" />
          <rect x="168" y="98" width="50" height="3" rx="1.5" fill="#a7b0c0" />
          <rect x="168" y="106" width="58" height="3" rx="1.5" fill="#a7b0c0" />
          <rect x="168" y="114" width="30" height="3" rx="1.5" fill="#a7b0c0" />

          {/* Emergency button */}
          <rect x="175" y="146" width="50" height="18" rx="9" fill="#ef4444" />
          <rect x="185" y="153" width="30" height="4" rx="2" fill="#ffffff" />
        </svg>
      );
    }

    if (id === 'rizzchat') {
      return (
        <svg className="w-full h-full" viewBox="0 0 400 220" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="220" fill="#0b0f17" />
          <defs>
            <linearGradient id="rcGlow" x1="0" y1="0" x2="400" y2="220" gradientUnits="userSpaceOnUse">
              <stop stopColor="#ec4899" stopOpacity="0.15" />
              <stop offset="0.5" stopColor="#8b5cf6" stopOpacity="0.15" />
              <stop offset="1" stopColor="#3b82f6" stopOpacity="0.05" />
            </linearGradient>
          </defs>
          <rect width="400" height="220" fill="url(#rcGlow)" />
          
          {/* Main App Container */}
          <rect x="20" y="20" width="360" height="180" rx="10" fill="#0e131f" stroke="#252f48" strokeWidth="1" />
          
          {/* Sidebar (Servers list) */}
          <rect x="20" y="20" width="45" height="180" rx="10" fill="#090d16" />
          <line x1="65" y1="20" x2="65" y2="200" stroke="#252f48" strokeWidth="1" />
          
          {/* Mock Server Badges */}
          <circle cx="42" cy="45" r="14" fill="#ec4899" fillOpacity="0.2" stroke="#ec4899" strokeWidth="1" />
          <rect x="36" y="42" width="12" height="6" rx="2" fill="#ec4899" />
          <circle cx="42" cy="85" r="14" fill="#8b5cf6" fillOpacity="0.2" stroke="#8b5cf6" strokeWidth="1" />
          <circle cx="42" cy="125" r="14" fill="#1e293b" stroke="#334155" strokeWidth="1" />
          <circle cx="42" cy="165" r="14" fill="#1e293b" stroke="#334155" strokeWidth="1" />
          
          {/* Chat Header */}
          <rect x="66" y="21" width="313" height="30" fill="#0c101a" />
          <line x1="66" y1="51" x2="379" y2="51" stroke="#202a40" strokeWidth="1" />
          <rect x="85" y="32" width="80" height="8" rx="4" fill="#a7b0c0" opacity="0.6" />
          <circle cx="78" cy="36" r="3" fill="#10b981" /> {/* Online dot */}

          {/* Chat Messages */}
          {/* Message 1 */}
          <circle cx="85" cy="75" r="10" fill="#3b82f6" fillOpacity="0.3" />
          <rect x="105" y="68" width="120" height="6" rx="3" fill="#f5f7fb" />
          <rect x="105" y="80" width="160" height="5" rx="2.5" fill="#a7b0c0" opacity="0.5" />

          {/* Message 2 (with image snap preview) */}
          <circle cx="85" cy="115" r="10" fill="#ec4899" fillOpacity="0.3" />
          <rect x="105" y="108" width="90" height="6" rx="3" fill="#f5f7fb" />
          <rect x="105" y="120" width="130" height="40" rx="6" fill="#1b2336" stroke="#ec4899" strokeWidth="0.5" strokeOpacity="0.4" />
          <circle cx="170" cy="140" r="10" fill="#ec4899" fillOpacity="0.1" />

          {/* Chat input box */}
          <rect x="75" y="170" width="295" height="22" rx="6" fill="#090d16" stroke="#252f48" strokeWidth="1" />
          <rect x="88" y="178" width="100" height="6" rx="3" fill="#a7b0c0" opacity="0.4" />
          <circle cx="352" cy="181" r="5" fill="#8b5cf6" />
        </svg>
      );
    }

    if (id === 'vbs') {
      return (
        <svg className="w-full h-full" viewBox="0 0 400 220" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="220" fill="#0b0f17" />
          <defs>
            <linearGradient id="vbsGlow" x1="0" y1="0" x2="400" y2="220" gradientUnits="userSpaceOnUse">
              <stop stopColor="#10b981" stopOpacity="0.15" />
              <stop offset="0.5" stopColor="#06b6d4" stopOpacity="0.15" />
              <stop offset="1" stopColor="#3b82f6" stopOpacity="0.05" />
            </linearGradient>
            <linearGradient id="cardGrad" x1="40" y1="60" x2="220" y2="170" gradientUnits="userSpaceOnUse">
              <stop stopColor="#059669" />
              <stop offset="0.5" stopColor="#0d9488" />
              <stop offset="1" stopColor="#0284c7" />
            </linearGradient>
          </defs>
          <rect width="400" height="220" fill="url(#vbsGlow)" />

          {/* Credit Card Graphic */}
          <rect x="40" y="50" width="200" height="120" rx="12" fill="url(#cardGrad)" stroke="#10b981" strokeWidth="1" strokeOpacity="0.3" />
          {/* Card Chip */}
          <rect x="60" y="75" width="28" height="20" rx="4" fill="#fbbf24" fillOpacity="0.8" />
          <line x1="60" y1="85" x2="88" y2="85" stroke="#78350f" strokeWidth="1" />
          <line x1="74" y1="75" x2="74" y2="95" stroke="#78350f" strokeWidth="1" />
          {/* Card details placeholder */}
          <rect x="60" y="115" width="120" height="6" rx="3" fill="#ffffff" opacity="0.9" />
          <rect x="60" y="127" width="80" height="5" rx="2.5" fill="#f5f7fb" opacity="0.6" />
          <rect x="60" y="145" width="70" height="8" rx="4" fill="#ffffff" opacity="0.9" />
          {/* Card Logo (mock Visa circles) */}
          <circle cx="205" cy="145" r="10" fill="#f5f7fb" opacity="0.3" />
          <circle cx="215" cy="145" r="10" fill="#f5f7fb" opacity="0.2" />

          {/* Right Dashboard panel */}
          <rect x="260" y="50" width="100" height="120" rx="10" fill="#101521" stroke="#222b3d" strokeWidth="1" />
          <rect x="272" y="65" width="76" height="8" rx="4" fill="#a7b0c0" opacity="0.5" />
          {/* Balance display */}
          <rect x="272" y="82" width="60" height="12" rx="4" fill="#f5f7fb" />
          
          {/* Transaction indicators */}
          <rect x="272" y="110" width="76" height="16" rx="4" fill="#064e3b" fillOpacity="0.4" />
          <path d="M280 118L284 122L290 114" stroke="#10b981" strokeWidth="1.5" strokeLinecap="round" />
          <rect x="296" y="116" width="40" height="4" rx="2" fill="#10b981" />

          <rect x="272" y="134" width="76" height="16" rx="4" fill="#064e3b" fillOpacity="0.4" />
          <path d="M280 142L284 146L290 138" stroke="#10b981" strokeWidth="1.5" strokeLinecap="round" />
          <rect x="296" y="140" width="30" height="4" rx="2" fill="#10b981" />
        </svg>
      );
    }

    // Default abstract visualization
    return (
      <svg className="w-full h-full" viewBox="0 0 400 220" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="220" fill="#0b0f17" />
        <defs>
          <linearGradient id="defGlow" x1="0" y1="0" x2="400" y2="220" gradientUnits="userSpaceOnUse">
            <stop stopColor="#8b5cf6" stopOpacity="0.15" />
            <stop offset="1" stopColor="#06b6d4" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <rect width="400" height="220" fill="url(#defGlow)" />
        {/* Abstract lines and circles */}
        <circle cx="200" cy="110" r="50" fill="none" stroke="#222b3d" strokeWidth="1" />
        <circle cx="200" cy="110" r="70" fill="none" stroke="#222b3d" strokeWidth="0.5" />
        <line x1="80" y1="110" x2="320" y2="110" stroke="#222b3d" strokeWidth="1" />
        <line x1="200" y1="30" x2="200" y2="190" stroke="#222b3d" strokeWidth="1" />
        {/* Small nodes */}
        <circle cx="200" cy="110" r="8" fill="#8b5cf6" />
        <circle cx="200" cy="60" r="4" fill="#06b6d4" />
        <circle cx="250" cy="110" r="4" fill="#3b82f6" />
        <circle cx="200" cy="160" r="4" fill="#a7b0c0" />
        <circle cx="150" cy="110" r="4" fill="#a7b0c0" />
      </svg>
    );
  };

  return (
    <GlassCard
      hover={true}
      className={`h-full flex flex-col justify-between overflow-hidden !p-0 ${
        isFeatured ? 'md:grid md:grid-cols-12 md:items-stretch' : ''
      }`}
    >
      {/* Project Image/Visual area */}
      <div className={`relative overflow-hidden group select-none border-b border-border-subtle/50 ${
        isFeatured ? 'md:col-span-6 md:border-b-0 md:border-r' : 'w-full'
      }`}>
        <motion.div
          whileHover={shouldReduceMotion ? {} : { scale: 1.03 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="w-full h-full min-h-[200px]"
        >
          {renderProjectMockup()}
        </motion.div>
        
        {/* Overlay gradient glow */}
        <div className={`absolute inset-0 bg-gradient-to-t ${imageGlow} opacity-30 pointer-events-none`} />

        {/* Dynamic Status Tag */}
        <div className="absolute top-4 left-4 z-10">
          <Badge variant={status === 'Production Ready' ? 'success' : 'neutral'} className="shadow-lg backdrop-blur-md">
            {status}
          </Badge>
        </div>
      </div>

      {/* Project Details Content Area */}
      <div className={`p-6 md:p-8 flex flex-col justify-between ${
        isFeatured ? 'md:col-span-6' : 'flex-1'
      }`}>
        <div className="space-y-4">
          <div className="space-y-1">
            <span className="font-mono text-xs text-accent-blue font-semibold tracking-wider">{category}</span>
            <h3 className="text-xl md:text-2xl font-bold tracking-tight text-text-primary group-hover:text-accent-blue transition-colors">
              {title}
            </h3>
            <span className="text-xs text-text-muted italic block">{subtitle}</span>
          </div>

          <p className="text-sm md:text-base text-text-secondary leading-relaxed">
            {summary}
          </p>

          {/* Tech tags */}
          <div className="flex flex-wrap gap-1.5 pt-2">
            {tags.map((tag) => (
              <span key={tag} className="px-2 py-0.5 rounded-lg border border-border-subtle bg-surface-secondary text-[10px] md:text-xs font-mono text-text-secondary">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between gap-4 mt-8 pt-4 border-t border-border-subtle/40 select-none">
          <div className="flex items-center gap-3">
            {github && github !== '#' && (
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg border border-border-subtle hover:bg-surface-secondary text-text-secondary hover:text-text-primary transition-colors focus:outline-none focus:ring-1 focus:ring-accent-blue/30 cursor-pointer"
                aria-label={`View ${title} source code on GitHub`}
              >
                <FiGithub size={16} />
              </a>
            )}
            {live && live !== '#' && (
              <a
                href={live}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg border border-border-subtle hover:bg-surface-secondary text-text-secondary hover:text-text-primary transition-colors focus:outline-none focus:ring-1 focus:ring-accent-blue/30 cursor-pointer"
                aria-label={`Visit ${title} live demo website`}
              >
                <FiExternalLink size={16} />
              </a>
            )}
          </div>

          <Link
            to={`/projects/${id}`}
            className="flex items-center gap-1 text-xs md:text-sm font-semibold text-accent-blue hover:text-accent-purple transition-all duration-300 group cursor-pointer"
          >
            <span>Case Study</span>
            <FiArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </GlassCard>
  );
}
