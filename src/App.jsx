import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { motion as Motion, AnimatePresence, MotionConfig } from 'framer-motion';
import { ThemeProvider } from '@mui/material/styles';
import KeyboardArrowUpRoundedIcon from '@mui/icons-material/KeyboardArrowUpRounded';

import { portfolioData } from './data/portfolioData';
import { M3_SEEDS, applyM3TokensToDom, buildMuiTheme } from './theme/m3Theme';
import MaterialBackground from './components/MaterialBackground';
import MaterialNavbar from './components/MaterialNavbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import ContactSection from './components/ContactSection';

const SECTION_IDS = ['home', 'about', 'experience', 'projects', 'skills', 'contact'];

function getInitialThemeMode() {
  try {
    const saved = localStorage.getItem('m3-theme-mode');
    if (saved === 'light' || saved === 'dark') return saved;
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
  } catch {
    // Ignore storage access errors
  }
  return 'light';
}

function getInitialThemeSeed() {
  try {
    const saved = localStorage.getItem('m3-theme-seed');
    if (saved && M3_SEEDS[saved]) return saved;
  } catch {
    // Ignore storage access errors
  }
  return 'cobalt';
}

const App = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [themeMode, setThemeMode] = useState(getInitialThemeMode);
  const [themeSeed, setThemeSeed] = useState(getInitialThemeSeed);
  const [toastMessage, setToastMessage] = useState(null);

  // Sync Material 3 tokens & browser theme-color meta
  useEffect(() => {
    applyM3TokensToDom(themeSeed, themeMode);
    try {
      localStorage.setItem('m3-theme-mode', themeMode);
      localStorage.setItem('m3-theme-seed', themeSeed);
    } catch {
      // Ignore storage access errors
    }
  }, [themeSeed, themeMode]);

  const muiTheme = useMemo(() => buildMuiTheme(themeSeed, themeMode), [themeSeed, themeMode]);

  // Show Material 3 Snackbar feedback
  const notify = useCallback((message) => {
    setToastMessage({ id: Date.now(), text: message });
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 2800);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  // Efficient passive listener for FAB visibility
  useEffect(() => {
    const handleScroll = () => {
      const next = window.scrollY > 360;
      setShowScrollTop((prev) => (prev === next ? prev : next));
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Zero-layout-thrash IntersectionObserver for active section highlight
  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    if (!elements.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.05, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = useCallback((sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleMode = () => {
    setThemeMode((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      notify(`Switched to ${next === 'dark' ? 'Dark' : 'Light'} surface`);
      return next;
    });
  };

  const handleSelectSeed = (seedId) => {
    setThemeSeed(seedId);
    const seedName = M3_SEEDS[seedId]?.name || seedId;
    notify(`Applied ${seedName} palette`);
  };

  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider theme={muiTheme}>
        <div className="relative min-h-screen bg-[var(--md-sys-color-surface)] text-[var(--md-sys-color-on-surface)] overflow-x-clip">
          {/* Lag-Free Material 3 Ambient Tonal Background */}
          <MaterialBackground />

          {/* Adaptive Material 3 Navigation (Floating Top Bar + Mobile Bottom Bar) */}
          <MaterialNavbar
            activeSection={activeSection}
            scrollToSection={scrollToSection}
            personalData={portfolioData.personal}
            themeMode={themeMode}
            onToggleMode={handleToggleMode}
            themeSeed={themeSeed}
            onSelectSeed={handleSelectSeed}
          />

          {/* Main Content Sections */}
          <main className="relative z-10">
            <HeroSection
              personalData={portfolioData.personal}
              stats={portfolioData.stats}
              scrollToSection={scrollToSection}
            />

            <AboutSection
              education={portfolioData.education}
              skills={portfolioData.skills}
            />

            <ExperienceSection experienceData={portfolioData.experience} />

            <ProjectsSection projectsData={portfolioData.projects} />

            <SkillsSection skillsData={portfolioData.skills} />

            <ContactSection
              personalData={portfolioData.personal}
              onNotify={notify}
            />
          </main>

          {/* Material 3 Floating Action Button (Scroll to Top) */}
          <AnimatePresence>
            {showScrollTop && (
              <Motion.button
                type="button"
                initial={{ opacity: 0, scale: 0.8, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: 12 }}
                transition={{ duration: 0.22, ease: [0.05, 0.7, 0.1, 1] }}
                onClick={scrollToTop}
                aria-label="Scroll back to top"
                title="Back to top"
                className="m3-state-layer fixed bottom-24 right-4 md:bottom-6 md:right-6 z-40 w-13 h-13 rounded-2xl bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)] border border-[var(--md-sys-color-outline-variant)]/50 shadow-lg flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
              >
                <KeyboardArrowUpRoundedIcon sx={{ fontSize: 26 }} />
              </Motion.button>
            )}
          </AnimatePresence>

          {/* Material 3 Snackbar Notification */}
          <AnimatePresence>
            {toastMessage && (
              <Motion.div
                key={toastMessage.id}
                role="status"
                aria-live="polite"
                initial={{ opacity: 0, y: 16, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.96 }}
                transition={{ duration: 0.2, ease: [0.05, 0.7, 0.1, 1] }}
                className="fixed bottom-24 md:bottom-6 left-1/2 -translate-x-1/2 z-[70] px-5 py-3 rounded-2xl bg-[var(--md-sys-color-inverse-surface)] text-[var(--md-sys-color-inverse-on-surface)] text-xs sm:text-sm font-medium shadow-xl max-w-[90vw] whitespace-nowrap"
              >
                {toastMessage.text}
              </Motion.div>
            )}
          </AnimatePresence>
        </div>
      </ThemeProvider>
    </MotionConfig>
  );
};

export default App;
