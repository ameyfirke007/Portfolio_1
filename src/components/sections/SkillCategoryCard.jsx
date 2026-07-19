import React from 'react';
import { FiCode, FiLayers, FiDatabase, FiCpu, FiFigma, FiBookOpen } from 'react-icons/fi';
import GlassCard from '../ui/GlassCard';
import SkillChip from './SkillChip';
import { motion } from 'framer-motion';

export default function SkillCategoryCard({ category, icon, description, skills, delayIndex }) {
  
  const iconMap = {
    Code: <FiCode size={20} className="text-accent-blue" />,
    Layers: <FiLayers size={20} className="text-accent-purple" />,
    Database: <FiDatabase size={20} className="text-accent-cyan" />,
    Cpu: <FiCpu size={20} className="text-accent-success" />,
    Figma: <FiFigma size={20} className="text-accent-warning" />,
    BookOpen: <FiBookOpen size={20} className="text-text-muted" />
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.4, delay: delayIndex * 0.1 }}
    >
      <GlassCard className="h-full flex flex-col justify-between hover:border-accent-blue/30 group">
        <div className="space-y-4">
          
          {/* Card Header */}
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-surface-secondary border border-border-subtle group-hover:scale-105 transition-transform duration-300">
              {iconMap[icon] || <FiCode size={20} />}
            </div>
            <h3 className="text-lg font-bold text-text-primary group-hover:text-accent-blue transition-colors">
              {category}
            </h3>
          </div>

          <p className="text-xs md:text-sm text-text-secondary leading-relaxed">
            {description}
          </p>
        </div>

        {/* Skill Chips List */}
        <div className="grid grid-cols-2 gap-2 mt-6">
          {skills.map((skill) => (
            <SkillChip key={skill.name} name={skill.name} level={skill.level} />
          ))}
        </div>
      </GlassCard>
    </motion.div>
  );
}
