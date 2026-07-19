import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiChevronUp, FiHeart } from 'react-icons/fi';
import { portfolioData } from '../../data/portfolioData';
import SocialLinks from '../ui/SocialLinks';

export default function Footer() {
  const { personalInfo } = portfolioData;
  const currentYear = new Date().getFullYear();
  const location = useLocation();

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (e, href) => {
    if (location.pathname !== '/') return; // Proceed to standard navigation link
    e.preventDefault();
    const targetEl = document.querySelector(href);
    if (targetEl) {
      const offset = 80;
      const elementPosition = targetEl.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <footer className="w-full bg-[#05080c] border-t border-border-subtle relative overflow-hidden select-none">
      {/* Subtle Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[60%] h-[150px] rounded-full bg-accent-blue/5 blur-[80px] pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-6 md:px-8 py-12 md:py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
          
          {/* Logo & Description */}
          <div className="col-span-1 md:col-span-5 space-y-4">
            <Link to="/" onClick={handleScrollToTop} className="flex items-center gap-2.5 focus:outline-none w-max">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent-blue via-accent-purple to-accent-cyan flex items-center justify-center text-white font-mono font-bold text-sm shadow-md">
                AF
              </div>
              <span className="font-bold tracking-tight text-base text-text-primary">
                amey<span className="text-accent-blue">.</span>firke
              </span>
            </Link>
            <p className="text-sm text-text-secondary leading-relaxed max-w-sm">
              Product-minded Software Developer building end-to-end applications using MERN stacks, Java Spring Boot, and modern client architectures.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-span-1 md:col-span-4 space-y-4">
            <h4 className="text-xs font-mono tracking-widest text-text-muted uppercase">Navigation</h4>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <a href="#about" onClick={(e) => handleNavClick(e, '#about')} className="text-text-secondary hover:text-accent-blue transition-colors w-max py-0.5">About</a>
              <a href="#skills" onClick={(e) => handleNavClick(e, '#skills')} className="text-text-secondary hover:text-accent-blue transition-colors w-max py-0.5">Skills</a>
              <a href="#projects" onClick={(e) => handleNavClick(e, '#projects')} className="text-text-secondary hover:text-accent-blue transition-colors w-max py-0.5">Projects</a>
              <a href="#experience" onClick={(e) => handleNavClick(e, '#experience')} className="text-text-secondary hover:text-accent-blue transition-colors w-max py-0.5">Experience</a>
              <a href="#education" onClick={(e) => handleNavClick(e, '#education')} className="text-text-secondary hover:text-accent-blue transition-colors w-max py-0.5">Education</a>
              <a href="#contact" onClick={(e) => handleNavClick(e, '#contact')} className="text-text-secondary hover:text-accent-blue transition-colors w-max py-0.5">Contact</a>
            </div>
          </div>

          {/* Contact Links & CTA */}
          <div className="col-span-1 md:col-span-3 space-y-4">
            <h4 className="text-xs font-mono tracking-widest text-text-muted uppercase">Social Hub</h4>
            <div className="flex flex-col gap-3">
              <SocialLinks iconSize={16} />
              <a
                href={`mailto:${personalInfo.email}`}
                className="text-xs text-text-secondary hover:text-text-primary transition-colors font-mono"
              >
                {personalInfo.email}
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-border-subtle/50 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-text-muted">
          <div className="flex items-center gap-1.5">
            <span>&copy; {currentYear} Amey Firke. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-1.5">
            <span>Built with</span>
            <FiHeart className="text-accent-error animate-pulse" size={11} />
            <span>using React & Tailwind</span>
          </div>

          <button
            onClick={handleScrollToTop}
            className="flex items-center gap-1.5 py-1.5 px-3 rounded-lg border border-border-subtle bg-surface-elevated/40 hover:bg-surface-secondary text-text-secondary hover:text-text-primary transition-all duration-300 focus:outline-none focus:ring-1 focus:ring-accent-blue/30 cursor-pointer text-[11px]"
            aria-label="Back to top"
          >
            Back to top <FiChevronUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
