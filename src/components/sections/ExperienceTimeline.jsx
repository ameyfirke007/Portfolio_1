import React from 'react';
import { motion } from 'framer-motion';
import { FiBriefcase } from 'react-icons/fi';
import { portfolioData } from '../../data/portfolioData';
import SectionTitle from '../ui/SectionTitle';
import GlassCard from '../ui/GlassCard';

export default function ExperienceTimeline() {
  const { experience } = portfolioData;

  return (
    <section id="experience" className="py-20 md:py-32 relative">
      
      {/* Background ambient light */}
      <div className="absolute top-[20%] right-[5%] w-72 h-72 rounded-full bg-accent-cyan/5 blur-[120px] pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-6 md:px-8">
        
        {/* Title */}
        <SectionTitle
          title="Work & Activities"
          subtitle="Experience"
          align="left"
        />

        {/* Timeline wrapper */}
        <div className="relative border-l-2 border-border-subtle pl-6 md:pl-10 space-y-12 select-none text-left max-w-4xl">
          {/* Decorative progress line indicator */}
          <div className="absolute top-0 bottom-0 left-[-2px] w-0.5 bg-gradient-to-b from-accent-blue via-accent-purple to-accent-cyan" />

          {experience.map((item, idx) => (
            <motion.div
              key={idx}
              className="relative"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
            >
              {/* Timeline bubble icon */}
              <div className="absolute -left-[39px] md:-left-[55px] top-1.5 w-7 h-7 rounded-xl bg-surface-elevated border-2 border-accent-purple flex items-center justify-center shadow-lg">
                <FiBriefcase size={12} className="text-accent-purple" />
              </div>

              {/* Work detail card */}
              <GlassCard hover={true} className="space-y-4 hover:border-accent-purple/30">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-border-subtle/50 pb-4">
                  <div className="space-y-1">
                    <h3 className="text-lg md:text-xl font-bold text-text-primary">
                      {item.role}
                    </h3>
                    <span className="text-xs md:text-sm font-semibold text-accent-blue">
                      {item.organization}
                    </span>
                  </div>
                  <div className="text-left sm:text-right font-mono text-xs text-text-muted space-y-1">
                    <span className="block font-bold">{item.duration}</span>
                    <span className="block text-[11px]">{item.location}</span>
                  </div>
                </div>

                {/* Bullet points summary */}
                <ul className="list-none space-y-2.5 text-xs md:text-sm text-text-secondary leading-relaxed">
                  {item.points.map((pt, pidx) => (
                    <li key={pidx} className="flex gap-2.5 items-start">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent-purple mt-2 shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                {/* Technology Tags */}
                <div className="flex flex-wrap gap-2 pt-4">
                  {item.tags.map((tag) => (
                    <span key={tag} className="px-2.5 py-1 rounded-lg border border-border-subtle bg-surface-secondary text-[10px] md:text-xs font-mono text-text-secondary font-semibold">
                      {tag}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
