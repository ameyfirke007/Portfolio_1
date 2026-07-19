import React from 'react';
import { motion } from 'framer-motion';
import { FiDownload, FiExternalLink, FiFileText } from 'react-icons/fi';
import { portfolioData } from '../../data/portfolioData';
import SectionTitle from '../ui/SectionTitle';
import GlassCard from '../ui/GlassCard';
import Button from '../ui/Button';
import { LoadingSkeleton } from '../ui/Loader';

export default function ResumeSection() {
  const { personalInfo } = portfolioData;

  const focusPoints = [
    'MERN Stack Applications',
    'Java Spring Boot REST Services',
    'Relational Schema Constraints (MySQL)',
    'Responsive User Interfaces'
  ];

  return (
    <section id="resume" className="py-20 md:py-32 relative">
      
      {/* Background ambient light */}
      <div className="absolute top-[40%] right-[10%] w-72 h-72 rounded-full bg-accent-blue/5 blur-[120px] pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-6 md:px-8">
        
        {/* Title */}
        <SectionTitle
          title="Review My Credentials"
          subtitle="Resume"
          align="left"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center">
          
          {/* Left: Brief details and CTAs */}
          <div className="lg:col-span-6 space-y-6 md:space-y-8 text-left">
            <div className="space-y-4">
              <h3 className="text-xl md:text-2xl font-bold text-text-primary">
                Amey Firke — Engineering CV
              </h3>
              <p className="text-sm md:text-base text-text-secondary leading-relaxed max-w-xl">
                Ready to contribute to product teams, internships, and full-stack software development pipelines. Download the complete resume PDF or review key engineering focuses:
              </p>
            </div>

            {/* List of focuses */}
            <ul className="space-y-3 font-mono text-xs md:text-sm text-text-secondary">
              {focusPoints.map((point) => (
                <li key={point} className="flex gap-2.5 items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-blue shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            {/* Actions */}
            <div className="flex flex-wrap gap-4 pt-2 select-none">
              <Button
                variant="primary"
                href={personalInfo.resumePath}
                download="Amey_Firke_Resume.pdf"
                iconLeft={<FiDownload size={16} />}
              >
                Download PDF
              </Button>
              <Button
                variant="secondary"
                href={personalInfo.resumePath}
                iconRight={<FiExternalLink size={16} />}
              >
                View in Tab
              </Button>
            </div>
          </div>

          {/* Right: Mockup Skeleton Preview */}
          <div className="lg:col-span-6 select-none relative">
            <GlassCard hover={false} className="w-full max-w-md mx-auto aspect-[1/1.3] bg-[#0c0f16]/95 border border-border-subtle p-6 space-y-4 relative overflow-hidden flex flex-col justify-between">
              
              {/* Top Abstract Section */}
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-border-subtle/50 pb-3">
                  <div className="flex items-center gap-2">
                    <FiFileText className="text-accent-blue" size={18} />
                    <span className="font-mono text-xs font-semibold text-text-muted">amey_firke_cv.pdf</span>
                  </div>
                  <span className="text-[10px] text-text-muted font-mono">Last updated: 2026</span>
                </div>

                <div className="space-y-2.5 pt-2">
                  <LoadingSkeleton className="h-6 w-32" />
                  <LoadingSkeleton className="h-3 w-48" />
                  <LoadingSkeleton className="h-2 w-full" />
                </div>
              </div>

              {/* Middle Mock Sections */}
              <div className="space-y-4 flex-1 py-4 justify-center flex flex-col">
                <div className="space-y-2">
                  <div className="h-1.5 w-12 bg-accent-purple/20 rounded" />
                  <LoadingSkeleton className="h-3 w-5/6" />
                  <LoadingSkeleton className="h-3.5 w-full" />
                </div>

                <div className="space-y-2">
                  <div className="h-1.5 w-16 bg-accent-cyan/20 rounded" />
                  <LoadingSkeleton className="h-3 w-2/3" />
                  <LoadingSkeleton className="h-3.5 w-full" />
                </div>
              </div>

              {/* Bottom Mock details */}
              <div className="border-t border-border-subtle/50 pt-3 space-y-2">
                <LoadingSkeleton className="h-2 w-1/3" />
                <div className="flex gap-2">
                  <div className="h-5 w-12 bg-surface-secondary rounded-lg border border-border-subtle/50" />
                  <div className="h-5 w-14 bg-surface-secondary rounded-lg border border-border-subtle/50" />
                  <div className="h-5 w-10 bg-surface-secondary rounded-lg border border-border-subtle/50" />
                </div>
              </div>

              {/* Overlay Glass Glow */}
              <div className="absolute inset-0 bg-gradient-to-tr from-accent-blue/5 via-accent-purple/5 to-transparent pointer-events-none" />
            </GlassCard>
          </div>

        </div>
      </div>
    </section>
  );
}
