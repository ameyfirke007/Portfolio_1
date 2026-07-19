import React from 'react';
import { portfolioData } from '../../data/portfolioData';
import SectionTitle from '../ui/SectionTitle';
import SkillCategoryCard from './SkillCategoryCard';
import { motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export default function SkillsSection() {
  const { skills } = portfolioData;
  const shouldReduceMotion = useReducedMotion();

  // Unified list of top tools for the quick toolbox
  const toolboxTech = [
    'Java', 'JavaScript', 'React.js', 'Spring Boot', 'MySQL', 
    'MongoDB', 'Node.js', 'Express.js', 'Git', 'GitHub', 
    'REST APIs', 'Postman', 'UI/UX Design', 'Tailwind CSS'
  ];

  return (
    <section id="skills" className="py-20 md:py-32 relative">
      
      {/* Background ambient light */}
      <div className="absolute top-[30%] right-[10%] w-72 h-72 rounded-full bg-accent-purple/5 blur-[120px] pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-6 md:px-8">
        
        {/* Title */}
        <SectionTitle title="Skills & Toolkit" subtitle="Expertise" align="center" />

        {/* Skills Category Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {skills.map((category, idx) => (
            <SkillCategoryCard
              key={category.category}
              category={category.category}
              icon={category.icon}
              description={category.description}
              skills={category.skills}
              delayIndex={idx}
            />
          ))}
        </div>

        {/* Interactive Toolbox Section */}
        <div className="mt-16 md:mt-24 p-6 md:p-8 rounded-2xl border border-border-subtle bg-surface-elevated/40 backdrop-blur-sm space-y-6 text-center select-none max-w-4xl mx-auto">
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-text-primary">Interactive Toolbox</h3>
            <p className="text-xs md:text-sm text-text-secondary max-w-xl mx-auto">
              A consolidated snapshot of libraries, languages, and developer platforms I deploy in projects.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {toolboxTech.map((tech, idx) => (
              <motion.span
                key={tech}
                whileHover={shouldReduceMotion ? {} : { scale: 1.05, y: -2 }}
                className="px-4 py-2 text-xs md:text-sm font-mono font-semibold rounded-xl border border-border-subtle bg-surface-secondary text-text-secondary hover:text-accent-blue hover:border-accent-blue/30 transition-colors shadow-sm"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
