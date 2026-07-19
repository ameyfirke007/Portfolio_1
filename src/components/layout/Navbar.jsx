import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import { useActiveSection } from '../../hooks/useActiveSection';
import ThemeToggle from '../ui/ThemeToggle';
import Button from '../ui/Button';
import { FiMenu, FiX } from 'react-icons/fi';
import MobileMenu from './MobileMenu';

export default function Navbar({ theme, toggleTheme }) {
  const scrollY = useScrollPosition();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const sectionIds = ['hero', 'about', 'skills', 'projects', 'experience', 'education', 'contact'];
  const activeSection = useActiveSection(sectionIds);

  const navLinks = [
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Experience', href: '#experience', id: 'experience' },
    { name: 'Education', href: '#education', id: 'education' },
    { name: 'Contact', href: '#contact', id: 'contact' }
  ];

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    if (location.pathname !== '/') {
      navigate('/' + href);
    } else {
      const targetEl = document.querySelector(href);
      if (targetEl) {
        const offset = 80; // height of navbar
        const elementPosition = targetEl.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }
  };

  const isScrolled = scrollY > 20;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-45 transition-all duration-300 ${
          isScrolled
            ? 'bg-bg-primary/70 backdrop-blur-md border-b border-border-subtle py-3 shadow-md'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-6 md:px-8 flex items-center justify-between">
          {/* Logo / Monogram */}
          <Link
            to="/"
            onClick={(e) => {
              if (location.pathname === '/') {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className="group flex items-center gap-2.5 focus:outline-none"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-blue via-accent-purple to-accent-cyan flex items-center justify-center text-white font-mono font-bold text-lg shadow-md group-hover:scale-105 transition-transform duration-300">
              AF
            </div>
            <span className="font-bold tracking-tight text-lg hidden sm:block">
              amey<span className="text-accent-blue">.</span>firke
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1.5" role="navigation" aria-label="Main Navigation">
            {navLinks.map((link) => {
              const isActive = location.pathname === '/' && activeSection === link.id;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold tracking-wide transition-all relative focus:outline-none focus:ring-2 focus:ring-accent-blue/30 ${
                    isActive
                      ? 'text-accent-blue'
                      : 'text-text-secondary hover:text-text-primary hover:bg-surface-elevated/40'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-1 left-4 right-4 h-0.5 rounded-full bg-accent-blue" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Nav Right (Theme + Contact CTA) */}
          <div className="hidden md:flex items-center gap-4">
            <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
            <Button
              variant="secondary"
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="!py-2 !px-4 text-sm"
            >
              Let's connect
            </Button>
          </div>

          {/* Mobile Menu Actions */}
          <div className="flex md:hidden items-center gap-3">
            <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl border border-border-subtle bg-surface-elevated/40 hover:bg-surface-secondary text-text-secondary hover:text-text-primary focus:outline-none focus:ring-2 focus:ring-accent-blue/50 cursor-pointer"
              aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <FiX size={18} /> : <FiMenu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Panel */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        navLinks={navLinks}
        onNavClick={handleNavClick}
      />
    </>
  );
}
