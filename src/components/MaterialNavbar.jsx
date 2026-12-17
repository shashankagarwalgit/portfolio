import React, { useState, useEffect, useRef } from 'react';
import { motion as Motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
import PersonRoundedIcon from '@mui/icons-material/PersonRounded';
import WorkHistoryRoundedIcon from '@mui/icons-material/WorkHistoryRounded';
import AppsRoundedIcon from '@mui/icons-material/AppsRounded';
import PsychologyRoundedIcon from '@mui/icons-material/PsychologyRounded';
import MailRoundedIcon from '@mui/icons-material/MailRounded';
import PaletteRoundedIcon from '@mui/icons-material/PaletteRounded';
import LightModeRoundedIcon from '@mui/icons-material/LightModeRounded';
import DarkModeRoundedIcon from '@mui/icons-material/DarkModeRounded';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import { M3_SEEDS } from '../theme/m3Theme';
import { M3Button, M3IconButton } from './M3Primitives';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', mobileLabel: 'Home', Icon: HomeRoundedIcon },
  { id: 'about', label: 'About', mobileLabel: 'About', Icon: PersonRoundedIcon },
  { id: 'experience', label: 'Experience', mobileLabel: 'Work', Icon: WorkHistoryRoundedIcon },
  { id: 'projects', label: 'Projects', mobileLabel: 'Apps', Icon: AppsRoundedIcon },
  { id: 'skills', label: 'Skills', mobileLabel: 'Skills', Icon: PsychologyRoundedIcon },
  { id: 'contact', label: 'Contact', mobileLabel: 'Contact', Icon: MailRoundedIcon },
];

const MaterialNavbar = ({
  activeSection,
  scrollToSection,
  personalData,
  themeMode,
  onToggleMode,
  themeSeed,
  onSelectSeed,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [studioOpen, setStudioOpen] = useState(false);
  const studioRef = useRef(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 24;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!studioOpen) return;
    const handleOutside = (e) => {
      if (studioRef.current && !studioRef.current.contains(e.target)) {
        setStudioOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') setStudioOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [studioOpen]);

  const activeSeedObj = M3_SEEDS[themeSeed] || M3_SEEDS.cobalt;

  return (
    <>
      {/* Top Edge M3 Scroll Progress Indicator */}
      <Motion.div
        aria-hidden="true"
        style={{ scaleX, transformOrigin: 'left center' }}
        className="fixed top-0 left-0 right-0 h-[3px] z-[60] bg-[var(--md-sys-color-primary)]"
      />

      {/* Floating Material 3 Top App Bar */}
      <header className="fixed top-0 left-0 right-0 z-50 flex justify-center px-3 sm:px-6 pt-[max(12px,env(safe-area-inset-top))] pointer-events-none">
        <Motion.nav
          aria-label="Primary Navigation"
          initial={{ y: -10 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.35, ease: [0.05, 0.7, 0.1, 1] }}
          className={`pointer-events-auto w-full max-w-6xl rounded-full px-3 sm:px-5 py-2 flex items-center justify-between gap-2 transition-all duration-300 ${
            scrolled
              ? 'bg-[var(--md-sys-color-surface-container-high)] border border-[var(--md-sys-color-outline-variant)] shadow-md'
              : 'bg-[var(--md-sys-color-surface-container-low)]/95 border border-[var(--md-sys-color-outline-variant)]/75 shadow-sm'
          }`}
        >
          {/* Brand Monogram & Name */}
          <button
            type="button"
            onClick={() => scrollToSection('home')}
            className="flex items-center gap-2.5 px-1.5 py-1 rounded-full cursor-pointer group focus-visible:outline-none"
          >
            <div className="w-9 h-9 rounded-xl bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)] font-display font-extrabold text-base flex items-center justify-center shadow-xs group-hover:rounded-full transition-all duration-300">
              {personalData.firstName.charAt(0)}
            </div>
            <span className="font-display font-bold text-sm sm:text-base tracking-tight text-[var(--md-sys-color-on-surface)] whitespace-nowrap">
              {personalData.name}
              <span className="text-[var(--md-sys-color-primary)]">.</span>
            </span>
          </button>

          {/* Desktop / Tablet Pill Links */}
          <div className="hidden md:flex items-center gap-0.5 bg-[var(--md-sys-color-surface-container)] p-1 rounded-full border border-[var(--md-sys-color-outline-variant)]/60">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`relative px-3.5 lg:px-4 py-2 rounded-full text-xs lg:text-sm font-semibold transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? 'text-[var(--md-sys-color-on-secondary-container)]'
                      : 'text-[var(--md-sys-color-on-surface-variant)] hover:text-[var(--md-sys-color-on-surface)]'
                  }`}
                >
                  {isActive && (
                    <Motion.span
                      layoutId="m3DesktopNavPill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[var(--md-sys-color-secondary-container)] shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Right Controls: Material You Palette Studio + Light/Dark Toggle + CTA */}
          <div className="flex items-center gap-1.5 sm:gap-2 relative" ref={studioRef}>
            {/* Material You Seed Picker Trigger */}
            <button
              type="button"
              onClick={() => setStudioOpen((prev) => !prev)}
              aria-expanded={studioOpen}
              aria-label="Material You Theme Colors"
              title={`Theme: ${activeSeedObj.name}`}
              className="m3-state-layer inline-flex items-center gap-2 min-h-[40px] px-3 py-1.5 rounded-full bg-[var(--md-sys-color-surface-container)] border border-[var(--md-sys-color-outline-variant)] text-[var(--md-sys-color-on-surface)] cursor-pointer text-xs font-semibold"
            >
              <PaletteRoundedIcon sx={{ fontSize: 18, color: 'var(--md-sys-color-primary)' }} />
              <span className="hidden lg:inline">{activeSeedObj.name}</span>
              <span
                className="w-3 h-3 rounded-full border border-[var(--md-sys-color-outline-variant)]"
                style={{ backgroundColor: 'var(--md-sys-color-primary)' }}
              />
            </button>

            {/* Light / Dark Mode Switch */}
            <M3IconButton
              onClick={onToggleMode}
              ariaLabel={themeMode === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
              title={themeMode === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
              className="!w-10 !h-10"
            >
              {themeMode === 'dark' ? (
                <LightModeRoundedIcon sx={{ fontSize: 20 }} />
              ) : (
                <DarkModeRoundedIcon sx={{ fontSize: 20 }} />
              )}
            </M3IconButton>

            {/* Desktop Primary CTA */}
            <div className="hidden xl:block">
              <M3Button
                variant="filled"
                size="sm"
                onClick={() => scrollToSection('contact')}
              >
                Get In Touch
              </M3Button>
            </div>

            {/* Material You Dynamic Color Studio Popover */}
            <AnimatePresence>
              {studioOpen && (
                <Motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  transition={{ duration: 0.2, ease: [0.05, 0.7, 0.1, 1] }}
                  role="dialog"
                  aria-label="Material You Theme Studio"
                  className="absolute right-0 top-13 w-72 sm:w-80 p-4 rounded-3xl bg-[var(--md-sys-color-surface-container-high)] border border-[var(--md-sys-color-outline-variant)] shadow-xl z-50"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="font-display text-sm font-bold text-[var(--md-sys-color-on-surface)]">
                        Material You Studio
                      </p>
                      <p className="text-[11px] text-[var(--md-sys-color-on-surface-variant)]">
                        Dynamic Material 3 tonal palette
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={onToggleMode}
                      className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] cursor-pointer"
                    >
                      {themeMode === 'dark' ? 'Dark' : 'Light'}
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-2">
                    {Object.values(M3_SEEDS).map((seed) => {
                      const isSelected = seed.id === themeSeed;
                      return (
                        <button
                          key={seed.id}
                          type="button"
                          onClick={() => {
                            onSelectSeed(seed.id);
                            setStudioOpen(false);
                          }}
                          className={`m3-state-layer w-full flex items-center justify-between p-2.5 rounded-2xl border text-left cursor-pointer transition-colors ${
                            isSelected
                              ? 'bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)] border-[var(--md-sys-color-primary)]/40'
                              : 'bg-[var(--md-sys-color-surface-container-low)] text-[var(--md-sys-color-on-surface)] border-transparent hover:border-[var(--md-sys-color-outline-variant)]'
                          }`}
                        >
                          <div className="flex items-center gap-3 relative z-10">
                            {/* Material You tri-tone color wheel swatch */}
                            <span className="relative w-8 h-8 rounded-full overflow-hidden border border-black/10 shrink-0 grid grid-cols-2 grid-rows-2">
                              <span
                                className="col-span-2"
                                style={{ backgroundColor: seed.swatch[0] }}
                              />
                              <span style={{ backgroundColor: seed.swatch[1] }} />
                              <span style={{ backgroundColor: seed.swatch[2] }} />
                            </span>
                            <div>
                              <p className="text-xs font-bold leading-tight">{seed.name}</p>
                              <p className="text-[11px] opacity-75">{seed.tagline}</p>
                            </div>
                          </div>
                          {isSelected && (
                            <CheckRoundedIcon
                              sx={{ fontSize: 18 }}
                              className="relative z-10 shrink-0"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </Motion.div>
              )}
            </AnimatePresence>
          </div>
        </Motion.nav>
      </header>

      {/* Mobile Material 3 Bottom Navigation Bar (< md) */}
      <nav
        aria-label="Mobile Navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[var(--md-sys-color-surface-container)] border-t border-[var(--md-sys-color-outline-variant)] px-1 pt-1.5 pb-[max(8px,env(safe-area-inset-bottom))] shadow-[0_-4px_20px_rgba(0,0,0,0.08)]"
      >
        <div className="flex items-center justify-around max-w-lg mx-auto">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className="flex-1 flex flex-col items-center justify-center gap-1 py-1 min-h-[52px] cursor-pointer focus-visible:outline-none group"
              >
                <span className="relative flex items-center justify-center w-12 h-7 rounded-full">
                  {isActive && (
                    <Motion.span
                      layoutId="m3MobileNavPill"
                      transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[var(--md-sys-color-secondary-container)]"
                    />
                  )}
                  {React.createElement(item.Icon, {
                    sx: { fontSize: 20 },
                    className: `relative z-10 transition-colors ${
                      isActive
                        ? 'text-[var(--md-sys-color-on-secondary-container)]'
                        : 'text-[var(--md-sys-color-on-surface-variant)]'
                    }`,
                  })}
                </span>
                <span
                  className={`text-[10px] leading-none tracking-tight transition-colors ${
                    isActive
                      ? 'font-bold text-[var(--md-sys-color-on-surface)]'
                      : 'font-medium text-[var(--md-sys-color-on-surface-variant)]'
                  }`}
                >
                  {item.mobileLabel}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};

export default MaterialNavbar;
