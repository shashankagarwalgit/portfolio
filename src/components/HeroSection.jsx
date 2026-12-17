import React, { useState, useEffect } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import VerifiedUserRoundedIcon from '@mui/icons-material/VerifiedUserRounded';
import ScienceRoundedIcon from '@mui/icons-material/ScienceRounded';
import TerminalRoundedIcon from '@mui/icons-material/TerminalRounded';
import BoltRoundedIcon from '@mui/icons-material/BoltRounded';
import { M3Button, M3IconButton } from './M3Primitives';

const STAT_TONE_STYLES = {
  primary: 'bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)]',
  secondary: 'bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)]',
  tertiary: 'bg-[var(--md-sys-color-tertiary-container)] text-[var(--md-sys-color-on-tertiary-container)]',
};

const HeroSection = ({ personalData, stats, scrollToSection }) => {
  const subtitles = personalData.subtitles || [personalData.title];
  const [subtitleIdx, setSubtitleIdx] = useState(0);
  const [imgStage, setImgStage] = useState(0); // 0: primary, 1: fallback, 2: monogram
  const [imgLoaded, setImgLoaded] = useState(false);

  useEffect(() => {
    if (subtitles.length <= 1) return;
    const interval = setInterval(() => {
      setSubtitleIdx((prev) => (prev + 1) % subtitles.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [subtitles.length]);

  const handleImgError = () => {
    setImgLoaded(false);
    setImgStage((prev) => (prev < 2 ? prev + 1 : 2));
  };

  return (
    <section
      id="home"
      className="relative pt-28 pb-16 sm:pt-32 sm:pb-24 min-h-[min(100svh,880px)] flex items-center justify-center"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Hero Content */}
          <Motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.05, 0.7, 0.1, 1] }}
            className="lg:col-span-7 min-w-0 flex flex-col items-start space-y-6"
          >
            {/* Dynamic Material 3 Role Ticker Pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[var(--md-sys-color-surface-container-high)] border border-[var(--md-sys-color-outline-variant)] max-w-full">
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[var(--md-sys-color-primary)]" />
              </span>
              <div className="overflow-hidden h-5 flex items-center">
                <AnimatePresence mode="wait">
                  <Motion.span
                    key={subtitleIdx}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: [0.2, 0, 0, 1] }}
                    className="text-xs sm:text-[13px] font-semibold text-[var(--md-sys-color-on-surface)] truncate"
                  >
                    {subtitles[subtitleIdx]}
                  </Motion.span>
                </AnimatePresence>
              </div>
            </div>

            {/* Expressive Material 3 Display Headline */}
            <div className="space-y-3">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold text-[var(--md-sys-color-on-surface)] tracking-tight leading-[1.08]">
                Hi, I&apos;m{' '}
                <span className="text-[var(--md-sys-color-primary)] inline-block">
                  {personalData.name}
                </span>
              </h1>
              <p className="font-display text-lg sm:text-xl lg:text-2xl font-bold text-[var(--md-sys-color-on-surface-variant)] leading-snug">
                {personalData.title.replace("Grade 'C'", "Grade\u00A0'C'")}
              </p>
            </div>

            {/* Bio Summary */}
            <p className="text-[var(--md-sys-color-on-surface-variant)] text-sm sm:text-base leading-relaxed max-w-2xl">
              {personalData.bio}
            </p>

            {/* Material 3 Action Buttons Row */}
            <div className="flex flex-wrap items-center gap-3 pt-1 w-full">
              <M3Button
                variant="filled"
                size="lg"
                onClick={() => scrollToSection('experience')}
                className="group"
              >
                <span>View Experience</span>
                <ArrowForwardRoundedIcon
                  sx={{ fontSize: 19 }}
                  className="group-hover:translate-x-0.5 transition-transform"
                />
              </M3Button>

              <M3Button
                variant="tonal"
                size="lg"
                onClick={() => scrollToSection('projects')}
              >
                <TerminalRoundedIcon sx={{ fontSize: 19 }} />
                <span>Projects</span>
              </M3Button>

              <M3Button
                variant="outlined"
                size="lg"
                onClick={() => scrollToSection('contact')}
              >
                <span>Contact</span>
              </M3Button>

              <div className="flex items-center gap-2 sm:ml-auto lg:ml-1">
                <M3IconButton
                  href={personalData.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  ariaLabel="GitHub Profile"
                  title="GitHub"
                  variant="outlined"
                >
                  <GitHubIcon sx={{ fontSize: 20 }} />
                </M3IconButton>
                <M3IconButton
                  href={personalData.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  ariaLabel="LinkedIn Profile"
                  title="LinkedIn"
                  variant="outlined"
                >
                  <LinkedInIcon sx={{ fontSize: 20 }} />
                </M3IconButton>
              </div>
            </div>

            {/* Material 3 Tonal Metrics Bento */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 w-full">
              {stats.map((stat, idx) => (
                <Motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.12 + idx * 0.07,
                    ease: [0.05, 0.7, 0.1, 1],
                  }}
                  className="m3-card-elevated !rounded-2xl p-3.5 sm:p-4 flex flex-col justify-between"
                >
                  <span
                    className={`w-2.5 h-2.5 rounded-full mb-2.5 ${
                      STAT_TONE_STYLES[stat.tone] || STAT_TONE_STYLES.primary
                    }`}
                  />
                  <span className="font-display font-mono-tech text-lg sm:text-xl font-extrabold text-[var(--md-sys-color-on-surface)] tracking-tight">
                    {stat.value}
                  </span>
                  <span className="text-xs font-semibold text-[var(--md-sys-color-on-surface)] mt-0.5">
                    {stat.label}
                  </span>
                  <span className="text-[11px] text-[var(--md-sys-color-on-surface-variant)] leading-tight mt-0.5">
                    {stat.sub}
                  </span>
                </Motion.div>
              ))}
            </div>
          </Motion.div>

          {/* Right Hero Portrait — Material 3 Expressive Frame */}
          <Motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.05, 0.7, 0.1, 1] }}
            className="lg:col-span-5 min-w-0 flex justify-center mt-4 lg:mt-0"
          >
            <div className="relative w-full max-w-[330px] sm:max-w-[370px]">
              {/* Tonal Tilted Backplate */}
              <div
                aria-hidden="true"
                className="absolute inset-2 rounded-[36px] bg-[var(--md-sys-color-primary-container)] -rotate-3 transition-transform duration-500"
              />

              {/* Rotating M3 Expressive Scalloped Stamp with Centered Bolt Icon */}
              <div
                aria-hidden="true"
                className="absolute -top-3 -right-2 sm:-top-5 sm:-right-5 w-14 h-14 sm:w-16 sm:h-16 z-20 flex items-center justify-center text-[var(--md-sys-color-on-tertiary-container)]"
              >
                <svg
                  viewBox="0 0 100 100"
                  className="m3-slow-orbit absolute inset-0 w-full h-full text-[var(--md-sys-color-tertiary-container)] drop-shadow-sm"
                >
                  <path
                    fill="currentColor"
                    d="M50 3C57 3 62 11 69 13C76 15 84 11 89 16C94 21 90 29 92 36C94 43 100 48 100 55C100 62 94 67 92 74C90 81 94 89 89 94C84 99 76 95 69 97C62 99 57 100 50 100C43 100 38 99 31 97C24 95 16 99 11 94C6 89 10 81 8 74C6 67 0 62 0 55C0 48 6 43 8 36C10 29 6 21 11 16C16 11 24 15 31 13C38 11 43 3 50 3Z"
                  />
                </svg>
                <BoltRoundedIcon sx={{ fontSize: 24 }} className="relative z-10" />
              </div>

              {/* Main Elevated Portrait Card */}
              <div className="relative z-10 p-3 rounded-[34px] bg-[var(--md-sys-color-surface-container-lowest)] border border-[var(--md-sys-color-outline-variant)] shadow-lg overflow-hidden group">
                {/* Dual-Core Floating Pill */}
                <div className="absolute top-5 left-5 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--md-sys-color-tertiary-container)] text-[var(--md-sys-color-on-tertiary-container)] text-[11px] font-bold shadow-xs">
                  <ScienceRoundedIcon sx={{ fontSize: 14 }} />
                  <span>Chem Eng. × Full-Stack</span>
                </div>

                {/* Portrait Image with Tonal Placeholder & Fallback Chain */}
                <div className="relative rounded-[24px] overflow-hidden bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)] aspect-[4/4.6]">
                  {(!imgLoaded || imgStage >= 2) && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="font-display text-6xl font-extrabold">
                        {personalData.firstName.charAt(0)}
                        {personalData.lastName.charAt(0)}
                      </span>
                      <span className="text-xs font-semibold mt-2 opacity-80">
                        {personalData.name}
                      </span>
                    </div>
                  )}

                  {imgStage < 2 && (
                    <img
                      src={imgStage === 0 ? personalData.avatar : personalData.avatarFallback}
                      alt={personalData.name}
                      onLoad={() => setImgLoaded(true)}
                      onError={handleImgError}
                      className={`relative z-10 w-full h-full object-cover object-top transition-all duration-500 group-hover:scale-[1.03] ${
                        imgLoaded ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  )}
                </div>

                {/* Floating Material 3 Identity Banner */}
                <div className="mt-3 p-3.5 rounded-[22px] bg-[var(--md-sys-color-surface-container-low)] border border-[var(--md-sys-color-outline-variant)]/60 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)] flex items-center justify-center shrink-0">
                    <VerifiedUserRoundedIcon sx={{ fontSize: 20 }} />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-xs sm:text-sm font-bold text-[var(--md-sys-color-on-surface)] truncate">
                      NPCIL Executive Trainee
                    </p>
                    <p className="text-[11px] font-medium text-[var(--md-sys-color-on-surface-variant)] truncate">
                      Scientific Officer Grade &apos;C&apos; • India
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
