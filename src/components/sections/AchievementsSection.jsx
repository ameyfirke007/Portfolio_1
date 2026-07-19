import React from 'react';
import { motion } from 'framer-motion';
import { FiAward, FiStar, FiActivity } from 'react-icons/fi';
import { portfolioData } from '../../data/portfolioData';
import SectionTitle from '../ui/SectionTitle';
import GlassCard from '../ui/GlassCard';
import Badge from '../ui/Badge';
import AnimatedCounter from '../ui/AnimatedCounter';

export default function AchievementsSection() {
  const { achievements } = portfolioData;

  const metrics = [
    { value: 15, suffix: '+', label: 'Mentored Builders', desc: 'Junior devs inside ISTE chapters.' },
    { value: 2, suffix: '', label: 'Full-Stack Apps', desc: 'BookBridge & NaySetu.' },
    { value: 8, suffix: '.20', label: 'College CGPA', desc: 'Information Technology stream.' }
  ];

  return (
    <section id="achievements" className="py-20 md:py-32 relative">
      
      {/* Background ambient light */}
      <div className="absolute top-[30%] left-[5%] w-72 h-72 rounded-full bg-accent-blue/5 blur-[120px] pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-6 md:px-8">
        
        {/* Title */}
        <SectionTitle
          title="Milestones & Impact"
          subtitle="Achievements"
          align="center"
        />

        {/* Metrics/Counter Cards Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-4xl mx-auto mb-16 select-none">
          {metrics.map((metric, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
            >
              <GlassCard hover={false} className="text-center space-y-2 border border-border-subtle/50 py-8">
                <div className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-accent-blue via-accent-purple to-accent-cyan font-mono">
                  <AnimatedCounter end={metric.value} suffix={metric.suffix} />
                </div>
                <div className="text-sm font-bold text-text-primary">{metric.label}</div>
                <div className="text-xs text-text-muted">{metric.desc}</div>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* Co-curricular Achievements List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto">
          {achievements.map((ach, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
            >
              <GlassCard hover={true} className="flex gap-4 items-start h-full hover:border-accent-cyan/30 text-left">
                {/* Visual marker badge */}
                <div className="p-3 rounded-xl bg-surface-secondary border border-border-subtle shrink-0">
                  {idx === 0 ? (
                    <FiStar className="text-accent-warning animate-pulse-slow" size={18} />
                  ) : (
                    <FiAward className="text-accent-cyan" size={18} />
                  )}
                </div>

                {/* Details */}
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <Badge variant={idx === 0 ? 'warning' : 'cyan'}>{ach.metric}</Badge>
                    <span className="font-mono text-xs text-text-muted">{ach.date}</span>
                  </div>
                  <h3 className="text-base md:text-lg font-bold text-text-primary leading-snug">
                    {ach.title}
                  </h3>
                  <p className="text-xs md:text-sm text-text-secondary leading-relaxed">
                    {ach.description}
                  </p>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
