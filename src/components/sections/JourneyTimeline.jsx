import React from 'react';
import { motion } from 'framer-motion';
import { FiBookOpen, FiCode, FiAward, FiStar } from 'react-icons/fi';

export default function JourneyTimeline() {
  const milestones = [
    {
      year: '2026',
      title: 'Head of R&D, ISTE Student Chapter',
      description: 'Appointed as Technical Head. Directing project concepts and mentoring 15+ student developers.',
      icon: <FiStar className="text-accent-cyan" />
    },
    {
      year: '2025',
      title: 'First Hackathons & API Integrations',
      description: 'Co-developed NaySetu (legal tech app) and built node-based regulatory API cache proxy services.',
      icon: <FiAward className="text-accent-purple" />
    },
    {
      year: '2024',
      title: 'Full-Stack BookBridge Launch',
      description: 'Launched campus book marketplace with Spring Boot/MySQL database layers and Java chatbot utilities.',
      icon: <FiCode className="text-accent-blue" />
    },
    {
      year: '2023',
      title: 'B.E. Information Technology Enrollment',
      description: 'Began studying core computer concepts, database management systems, and algorithms at Terna Engineering.',
      icon: <FiBookOpen className="text-text-muted" />
    }
  ];

  return (
    <div className="relative pl-6 md:pl-8 border-l border-border-subtle/80 space-y-8 select-none">
      {milestones.map((item, idx) => (
        <motion.div
          key={idx}
          className="relative text-left"
          initial={{ opacity: 0, x: -15 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.4, delay: idx * 0.1 }}
        >
          {/* Timeline Node Point */}
          <div className="absolute -left-[37px] md:-left-[45px] top-1.5 w-6 h-6 rounded-lg bg-surface-elevated border border-border-subtle flex items-center justify-center shadow-md">
            {item.icon}
          </div>

          <div className="space-y-1">
            <span className="font-mono text-xs font-semibold text-accent-blue">{item.year}</span>
            <h4 className="text-sm md:text-base font-bold text-text-primary">{item.title}</h4>
            <p className="text-xs md:text-sm text-text-secondary leading-relaxed">{item.description}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
