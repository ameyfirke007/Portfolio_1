import React from 'react';
import { motion } from 'framer-motion';
import { FiAward, FiExternalLink } from 'react-icons/fi';
import { portfolioData } from '../../data/portfolioData';
import SectionTitle from '../ui/SectionTitle';
import GlassCard from '../ui/GlassCard';
import Badge from '../ui/Badge';

export default function CertificationGrid() {
  const { certifications } = portfolioData;

  return (
    <section id="certifications" className="py-20 md:py-32 relative">
      
      {/* Background ambient light */}
      <div className="absolute top-[40%] right-[10%] w-64 h-64 rounded-full bg-accent-purple/5 blur-[120px] pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-6 md:px-8">
        
        {/* Title */}
        <SectionTitle
          title="Professional Credentials"
          subtitle="Certifications"
          align="left"
        />

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-4xl">
          {certifications.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
            >
              <GlassCard hover={true} className="flex flex-col justify-between h-full hover:border-accent-blue/30 group">
                <div className="space-y-4">
                  {/* Category Tag & Date */}
                  <div className="flex items-center justify-between gap-4">
                    <Badge variant="neutral">{cert.category}</Badge>
                    <span className="font-mono text-xs text-text-muted">{cert.date}</span>
                  </div>

                  {/* Title & Issuer */}
                  <div className="space-y-1 text-left">
                    <h3 className="text-base md:text-lg font-bold text-text-primary group-hover:text-accent-blue transition-colors">
                      {cert.title}
                    </h3>
                    <span className="text-xs md:text-sm font-semibold text-text-secondary">
                      {cert.issuer}
                    </span>
                  </div>

                  {/* Credential ID */}
                  <div className="font-mono text-[10px] md:text-xs text-text-muted text-left bg-surface-secondary/50 p-2 rounded-lg border border-border-subtle/50">
                    ID: {cert.credentialId}
                  </div>
                </div>

                {/* External Action */}
                <div className="mt-6 pt-4 border-t border-border-subtle/40 flex justify-end select-none">
                  {cert.link && cert.link !== '#' ? (
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-accent-blue hover:text-accent-purple transition-colors cursor-pointer"
                      aria-label={`Verify ${cert.title} credential`}
                    >
                      Verify Credential <FiExternalLink size={12} />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs text-text-muted font-mono cursor-not-allowed">
                      Offline Credential
                    </span>
                  )}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
