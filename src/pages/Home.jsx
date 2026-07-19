import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../components/sections/Hero';
import AboutSection from '../components/sections/AboutSection';
import SkillsSection from '../components/sections/SkillsSection';
import ProjectGrid from '../components/projects/ProjectGrid';
import ExperienceTimeline from '../components/sections/ExperienceTimeline';
import EducationTimeline from '../components/sections/EducationTimeline';
import CertificationGrid from '../components/sections/CertificationGrid';
import AchievementsSection from '../components/sections/AchievementsSection';
import ResumeSection from '../components/sections/ResumeSection';
import ContactSection from '../components/sections/ContactSection';

export default function Home() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.querySelector(hash);
      if (element) {
        // Wait a slight fraction for browser render layout shifts to settle
        const timer = setTimeout(() => {
          const offset = 80;
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - offset;

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }, 120);
        return () => clearTimeout(timer);
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [hash]);

  return (
    <div className="space-y-6 md:space-y-12">
      <Hero />
      <AboutSection />
      <SkillsSection />
      <ProjectGrid />
      <ExperienceTimeline />
      <EducationTimeline />
      <CertificationGrid />
      <AchievementsSection />
      <ResumeSection />
      <ContactSection />
    </div>
  );
}
