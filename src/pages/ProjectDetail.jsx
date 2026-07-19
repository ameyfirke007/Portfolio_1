import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiGithub, FiExternalLink, FiCpu, FiSettings, FiCheckCircle } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';
import GlassCard from '../components/ui/GlassCard';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';

export default function ProjectDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  const project = portfolioData.projects.find((p) => p.id === slug);

  // Fallback state if the project is not found
  if (!project) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center space-y-6 px-6 select-none text-center">
        <div className="w-16 h-16 rounded-2xl bg-accent-error/15 border border-accent-error/30 flex items-center justify-center text-accent-error">
          <FiSettings size={30} className="animate-spin" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-text-primary">Case Study Loading / Not Found</h2>
          <p className="text-sm text-text-secondary max-w-sm">
            The project slug you entered is not registered, or the data structure is currently being updated.
          </p>
        </div>
        <Button variant="secondary" to="/#projects">
          Back to Projects
        </Button>
      </div>
    );
  }

  const { title, subtitle, tags, category, github, live, status, caseStudy, imageGlow } = project;

  // Render SVG project visual in details page
  const renderDetailMockup = () => {
    if (slug === 'bookbridge') {
      return (
        <svg className="w-full h-full max-h-[300px]" viewBox="0 0 800 350" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="800" height="350" fill="#0b0f17" />
          <defs>
            <linearGradient id="detailBbGlow" x1="0" y1="0" x2="800" y2="350" gradientUnits="userSpaceOnUse">
              <stop stopColor="#3b82f6" stopOpacity="0.15" />
              <stop offset="0.5" stopColor="#8b5cf6" stopOpacity="0.15" />
              <stop offset="1" stopColor="#06b6d4" stopOpacity="0.05" />
            </linearGradient>
          </defs>
          <rect width="800" height="350" fill="url(#detailBbGlow)" />
          {/* Main Dashboard Panel */}
          <rect x="80" y="50" width="640" height="250" rx="12" fill="#101521" stroke="#222b3d" strokeWidth="1.5" />
          <circle cx="104" cy="74" r="6" fill="#ef4444" />
          <circle cx="120" cy="74" r="6" fill="#f59e0b" />
          <circle cx="136" cy="74" r="6" fill="#10b981" />
          
          {/* Search bar */}
          <rect x="200" y="62" width="400" height="24" rx="6" fill="#080b12" stroke="#2a354f" strokeWidth="1" />
          <rect x="220" y="71" width="150" height="6" rx="3" fill="#727d91" opacity="0.6" />

          {/* Catalog Layout Grid */}
          <rect x="110" y="110" width="165" height="150" rx="8" fill="#141b29" stroke="#2d3748" />
          <rect x="295" y="110" width="395" height="150" rx="8" fill="#141b29" stroke="#2d3748" />

          {/* Book icon */}
          <rect x="135" y="130" width="115" height="70" rx="4" fill="#1e293b" />
          <line x1="160" y1="145" x2="225" y2="145" stroke="#3b82f6" strokeWidth="2" />
          <line x1="160" y1="160" x2="210" y2="160" stroke="#a7b0c0" strokeWidth="2" />
          <line x1="160" y1="175" x2="195" y2="175" stroke="#a7b0c0" strokeWidth="2" />

          {/* Details list mockup */}
          <rect x="320" y="130" width="180" height="8" rx="4" fill="#a7b0c0" />
          <rect x="320" y="148" width="280" height="6" rx="3" fill="#727d91" />
          <rect x="320" y="160" width="250" height="6" rx="3" fill="#727d91" />
          <rect x="320" y="172" width="265" height="6" rx="3" fill="#727d91" opacity="0.6" />

          {/* Success indicators */}
          <circle cx="330" cy="210" r="10" fill="#10b981" fillOpacity="0.2" />
          <path d="M326 210L329 213L334 207" stroke="#10b981" strokeWidth="2" strokeLinecap="round" />
          <rect x="350" y="206" width="120" height="8" rx="4" fill="#f5f7fb" />
        </svg>
      );
    }

    if (slug === 'naysetu') {
      return (
        <svg className="w-full h-full max-h-[300px]" viewBox="0 0 800 350" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="800" height="350" fill="#0b0f17" />
          <defs>
            <linearGradient id="detailNsGlow" x1="0" y1="0" x2="800" y2="350" gradientUnits="userSpaceOnUse">
              <stop stopColor="#06b6d4" stopOpacity="0.15" />
              <stop offset="0.5" stopColor="#3b82f6" stopOpacity="0.15" />
              <stop offset="1" stopColor="#8b5cf6" stopOpacity="0.05" />
            </linearGradient>
          </defs>
          <rect width="800" height="350" fill="url(#detailNsGlow)" />
          {/* Main Mobile Screen composition */}
          <rect x="340" y="30" width="120" height="290" rx="16" fill="#101521" stroke="#2d3748" strokeWidth="3" />
          <rect x="348" y="44" width="104" height="262" rx="10" fill="#080b12" />
          <rect x="385" y="36" width="30" height="4" rx="2" fill="#2d3748" />

          {/* Cards inside phone screen */}
          <rect x="356" y="60" width="88" height="48" rx="6" fill="#141b29" stroke="#06b6d4" strokeWidth="0.5" />
          <circle cx="368" cy="74" r="6" fill="#06b6d4" opacity="0.3" />
          <rect x="380" y="72" width="54" height="4" rx="2" fill="#a7b0c0" />
          
          {/* Cards inside phone screen */}
          <rect x="356" y="118" width="88" height="60" rx="6" fill="#141b29" stroke="#8b5cf6" strokeWidth="0.5" />
          <rect x="364" y="128" width="72" height="4" rx="2" fill="#8b5cf6" />
          <rect x="364" y="136" width="60" height="3" rx="1.5" fill="#a7b0c0" />
          <rect x="364" y="144" width="65" height="3" rx="1.5" fill="#a7b0c0" />

          {/* Floating UI badges on side */}
          <rect x="180" y="80" width="130" height="40" rx="10" fill="#101521" fillOpacity="0.9" stroke="#222b3d" strokeWidth="1" />
          <rect x="195" y="98" width="100" height="4" rx="2" fill="#3b82f6" />
          <line x1="180" y1="100" x2="340" y2="100" stroke="#2d3748" strokeDasharray="3 3" />

          <rect x="490" y="150" width="130" height="40" rx="10" fill="#101521" fillOpacity="0.9" stroke="#222b3d" strokeWidth="1" />
          <rect x="505" y="168" width="70" height="4" rx="2" fill="#10b981" />
          <line x1="460" y1="170" x2="490" y2="170" stroke="#2d3748" strokeDasharray="3 3" />
        </svg>
      );
    }

    if (slug === 'rizzchat') {
      return (
        <svg className="w-full h-full max-h-[300px]" viewBox="0 0 800 350" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="800" height="350" fill="#0b0f17" />
          <defs>
            <linearGradient id="detailRcGlow" x1="0" y1="0" x2="800" y2="350" gradientUnits="userSpaceOnUse">
              <stop stopColor="#ec4899" stopOpacity="0.15" />
              <stop offset="0.5" stopColor="#8b5cf6" stopOpacity="0.15" />
              <stop offset="1" stopColor="#3b82f6" stopOpacity="0.05" />
            </linearGradient>
          </defs>
          <rect width="800" height="350" fill="url(#detailRcGlow)" />
          
          {/* Main App Dashboard panel */}
          <rect x="80" y="40" width="640" height="270" rx="12" fill="#0e131f" stroke="#252f48" strokeWidth="1.5" />
          
          {/* Window control buttons */}
          <circle cx="104" cy="60" r="5" fill="#ef4444" />
          <circle cx="118" cy="60" r="5" fill="#f59e0b" />
          <circle cx="132" cy="60" r="5" fill="#10b981" />
          
          {/* Servers list sidebar (leftmost, width 45) */}
          <rect x="81" y="80" width="45" height="229" rx="0" fill="#090d16" />
          <circle cx="103" cy="110" r="14" fill="#ec4899" fillOpacity="0.2" stroke="#ec4899" strokeWidth="1" />
          <rect x="97" y="107" width="12" height="6" rx="2" fill="#ec4899" />
          <circle cx="103" cy="150" r="14" fill="#8b5cf6" fillOpacity="0.2" stroke="#8b5cf6" strokeWidth="1" />
          <circle cx="103" cy="190" r="14" fill="#1e293b" stroke="#334155" />
          <circle cx="103" cy="230" r="14" fill="#1e293b" stroke="#334155" />
          <line x1="126" y1="80" x2="126" y2="309" stroke="#252f48" strokeWidth="1" />

          {/* Channels list panel (width 120) */}
          <rect x="127" y="80" width="120" height="229" fill="#0c101a" />
          {/* Channel list titles */}
          <rect x="140" y="105" width="80" height="6" rx="3" fill="#a7b0c0" opacity="0.4" />
          <rect x="140" y="125" width="95" height="6" rx="3" fill="#8b5cf6" opacity="0.8" />
          <rect x="140" y="145" width="75" height="6" rx="3" fill="#a7b0c0" opacity="0.4" />
          <rect x="140" y="165" width="90" height="6" rx="3" fill="#a7b0c0" opacity="0.4" />
          <rect x="140" y="185" width="85" height="6" rx="3" fill="#a7b0c0" opacity="0.4" />
          <line x1="247" y1="80" x2="247" y2="309" stroke="#252f48" strokeWidth="1" />

          {/* Active Channel Header */}
          <rect x="127" y="41" width="592" height="38" fill="#090d16" />
          <line x1="127" y1="79" x2="719" y2="79" stroke="#252f48" strokeWidth="1" />
          <rect x="270" y="56" width="100" height="8" rx="4" fill="#f5f7fb" />
          <circle cx="260" cy="60" r="4" fill="#10b981" />

          {/* Main Chat Area */}
          <rect x="248" y="80" width="350" height="229" fill="#0e131f" />
          
          {/* Message 1 */}
          <circle cx="275" cy="115" r="12" fill="#3b82f6" fillOpacity="0.3" />
          <rect x="297" y="105" width="80" height="6" rx="3" fill="#f5f7fb" />
          <rect x="297" y="117" width="180" height="5" rx="2.5" fill="#a7b0c0" opacity="0.6" />
          <rect x="297" y="127" width="120" height="5" rx="2.5" fill="#a7b0c0" opacity="0.4" />

          {/* Message 2 (Image upload preview) */}
          <circle cx="275" cy="165" r="12" fill="#ec4899" fillOpacity="0.3" />
          <rect x="297" y="155" width="60" height="6" rx="3" fill="#f5f7fb" />
          <rect x="297" y="167" width="150" height="55" rx="6" fill="#1b2336" stroke="#ec4899" strokeWidth="0.5" strokeOpacity="0.4" />
          <rect x="310" y="177" width="124" height="35" rx="4" fill="#0e131f" />
          <circle cx="372" cy="195" r="10" fill="#ec4899" fillOpacity="0.1" />

          {/* Input Box */}
          <rect x="260" y="265" width="325" height="28" rx="6" fill="#090d16" stroke="#252f48" strokeWidth="1" />
          <rect x="275" y="275" width="120" height="6" rx="3" fill="#a7b0c0" opacity="0.4" />
          <circle cx="568" cy="279" r="6" fill="#8b5cf6" />
          
          {/* Active Members Sidebar (right, width 120) */}
          <rect x="598" y="80" width="121" height="229" fill="#0c101a" />
          <line x1="597" y1="80" x2="597" y2="309" stroke="#252f48" strokeWidth="1" />
          {/* Members list */}
          <circle cx="615" cy="115" r="6" fill="#3b82f6" fillOpacity="0.3" />
          <circle cx="623" cy="117" r="2.5" fill="#10b981" />
          <rect x="630" y="112" width="60" height="5" rx="2.5" fill="#a7b0c0" opacity="0.6" />

          <circle cx="615" cy="135" r="6" fill="#ec4899" fillOpacity="0.3" />
          <circle cx="623" cy="137" r="2.5" fill="#10b981" />
          <rect x="630" y="132" width="50" height="5" rx="2.5" fill="#a7b0c0" opacity="0.6" />

          <circle cx="615" cy="155" r="6" fill="#1e293b" />
          <circle cx="623" cy="157" r="2.5" fill="#727d91" />
          <rect x="630" y="152" width="55" height="5" rx="2.5" fill="#a7b0c0" opacity="0.4" />
        </svg>
      );
    }

    if (slug === 'vbs') {
      return (
        <svg className="w-full h-full max-h-[300px]" viewBox="0 0 800 350" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="800" height="350" fill="#0b0f17" />
          <defs>
            <linearGradient id="detailVbsGlow" x1="0" y1="0" x2="800" y2="350" gradientUnits="userSpaceOnUse">
              <stop stopColor="#10b981" stopOpacity="0.15" />
              <stop offset="0.5" stopColor="#06b6d4" stopOpacity="0.15" />
              <stop offset="1" stopColor="#3b82f6" stopOpacity="0.05" />
            </linearGradient>
            <linearGradient id="detailCardGrad" x1="110" y1="100" x2="330" y2="240" gradientUnits="userSpaceOnUse">
              <stop stopColor="#059669" />
              <stop offset="0.5" stopColor="#0d9488" />
              <stop offset="1" stopColor="#0284c7" />
            </linearGradient>
          </defs>
          <rect width="800" height="350" fill="url(#detailVbsGlow)" />

          {/* Main Dashboard Panel */}
          <rect x="80" y="40" width="640" height="270" rx="12" fill="#101521" stroke="#222b3d" strokeWidth="1.5" />
          <circle cx="104" cy="64" r="5" fill="#ef4444" />
          <circle cx="120" cy="64" r="5" fill="#f59e0b" />
          <circle cx="136" cy="64" r="5" fill="#10b981" />
          
          {/* Dashboard Header Title */}
          <rect x="160" y="55" width="150" height="18" rx="6" fill="#0c101a" stroke="#202a40" strokeWidth="1" />
          <rect x="175" y="61" width="100" height="6" rx="3" fill="#a7b0c0" opacity="0.6" />

          {/* Credit Card Details on Left Column (x="100" y="100") */}
          <rect x="110" y="100" width="220" height="135" rx="14" fill="url(#detailCardGrad)" stroke="#10b981" strokeWidth="1" strokeOpacity="0.3" />
          {/* Card Chip */}
          <rect x="135" y="130" width="30" height="22" rx="4" fill="#fbbf24" fillOpacity="0.8" />
          <line x1="135" y1="141" x2="165" y2="141" stroke="#78350f" strokeWidth="1" />
          <line x1="150" y1="130" x2="150" y2="152" stroke="#78350f" strokeWidth="1" />
          {/* Card fields */}
          <rect x="135" y="170" width="140" height="7" rx="3.5" fill="#ffffff" opacity="0.9" />
          <rect x="135" y="185" width="90" height="5" rx="2.5" fill="#f5f7fb" opacity="0.6" />
          <rect x="135" y="202" width="80" height="9" rx="4.5" fill="#ffffff" opacity="0.9" />
          {/* Visa logo circles */}
          <circle cx="290" cy="202" r="11" fill="#f5f7fb" opacity="0.3" />
          <circle cx="300" cy="202" r="11" fill="#f5f7fb" opacity="0.2" />

          {/* Card Sub-label */}
          <rect x="110" y="250" width="120" height="8" rx="4" fill="#a7b0c0" opacity="0.5" />
          <rect x="110" y="265" width="220" height="6" rx="3" fill="#727d91" opacity="0.4" />

          {/* Right Column: Transactions & Financial Chart */}
          {/* Financial summary card */}
          <rect x="360" y="100" width="330" height="175" rx="10" fill="#141b29" stroke="#222b3d" strokeWidth="1" />
          
          <rect x="380" y="120" width="100" height="6" rx="3" fill="#a7b0c0" opacity="0.5" />
          <rect x="380" y="132" width="80" height="12" rx="4" fill="#f5f7fb" />

          {/* Stylized Bar Chart */}
          {/* Chart axes */}
          <line x1="380" y1="210" x2="380" y2="160" stroke="#202a40" strokeWidth="1" />
          <line x1="380" y1="210" x2="480" y2="210" stroke="#202a40" strokeWidth="1" />
          {/* Chart Bars */}
          <rect x="390" y="185" width="10" height="25" rx="2" fill="#10b981" />
          <rect x="405" y="170" width="10" height="40" rx="2" fill="#06b6d4" />
          <rect x="420" y="190" width="10" height="20" rx="2" fill="#10b981" />
          <rect x="435" y="160" width="10" height="50" rx="2" fill="#3b82f6" />
          <rect x="450" y="180" width="10" height="30" rx="2" fill="#10b981" />
          
          {/* Recent Transactions List on Far Right */}
          <line x1="510" y1="120" x2="510" y2="250" stroke="#202a40" strokeWidth="1" />
          
          <rect x="525" y="125" width="80" height="5" rx="2.5" fill="#a7b0c0" opacity="0.4" />
          <rect x="525" y="135" width="120" height="16" rx="4" fill="#064e3b" fillOpacity="0.4" />
          <rect x="535" y="141" width="70" height="4" rx="2" fill="#10b981" />
          <circle cx="630" cy="143" r="3" fill="#10b981" />

          <rect x="525" y="165" width="80" height="5" rx="2.5" fill="#a7b0c0" opacity="0.4" />
          <rect x="525" y="175" width="120" height="16" rx="4" fill="#064e3b" fillOpacity="0.4" />
          <rect x="535" y="181" width="60" height="4" rx="2" fill="#10b981" />
          <circle cx="630" cy="183" r="3" fill="#10b981" />

          <rect x="525" y="205" width="80" height="5" rx="2.5" fill="#a7b0c0" opacity="0.4" />
          <rect x="525" y="215" width="120" height="16" rx="4" fill="#064e3b" fillOpacity="0.4" />
          <rect x="535" y="221" width="80" height="4" rx="2" fill="#10b981" />
          <circle cx="630" cy="223" r="3" fill="#10b981" />
        </svg>
      );
    }

    return null;
  };

  return (
    <article className="py-24 md:py-32 relative text-left">
      {/* Background ambient light */}
      <div className="absolute top-[20%] left-[20%] w-[60%] h-[300px] rounded-full bg-accent-blue/5 blur-[120px] pointer-events-none" />

      <div className="max-w-[1000px] mx-auto px-6 md:px-8 space-y-12">
        {/* Navigation Action */}
        <Link
          to="/#projects"
          className="inline-flex items-center gap-1.5 text-xs md:text-sm font-semibold text-text-secondary hover:text-accent-blue transition-colors focus:outline-none focus:ring-1 focus:ring-accent-blue/30 cursor-pointer w-max"
        >
          <FiArrowLeft size={16} /> Back to Projects
        </Link>

        {/* Case Header */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="info">{category}</Badge>
            <Badge variant={status === 'Production Ready' ? 'success' : 'neutral'}>{status}</Badge>
          </div>

          <div className="space-y-1">
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-text-primary leading-tight">
              {title}
            </h1>
            <p className="text-lg md:text-xl text-text-muted italic">{subtitle}</p>
          </div>

          {/* Links Row */}
          <div className="flex flex-wrap gap-4 pt-2 select-none">
            {github && github !== '#' && (
              <Button href={github} variant="secondary" iconLeft={<FiGithub size={16} />}>
                Source Code
              </Button>
            )}
            {live && live !== '#' && (
              <Button href={live} variant="primary" iconRight={<FiExternalLink size={16} />}>
                Live Demo
              </Button>
            )}
          </div>
        </div>

        {/* Mockup Preview Area */}
        <div className="rounded-2xl border border-border-subtle overflow-hidden bg-[#0c0f16]/80 backdrop-blur-sm shadow-2xl relative">
          {renderDetailMockup()}
        </div>

        {/* Project Case Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start pt-6">
          {/* Main Case story */}
          <div className="md:col-span-8 space-y-10">
            {/* Overview */}
            <section className="space-y-4">
              <h2 className="text-xl md:text-2xl font-bold text-text-primary">Overview</h2>
              <p className="text-text-secondary leading-relaxed text-sm md:text-base">
                {caseStudy.overview}
              </p>
            </section>

            {/* Problem Statement */}
            <section className="space-y-4">
              <h2 className="text-xl md:text-2xl font-bold text-text-primary">Problem Statement</h2>
              <p className="text-text-secondary leading-relaxed text-sm md:text-base">
                {caseStudy.problem}
              </p>
            </section>

            {/* Project Goals */}
            <section className="space-y-4">
              <h2 className="text-xl md:text-2xl font-bold text-text-primary">Project Goals</h2>
              <div className="grid grid-cols-1 gap-3.5">
                {caseStudy.goals.map((goal, idx) => (
                  <div key={idx} className="flex gap-3 items-start bg-surface-secondary/40 p-4 rounded-xl border border-border-subtle/50 text-sm">
                    <FiCheckCircle size={18} className="text-accent-success shrink-0 mt-0.5" />
                    <span className="text-text-secondary">{goal}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Challenges & Solutions */}
            <section className="space-y-4">
              <h2 className="text-xl md:text-2xl font-bold text-text-primary">Key Challenges & Solutions</h2>
              <p className="text-text-secondary leading-relaxed text-sm md:text-base">
                {caseStudy.challenges}
              </p>
            </section>

            {/* Lessons Learned */}
            <section className="space-y-4">
              <h2 className="text-xl md:text-2xl font-bold text-text-primary">Lessons Learned</h2>
              <p className="text-text-secondary leading-relaxed text-sm md:text-base">
                {caseStudy.lessons}
              </p>
            </section>
          </div>

          {/* Sidebar Architecture Info */}
          <div className="md:col-span-4 space-y-6">
            <GlassCard hover={false} className="space-y-5">
              <h3 className="text-sm font-mono tracking-widest text-text-muted uppercase border-b border-border-subtle/50 pb-2">
                Project Scope
              </h3>

              <div className="space-y-4 text-xs md:text-sm">
                <div className="space-y-1">
                  <span className="text-text-muted block font-mono text-[10px] uppercase">My Role</span>
                  <span className="text-text-primary font-bold">{caseStudy.role}</span>
                </div>

                <div className="space-y-1">
                  <span className="text-text-muted block font-mono text-[10px] uppercase">Core Process</span>
                  <span className="text-text-secondary leading-normal">{caseStudy.process}</span>
                </div>
              </div>
            </GlassCard>

            <GlassCard hover={false} className="space-y-5">
              <h3 className="text-sm font-mono tracking-widest text-text-muted uppercase border-b border-border-subtle/50 pb-2">
                Tech Stack Architecture
              </h3>

              <div className="space-y-4 text-xs md:text-sm">
                {caseStudy.architecture.frontend && (
                  <div className="space-y-1">
                    <span className="text-text-muted block font-mono text-[10px] uppercase">Frontend Layer</span>
                    <span className="text-text-secondary leading-normal">{caseStudy.architecture.frontend}</span>
                  </div>
                )}
                {caseStudy.architecture.backend && (
                  <div className="space-y-1">
                    <span className="text-text-muted block font-mono text-[10px] uppercase">Backend Layer</span>
                    <span className="text-text-secondary leading-normal">{caseStudy.architecture.backend}</span>
                  </div>
                )}
                {caseStudy.architecture.database && (
                  <div className="space-y-1">
                    <span className="text-text-muted block font-mono text-[10px] uppercase">Data Store</span>
                    <span className="text-text-secondary leading-normal">{caseStudy.architecture.database}</span>
                  </div>
                )}
              </div>
            </GlassCard>

            {/* Skills tag list */}
            <div className="space-y-3 pl-2 text-left">
              <span className="font-mono text-xs text-text-muted tracking-widest uppercase block">Keywords</span>
              <div className="flex flex-wrap gap-1.5">
                {tags.map((tag) => (
                  <span key={tag} className="px-2.5 py-1 rounded-lg border border-border-subtle bg-surface-secondary text-[10px] md:text-xs font-mono text-text-secondary font-semibold">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </article>
  );
}
