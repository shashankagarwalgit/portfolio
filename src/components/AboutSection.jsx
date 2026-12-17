import React, { useState } from 'react';
import { motion as Motion } from 'framer-motion';
import SchoolRoundedIcon from '@mui/icons-material/SchoolRounded';
import CodeRoundedIcon from '@mui/icons-material/CodeRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import AutoAwesomeMosaicRoundedIcon from '@mui/icons-material/AutoAwesomeMosaicRounded';
import { M3SectionHeader, M3SegmentedControl } from './M3Primitives';

const AboutSection = ({ education, skills }) => {
  const [activeTab, setActiveTab] = useState('all');

  const tabOptions = [
    { id: 'all', label: 'Overview' },
    { id: 'engineering', label: 'Chemical & Nuclear' },
    { id: 'web', label: 'Web Software' },
  ];

  return (
    <section id="about" className="py-20 sm:py-24 relative z-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <M3SectionHeader
          eyebrow="Overview & Focus"
          icon={AutoAwesomeMosaicRoundedIcon}
          title="Nuclear Power Systems & Software Architecture"
          subtitle="Combining chemical engineering and nuclear power plant systems expertise with modern full-stack web software engineering."
        />

        {/* Material 3 Segmented Control */}
        <div className="flex justify-center mb-10 sm:mb-12">
          <M3SegmentedControl
            options={tabOptions}
            value={activeTab}
            onChange={setActiveTab}
            layoutId="aboutSegmentPill"
            ariaLabel="Domain focus filter"
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8">
          {/* Card 1: Nuclear & Chemical Engineering */}
          {(activeTab === 'all' || activeTab === 'engineering') && (
            <Motion.article
              layout
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, ease: [0.05, 0.7, 0.1, 1] }}
              className={`m3-card-elevated p-6 sm:p-8 flex flex-col justify-between ${
                activeTab === 'all' ? 'md:col-span-6' : 'md:col-span-12'
              }`}
            >
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)] flex items-center justify-center shrink-0">
                    <SchoolRoundedIcon sx={{ fontSize: 28 }} />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-[var(--md-sys-color-on-surface)]">
                      Nuclear &amp; Chemical Engineering
                    </h3>
                    <p className="text-sm text-[var(--md-sys-color-on-surface-variant)] font-medium">
                      NPCIL Executive Trainee &amp; B.Tech Degree
                    </p>
                  </div>
                </div>

                {education.map((edu, idx) => (
                  <div key={idx} className="space-y-4">
                    <h4 className="font-display text-base sm:text-lg font-bold text-[var(--md-sys-color-primary)]">
                      {edu.degree}
                    </h4>
                    <p className="text-sm text-[var(--md-sys-color-on-surface-variant)] leading-relaxed">
                      {edu.description}
                    </p>

                    <div className="pt-2">
                      <p className="text-xs font-bold uppercase tracking-wider text-[var(--md-sys-color-on-surface-variant)] mb-3">
                        Key Focus Areas
                      </p>
                      <ul className="space-y-2.5">
                        {edu.highlights.map((item, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2.5 text-sm text-[var(--md-sys-color-on-surface)]"
                          >
                            <CheckCircleRoundedIcon
                              sx={{ fontSize: 18, color: 'var(--md-sys-color-primary)' }}
                              className="mt-0.5 shrink-0"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>

              {/* Engineering Assist Chips */}
              <div className="mt-8 pt-5 border-t border-[var(--md-sys-color-outline-variant)]/60 flex flex-wrap gap-2">
                {skills.engineering.slice(0, 5).map((skill, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 rounded-xl text-xs font-semibold bg-[var(--md-sys-color-surface-container-high)] text-[var(--md-sys-color-on-surface)] border border-[var(--md-sys-color-outline-variant)]/50"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </Motion.article>
          )}

          {/* Card 2: Full Stack Software Development */}
          {(activeTab === 'all' || activeTab === 'web') && (
            <Motion.article
              layout
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.05, 0.7, 0.1, 1] }}
              className={`m3-card-elevated p-6 sm:p-8 flex flex-col justify-between ${
                activeTab === 'all' ? 'md:col-span-6' : 'md:col-span-12'
              }`}
            >
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-[var(--md-sys-color-tertiary-container)] text-[var(--md-sys-color-on-tertiary-container)] flex items-center justify-center shrink-0">
                    <CodeRoundedIcon sx={{ fontSize: 28 }} />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-[var(--md-sys-color-on-surface)]">
                      Full-Stack Software Development
                    </h3>
                    <p className="text-sm text-[var(--md-sys-color-on-surface-variant)] font-medium">
                      React 19, JavaScript &amp; Web Systems
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-display text-base sm:text-lg font-bold text-[var(--md-sys-color-tertiary)]">
                    Modern Frontend &amp; Web Ecosystems
                  </h4>
                  <p className="text-sm text-[var(--md-sys-color-on-surface-variant)] leading-relaxed">
                    Proven experience designing responsive, high-performance web applications using modern JavaScript, React 19, clean state management, and Material 3 design systems.
                  </p>

                  <div className="pt-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-[var(--md-sys-color-on-surface-variant)] mb-3">
                      Core Development Strengths
                    </p>
                    <ul className="space-y-2.5">
                      <li className="flex items-start gap-2.5 text-sm text-[var(--md-sys-color-on-surface)]">
                        <CheckCircleRoundedIcon
                          sx={{ fontSize: 18, color: 'var(--md-sys-color-tertiary)' }}
                          className="mt-0.5 shrink-0"
                        />
                        <span>Interactive React Application Architecture &amp; State Management</span>
                      </li>
                      <li className="flex items-start gap-2.5 text-sm text-[var(--md-sys-color-on-surface)]">
                        <CheckCircleRoundedIcon
                          sx={{ fontSize: 18, color: 'var(--md-sys-color-tertiary)' }}
                          className="mt-0.5 shrink-0"
                        />
                        <span>Google Material 3 &amp; Dynamic Tonal UI Architecture</span>
                      </li>
                      <li className="flex items-start gap-2.5 text-sm text-[var(--md-sys-color-on-surface)]">
                        <CheckCircleRoundedIcon
                          sx={{ fontSize: 18, color: 'var(--md-sys-color-tertiary)' }}
                          className="mt-0.5 shrink-0"
                        />
                        <span>REST APIs, Developer Sandboxes &amp; Bio Link Hubs</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Web Dev Assist Chips */}
              <div className="mt-8 pt-5 border-t border-[var(--md-sys-color-outline-variant)]/60 flex flex-wrap gap-2">
                {skills.webDevelopment.slice(0, 6).map((skill, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 rounded-xl text-xs font-semibold bg-[var(--md-sys-color-surface-container-high)] text-[var(--md-sys-color-on-surface)] border border-[var(--md-sys-color-outline-variant)]/50"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </Motion.article>
          )}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
