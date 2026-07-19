import React from 'react';
import { motion } from 'framer-motion';
import { FiAward, FiBook } from 'react-icons/fi';
import { portfolioData } from '../../data/portfolioData';
import SectionTitle from '../ui/SectionTitle';
import GlassCard from '../ui/GlassCard';
import Badge from '../ui/Badge';

export default function EducationTimeline() {
  const { education } = portfolioData;

  return (
    <section id="education" className="py-20 md:py-32 relative">
      
      {/* Background ambient light */}
      <div className="absolute top-[30%] left-[10%] w-72 h-72 rounded-full bg-accent-blue/5 blur-[120px] pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-6 md:px-8">
        
        {/* Title */}
        <SectionTitle
          title="Academic Background"
          subtitle="Education"
          align="center"
        />

        {/* Education display card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto select-none text-left"
        >
          <GlassCard hover={false} className="border-l-4 border-l-accent-blue hover:border-accent-blue/30 space-y-6 md:p-10 relative overflow-hidden">
            
            {/* Ambient visual badge overlay in corner */}
            <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-accent-blue/5 flex items-center justify-center pointer-events-none">
              <FiBook size={48} className="text-accent-blue opacity-20" />
            </div>

            {/* Institution Info */}
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 border-b border-border-subtle/50 pb-6">
              <div className="space-y-2">
                <Badge variant="info">Mumbai University</Badge>
                <h3 className="text-xl md:text-2xl font-bold text-text-primary">
                  {education.degree} in {education.major}
                </h3>
                <span className="text-sm font-semibold text-text-secondary">
                  {education.school}
                </span>
              </div>
              <div className="sm:text-right font-mono text-xs md:text-sm text-text-muted space-y-1">
                <span className="block font-bold">{education.duration}</span>
                <span className="inline-flex items-center gap-1 text-accent-blue font-bold mt-1 bg-accent-blue/10 px-2 py-1 rounded-lg border border-accent-blue/20">
                  <FiAward /> CGPA: {education.cgpa}
                </span>
              </div>
            </div>

            {/* Coursework list */}
            <div className="space-y-4">
              <h4 className="text-xs font-mono tracking-widest text-text-muted uppercase">Relevant Coursework</h4>
              <div className="flex flex-wrap gap-2">
                {education.coursework.map((course) => (
                  <span
                    key={course}
                    className="px-3 py-1.5 rounded-xl border border-border-subtle bg-surface-secondary text-xs font-mono text-text-secondary hover:text-text-primary transition-colors font-semibold"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>

            {/* Co-curricular description */}
            <div className="space-y-2 pt-2 border-t border-border-subtle/40">
              <h4 className="text-xs font-mono tracking-widest text-text-muted uppercase">Activities & Focus</h4>
              <p className="text-xs md:text-sm text-text-secondary leading-relaxed">
                {education.activities}
              </p>
            </div>

          </GlassCard>
        </motion.div>

      </div>
    </section>
  );
}
