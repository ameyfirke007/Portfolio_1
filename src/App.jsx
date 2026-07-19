import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ScrollProgress from './components/layout/ScrollProgress';
import BackToTop from './components/layout/BackToTop';
import AnimatedBackground from './components/ui/AnimatedBackground';
import Home from './pages/Home';
import ProjectDetail from './pages/ProjectDetail';
import NotFound from './pages/NotFound';
import { Toaster } from 'react-hot-toast';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="relative min-h-screen flex flex-col justify-between overflow-x-hidden selection:bg-accent-blue/30 selection:text-white">
      {/* Scroll Reading Progress Bar */}
      <ScrollProgress />

      {/* Global Toast notifications layer */}
      <Toaster position="bottom-right" reverseOrder={false} />

      {/* Canvas Background Layer (Glows, Grids, Noise) */}
      <AnimatedBackground />

      {/* Header Sticky Navbar */}
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      {/* Responsive Viewport Content */}
      <main className="flex-grow w-full max-w-[1280px] mx-auto px-6 md:px-8 pt-20">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      {/* Page Ending Footer */}
      <Footer />

      {/* Scroll Back To Top Indicator button */}
      <BackToTop />
    </div>
  );
}
