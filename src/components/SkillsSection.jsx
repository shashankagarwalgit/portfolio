import React, { useState } from 'react';
import { motion as Motion } from 'framer-motion';
import PrecisionManufacturingRoundedIcon from '@mui/icons-material/PrecisionManufacturingRounded';
import DeveloperModeRoundedIcon from '@mui/icons-material/DeveloperModeRounded';
import PsychologyRoundedIcon from '@mui/icons-material/PsychologyRounded';
import { M3SectionHeader, M3SegmentedControl, M3LinearProgress } from './M3Primitives';

const SkillDomainCard = ({
  title,
  subtitle,
  items,
  icon,
  tone,
  viewMode,
  delay = 0,
}) => {
  const isTertiary = tone === 'tertiary';
  const badgeClasses = isTertiary
    ? 'bg-[var(--md-sys-color-tertiary-container)] text-[var(--md-sys-color-on-tertiary-container)]'
    : 'bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)]';
  const accentText = isTertiary
    ? 'text-[var(--md-sys-color-tertiary)]'
    : 'text-[var(--md-sys-color-primary)]';

  return (
    <Motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay, ease: [0.05, 0.7, 0.1, 1] }}
      className="m3-card-elevated p-6 sm:p-8"
    >
      <div className="flex items-center gap-4 mb-7">
        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${badgeClasses}`}>
          {React.createElement(icon, { sx: { fontSize: 24 } })}
        </div>
        <div>
          <h3 className="font-display text-xl font-bold text-[var(--md-sys-color-on-surface)]">
            {title}
          </h3>
          <p className="text-xs font-medium text-[var(--md-sys-color-on-surface-variant)] mt-0.5">
            {subtitle}
          </p>
        </div>
      </div>

      {viewMode === 'bars' ? (
        <div className="space-y-5">
          {items.map((skill, idx) => (
            <div key={skill.name} className="space-y-2">
              <div className="flex justify-between items-center gap-2 text-sm">
                <span className="font-semibold text-[var(--md-sys-color-on-surface)]">
                  {skill.name}
                </span>
                <span className={`font-mono-tech text-xs font-bold shrink-0 ${accentText}`}>
                  {skill.level}%
                </span>
              </div>
              <M3LinearProgress
                value={skill.level}
                delay={Math.min(idx * 0.05, 0.3)}
                tone={tone}
              />
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {items.map((skill) => (
            <div
              key={skill.name}
              className="p-3.5 rounded-2xl bg-[var(--md-sys-color-surface-container-high)] border border-[var(--md-sys-color-outline-variant)]/50 flex items-center justify-between gap-2"
            >
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-bold text-[var(--md-sys-color-on-surface)] truncate">
                  {skill.name}
                </p>
                {skill.tag && (
                  <p className="text-[11px] text-[var(--md-sys-color-on-surface-variant)] mt-0.5">
                    {skill.tag}
                  </p>
                )}
              </div>
              <span
                className={`font-mono-tech text-xs font-bold px-2.5 py-1 rounded-full shrink-0 ${badgeClasses}`}
              >
                {skill.level}%
              </span>
            </div>
          ))}
        </div>
      )}
    </Motion.div>
  );
};

const SkillsSection = ({ skillsData }) => {
  const [viewMode, setViewMode] = useState('bars');

  return (
    <section id="skills" className="py-20 sm:py-24 relative z-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <M3SectionHeader
          eyebrow="Technical Capabilities"
          icon={PsychologyRoundedIcon}
          title="Skills & Engineering Matrix"
          subtitle="Dual-domain technical proficiency across industrial chemical & nuclear systems and modern full-stack software development."
        />

        {/* M3 View Mode Segmented Control */}
        <div className="flex justify-center mb-10 sm:mb-12">
          <M3SegmentedControl
            options={[
              { id: 'bars', label: 'Proficiency Bars' },
              { id: 'grid', label: 'Competency Grid' },
            ]}
            value={viewMode}
            onChange={setViewMode}
            layoutId="skillsViewSegment"
            ariaLabel="Skills display mode"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          <SkillDomainCard
            title="Chemical & Nuclear Engineering"
            subtitle="NPCIL, Reliance RIL & IOCL Systems"
            items={skillsData.engineering}
            icon={PrecisionManufacturingRoundedIcon}
            tone="primary"
            viewMode={viewMode}
            delay={0}
          />

          <SkillDomainCard
            title="Full-Stack Web Development"
            subtitle="React 19, JavaScript, Material 3 & Cloud"
            items={skillsData.webDevelopment}
            icon={DeveloperModeRoundedIcon}
            tone="tertiary"
            viewMode={viewMode}
            delay={0.08}
          />
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
