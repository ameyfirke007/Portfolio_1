import React, { useState } from 'react';
import { portfolioData } from '../../data/portfolioData';
import SectionTitle from '../ui/SectionTitle';
import ProjectFilter from './ProjectFilter';
import ProjectCard from './ProjectCard';
import { motion, AnimatePresence } from 'framer-motion';

export default function ProjectGrid() {
  const { projects } = portfolioData;
  const [activeCategory, setActiveCategory] = useState('All');

  // Extract unique categories, prefix with 'All'
  const filterCategories = ['All', 'Full Stack', 'Mobile', 'AI/ML'];

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="projects" className="py-20 md:py-32 relative">
      
      {/* Background ambient light */}
      <div className="absolute top-[40%] left-[5%] w-80 h-80 rounded-full bg-accent-blue/5 blur-[130px] pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-6 md:px-8">
        
        {/* Title */}
        <SectionTitle
          title="Selected Projects"
          subtitle="Proof of Work"
          align="center"
        />

        {/* Introduction */}
        <p className="text-sm md:text-base text-text-secondary leading-relaxed max-w-2xl mx-auto text-center mb-10 -mt-6">
          These projects showcase software planning, system integrations, database design constraints, and UI development using modern web technologies.
        </p>

        {/* Categories filters */}
        <ProjectFilter
          categories={filterCategories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />

        {/* Projects Grid layout */}
        <motion.div
          layout
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              // Decide layout based on index or featured flag
              const isFirstFeatured = project.featured;
              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className={isFirstFeatured ? 'lg:col-span-2' : ''}
                >
                  <ProjectCard
                    project={project}
                    layout={isFirstFeatured ? 'featured' : 'standard'}
                  />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
