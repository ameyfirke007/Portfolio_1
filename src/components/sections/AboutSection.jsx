import React from 'react';
import { motion } from 'framer-motion';
import { FiMapPin, FiClock, FiActivity, FiArrowUpRight } from 'react-icons/fi';
import { portfolioData } from '../../data/portfolioData';
import SectionTitle from '../ui/SectionTitle';
import GlassCard from '../ui/GlassCard';
import JourneyTimeline from './JourneyTimeline';
import Badge from '../ui/Badge';

export default function AboutSection() {
  const { personalInfo } = portfolioData;

  const exploringTags = [
    'Design Systems',
    'Developer Tools',
    'Artificial Intelligence',
    'Open Source',
    'Accessibility',
    'Distributed Systems'
  ];

  return (
    <section id="about" className="py-20 md:py-32 relative">
      <div className="max-w-[1280px] mx-auto px-6 md:px-8">
        
        {/* Title */}
        <SectionTitle title="About Me" subtitle="My Story" align="left" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-start">
          
          {/* Left: Biography Text & Currently Exploring */}
          <div className="lg:col-span-7 space-y-6 md:space-y-8 text-left">
            <div className="space-y-4 text-text-secondary leading-relaxed text-base md:text-lg">
              <p>
                Hello! I'm <strong className="text-text-primary">Amey Firke</strong>, an Information Technology Engineering student at Mumbai University. I enjoy building end-to-end applications that bridge reliable logic with highly polished visual interfaces. My focus centers around Java/Spring Boot and the MERN stack ecosystem.
              </p>
              <p>
                My developer journey took off through coursework in data structures, operating systems, and database systems. Translating that theory into functional code led me to build <strong className="text-text-primary">BookBridge</strong>, a secure database-backed marketplace, and later co-create <strong className="text-text-primary">NaySetu</strong>, a mobile client rendering real-time civic frameworks.
              </p>
              <p>
                Currently, as the <strong className="text-text-primary">Head of Research & Development</strong> for the ISTE student chapter, I focus on building collaborative coding workshops, coordinating software project structures, and preparing junior builders for hackathon cycles.
              </p>
            </div>

            {/* Currently Exploring Tags Row */}
            <div className="space-y-3 pt-4 border-t border-border-subtle/40">
              <h4 className="text-xs font-mono tracking-widest text-text-muted uppercase">Currently Exploring</h4>
              <div className="flex flex-wrap gap-2">
                {exploringTags.map((tag) => (
                  <Badge key={tag} variant="neutral" className="!px-3 !py-1 text-xs select-none">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Profile Status Card & Journey Milestones */}
          <div className="lg:col-span-5 space-y-8">
            {/* Visual Profile card */}
            <GlassCard hover={false} className="relative overflow-hidden">
              {/* Profile Background Abstract Graphic */}
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-accent-blue/5 blur-2xl pointer-events-none" />

              <div className="space-y-5">
                {/* Visual Avatar Placeholder */}
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-accent-blue via-accent-purple to-accent-cyan flex items-center justify-center text-white font-mono font-bold text-xl shadow-lg select-none">
                    AF
                  </div>
                  <div className="text-left">
                    <h3 className="text-lg font-bold text-text-primary leading-tight">{personalInfo.name}</h3>
                    <span className="text-xs text-text-muted font-mono">{personalInfo.title}</span>
                  </div>
                </div>

                {/* Location, Timezone, Status Details */}
                <div className="space-y-3 text-xs md:text-sm text-text-secondary border-t border-border-subtle/50 pt-4">
                  <div className="flex items-center gap-2.5">
                    <FiMapPin className="text-accent-blue shrink-0" size={16} />
                    <span>{personalInfo.location}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <FiClock className="text-accent-purple shrink-0" size={16} />
                    <span>{personalInfo.timezone}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <FiActivity className="text-accent-success shrink-0" size={16} />
                    <span className="flex items-center gap-1.5">
                      <span className="inline-block w-2 h-2 rounded-full bg-accent-success animate-pulse" />
                      {personalInfo.availability}
                    </span>
                  </div>
                </div>
              </div>
            </GlassCard>

            {/* Timeline Wrapper Card */}
            <div className="space-y-4">
              <h4 className="text-xs font-mono tracking-widest text-text-muted uppercase text-left">Key Milestones</h4>
              <JourneyTimeline />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
