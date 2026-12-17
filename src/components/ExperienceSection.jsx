import React, { useState, useRef } from 'react';
import { motion as Motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import WorkHistoryRoundedIcon from '@mui/icons-material/WorkHistoryRounded';
import BoltRoundedIcon from '@mui/icons-material/BoltRounded';
import FactoryRoundedIcon from '@mui/icons-material/FactoryRounded';
import ScienceRoundedIcon from '@mui/icons-material/ScienceRounded';
import CodeRoundedIcon from '@mui/icons-material/CodeRounded';
import BusinessRoundedIcon from '@mui/icons-material/BusinessRounded';
import CalendarTodayRoundedIcon from '@mui/icons-material/CalendarTodayRounded';
import LocationOnRoundedIcon from '@mui/icons-material/LocationOnRounded';
import { M3SectionHeader, M3FilterChip } from './M3Primitives';

const ICON_MAP = {
  Nuclear: BoltRoundedIcon,
  Industry: FactoryRoundedIcon,
  Refinery: ScienceRoundedIcon,
  Code: CodeRoundedIcon,
};

const TONE_BADGE = {
  primary: 'bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)] border-[var(--md-sys-color-primary)]/30',
  secondary: 'bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] border-[var(--md-sys-color-secondary)]/30',
  tertiary: 'bg-[var(--md-sys-color-tertiary-container)] text-[var(--md-sys-color-on-tertiary-container)] border-[var(--md-sys-color-tertiary)]/30',
};

const ExperienceSection = ({ experienceData }) => {
  const [trackFilter, setTrackFilter] = useState('all');
  const timelineRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 78%', 'end 65%'],
  });
  const spineScaleY = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 28,
    restDelta: 0.001,
  });

  const filteredExperience =
    trackFilter === 'all'
      ? experienceData
      : experienceData.filter((exp) => exp.category === trackFilter);

  return (
    <section id="experience" className="py-20 sm:py-24 relative z-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <M3SectionHeader
          eyebrow="Career Timeline"
          icon={WorkHistoryRoundedIcon}
          title="Engineering & Software Experience"
          subtitle="Hands-on experience across Nuclear Power Systems (NPCIL), Gas Cracking Operations (Reliance Industries Ltd.), Petroleum Refining (IOCL), and Full-Stack Architecture."
        />

        {/* Track Filter Chips */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          <M3FilterChip
            label="All Milestones"
            selected={trackFilter === 'all'}
            onClick={() => setTrackFilter('all')}
          />
          <M3FilterChip
            label="Nuclear & Process Eng."
            selected={trackFilter === 'engineering'}
            onClick={() => setTrackFilter('engineering')}
          />
          <M3FilterChip
            label="Software Engineering"
            selected={trackFilter === 'software'}
            onClick={() => setTrackFilter('software')}
          />
        </div>

        {/* Interactive Timeline Container */}
        <div ref={timelineRef} className="relative ml-4 md:ml-36 space-y-8 sm:space-y-10">
          {/* Background Static Rail */}
          <div
            aria-hidden="true"
            className="absolute left-0 top-2 bottom-2 w-0.5 bg-[var(--md-sys-color-outline-variant)]"
          />

          {/* Scroll-Driven Material 3 Primary Progress Rail */}
          <Motion.div
            aria-hidden="true"
            style={{ scaleY: spineScaleY, transformOrigin: 'top center' }}
            className="absolute left-0 top-2 bottom-2 w-0.5 bg-[var(--md-sys-color-primary)]"
          />

          <AnimatePresence mode="popLayout">
            {filteredExperience.map((exp, idx) => {
              const IconComp = ICON_MAP[exp.icon] || WorkHistoryRoundedIcon;
              const badgeStyle = TONE_BADGE[exp.tone] || TONE_BADGE.primary;

              return (
                <Motion.article
                  key={exp.id || exp.company}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.5,
                    delay: Math.min(idx * 0.08, 0.24),
                    ease: [0.05, 0.7, 0.1, 1],
                  }}
                  className="relative pl-8 md:pl-11 group"
                >
                  {/* Timeline Node Icon */}
                  <div
                    className={`absolute -left-[21px] top-2 w-10 h-10 rounded-2xl border flex items-center justify-center shadow-xs transition-transform duration-300 group-hover:scale-105 ${badgeStyle}`}
                  >
                    <IconComp sx={{ fontSize: 19 }} />
                  </div>

                  {/* Desktop Left Period & Type Column */}
                  <div className="hidden md:flex flex-col items-end absolute -left-44 top-2.5 w-36 text-right pr-2">
                    <span className="font-mono-tech text-xs font-bold text-[var(--md-sys-color-primary)]">
                      {exp.period}
                    </span>
                    <span className="text-[11px] font-medium text-[var(--md-sys-color-on-surface-variant)] mt-0.5 leading-snug">
                      {exp.type}
                    </span>
                  </div>

                  {/* Material 3 Elevated Milestone Card */}
                  <div className="m3-card-elevated p-5 sm:p-7">
                    {/* Mobile Date & Domain Header */}
                    <div className="md:hidden flex flex-wrap items-center gap-2 text-xs font-semibold mb-3">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)]">
                        <CalendarTodayRoundedIcon sx={{ fontSize: 12 }} />
                        <span>{exp.period}</span>
                      </span>
                      <span className="text-[var(--md-sys-color-on-surface-variant)]">
                        {exp.type}
                      </span>
                    </div>

                    {/* Role, Company & Location */}
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 pb-4 mb-4 border-b border-[var(--md-sys-color-outline-variant)]/60">
                      <div>
                        <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--md-sys-color-on-surface)]">
                          {exp.role}
                        </h3>
                        <div className="flex items-center gap-2 text-sm font-semibold text-[var(--md-sys-color-primary)] mt-1">
                          <BusinessRoundedIcon sx={{ fontSize: 17 }} />
                          <span>{exp.company}</span>
                        </div>
                      </div>

                      <div className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full bg-[var(--md-sys-color-surface-container-high)] text-[var(--md-sys-color-on-surface-variant)] w-fit shrink-0">
                        <LocationOnRoundedIcon sx={{ fontSize: 14 }} />
                        <span>{exp.location}</span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-[var(--md-sys-color-on-surface-variant)] leading-relaxed mb-4">
                      {exp.description}
                    </p>

                    {/* Key Points */}
                    <ul className="space-y-2 mb-5">
                      {exp.keyPoints.map((point, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-sm text-[var(--md-sys-color-on-surface)]"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[var(--md-sys-color-primary)] mt-2 shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Material 3 Assist Skill Chips */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {exp.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 rounded-xl text-xs font-medium bg-[var(--md-sys-color-surface-container-high)] text-[var(--md-sys-color-on-surface-variant)] border border-[var(--md-sys-color-outline-variant)]/40"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </Motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
