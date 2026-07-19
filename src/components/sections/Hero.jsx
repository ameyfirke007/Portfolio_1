import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { FiArrowRight, FiDownload, FiCode, FiFolder } from 'react-icons/fi';
import { portfolioData } from '../../data/portfolioData';
import Button from '../ui/Button';
import SocialLinks from '../ui/SocialLinks';
import Badge from '../ui/Badge';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export default function Hero() {
  const { personalInfo } = portfolioData;
  const shouldReduceMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState('js');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 25 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', damping: 25, stiffness: 100 } }
  };

  const codeSnippets = {
    js: `// MERN Stack Controller
const bookController = {
  getBooks: async (req, res) => {
    try {
      const books = await Book.find({ available: true });
      res.status(200).json(books);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
};`,
    java: `// Spring Boot REST Controller
@RestController
@RequestMapping("/api/books")
public class BookController {
    @Autowired
    private BookService bookService;
    
    @GetMapping("/active")
    public ResponseEntity<List<Book>> getActive() {
        return ResponseEntity.ok(bookService.findActive());
    }
}`
  };

  const handleScrollToProjects = (e) => {
    e.preventDefault();
    const target = document.querySelector('#projects');
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  const handleScrollToContact = (e) => {
    e.preventDefault();
    const target = document.querySelector('#contact');
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="hero" className="min-h-screen relative flex items-center justify-center pt-24 pb-16 overflow-hidden">
      
      {/* Light decorative radial glow in background */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none flex items-center justify-center">
        <div className="w-[100%] md:w-[70%] aspect-square rounded-full bg-accent-blue/5 blur-[120px] absolute" />
      </div>

      <div className="max-w-[1280px] w-full mx-auto px-6 md:px-8 z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column (Main Text & CTAs) */}
        <motion.div
          className="lg:col-span-7 space-y-6 md:space-y-8 text-left"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Availability Badge */}
          <motion.div variants={itemVariants}>
            <Badge variant="info" className="!px-3.5 !py-1.5 text-xs font-semibold select-none">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-success animate-pulse mr-1" />
              {personalInfo.availability}
            </Badge>
          </motion.div>

          {/* Heading Title */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-tight leading-[1.1] text-text-primary"
          >
            I build thoughtful, <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-blue via-accent-purple to-accent-cyan text-glow">
              end-to-end applications
            </span> <br />
            with code.
          </motion.h1>

          {/* Typewriter text line */}
          <motion.div
            variants={itemVariants}
            className="text-lg md:text-xl font-mono text-text-secondary h-[30px] flex items-center select-none"
          >
            <span className="text-accent-blue mr-2">&gt;</span>
            {shouldReduceMotion ? (
              <span>Full-Stack Java & MERN Developer</span>
            ) : (
              <TypeAnimation
                sequence={[
                  'Full-Stack Developer',
                  2000,
                  'MERN-Stack Builder',
                  2000,
                  'Java Spring Boot Engineer',
                  2000,
                  'UI/UX Enthusiast',
                  2000,
                  'Problem Solver',
                  2000
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
              />
            )}
          </motion.div>

          {/* Introduction Paragraph */}
          <motion.p
            variants={itemVariants}
            className="text-base md:text-lg text-text-secondary leading-relaxed max-w-xl"
          >
            Information Technology Engineering student at Terna Engineering College. Focused on building robust, high-performance web systems and wireframing intuitive digital solutions. Proficient in MERN stacks and Java/Spring ecosystems.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center gap-4"
          >
            <Button
              variant="primary"
              href="#projects"
              onClick={handleScrollToProjects}
              iconRight={<FiArrowRight size={16} />}
            >
              View my work
            </Button>
            <Button
              variant="secondary"
              href="#contact"
              onClick={handleScrollToContact}
            >
              Let's connect
            </Button>
            <Button
              variant="ghost"
              href={personalInfo.resumePath}
              download="Amey_Firke_Resume.pdf"
              iconLeft={<FiDownload size={15} />}
              className="text-text-secondary hover:text-text-primary font-mono text-xs font-semibold"
            >
              Resume PDF
            </Button>
          </motion.div>

          {/* Social Links */}
          <motion.div variants={itemVariants} className="pt-4 border-t border-border-subtle/40 max-w-md">
            <SocialLinks />
          </motion.div>
        </motion.div>

        {/* Right Column (Abstract Code/Mockup Panel) */}
        <motion.div
          className="lg:col-span-5 relative"
          initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
        >
          {/* Card Mockup Window */}
          <div className="w-full rounded-2xl border border-border-subtle bg-[#0c0f16]/90 backdrop-blur-xl shadow-2xl overflow-hidden premium-card z-10 relative">
            {/* Mockup Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#0f131c] border-b border-border-subtle/50 select-none">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-accent-error/80" />
                <div className="w-3 h-3 rounded-full bg-accent-warning/80" />
                <div className="w-3 h-3 rounded-full bg-accent-success/80" />
              </div>
              
              {/* Tab Selector */}
              <div className="flex bg-surface-secondary/70 p-0.5 rounded-lg border border-border-subtle/50">
                <button
                  onClick={() => setActiveTab('js')}
                  className={`px-3 py-1 rounded-md text-[10px] md:text-xs font-mono font-semibold transition-all cursor-pointer ${
                    activeTab === 'js'
                      ? 'bg-surface-elevated text-accent-blue shadow-sm'
                      : 'text-text-muted hover:text-text-secondary'
                  }`}
                >
                  BookBridge.js
                </button>
                <button
                  onClick={() => setActiveTab('java')}
                  className={`px-3 py-1 rounded-md text-[10px] md:text-xs font-mono font-semibold transition-all cursor-pointer ${
                    activeTab === 'java'
                      ? 'bg-surface-elevated text-accent-purple shadow-sm'
                      : 'text-text-muted hover:text-text-secondary'
                  }`}
                >
                  BookController.java
                </button>
              </div>
              <div className="w-8" />
            </div>

            {/* Code Block Content */}
            <div className="p-5 font-mono text-[11px] md:text-xs text-text-secondary leading-relaxed overflow-x-auto min-h-[180px] select-text">
              <pre className="text-left">
                <code>{codeSnippets[activeTab]}</code>
              </pre>
            </div>

            {/* Micro Stats Panel inside Mockup */}
            <div className="p-4 border-t border-border-subtle/40 bg-[#07090f]/90 select-none flex items-center justify-between text-[10px] md:text-xs font-mono text-text-muted">
              <div className="flex items-center gap-1">
                <FiCode className="text-accent-blue" />
                <span>Lines: 12</span>
              </div>
              <div className="flex items-center gap-1">
                <FiFolder className="text-accent-purple" />
                <span>Status: Production</span>
              </div>
            </div>
          </div>

          {/* Glowing orbital bubbles under visual */}
          {!shouldReduceMotion && (
            <>
              <div className="absolute -top-4 -right-4 w-32 h-32 rounded-full bg-accent-blue/15 blur-2xl -z-10 animate-float" />
              <div className="absolute -bottom-6 -left-6 w-36 h-36 rounded-full bg-accent-purple/15 blur-2xl -z-10 animate-float-delayed" />
            </>
          )}
        </motion.div>
      </div>

      {/* Explore indicator at bottom */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center hidden md:block select-none z-10">
        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            const target = document.querySelector('#about');
            if (target) {
              window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
              });
            }
          }}
          className="flex flex-col items-center gap-1.5 text-xs text-text-muted hover:text-text-primary transition-colors cursor-pointer group"
        >
          <span className="font-mono tracking-widest uppercase text-[10px]">Explore selected work</span>
          <motion.div
            animate={shouldReduceMotion ? {} : { y: [0, 4, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
            className="w-1.5 h-1.5 rounded-full bg-accent-blue"
          />
        </a>
      </div>
    </section>
  );
}
