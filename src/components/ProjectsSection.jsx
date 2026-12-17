import React, { useState } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import LaunchRoundedIcon from '@mui/icons-material/LaunchRounded';
import GitHubIcon from '@mui/icons-material/GitHub';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import AppsRoundedIcon from '@mui/icons-material/AppsRounded';
import LinkRoundedIcon from '@mui/icons-material/LinkRounded';
import PlayArrowRoundedIcon from '@mui/icons-material/PlayArrowRounded';
import PaletteRoundedIcon from '@mui/icons-material/PaletteRounded';
import { M3SectionHeader, M3FilterChip, M3Button, M3IconButton } from './M3Primitives';

const ProjectVisualHeader = ({ project }) => {
  if (project.id === 'shactws') {
    return (
      <div className="h-36 rounded-[20px] bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)] p-4 flex flex-col justify-between overflow-hidden relative mb-5">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-full bg-[var(--md-sys-color-surface-container-lowest)]/85 text-[var(--md-sys-color-on-surface)]">
            <LinkRoundedIcon sx={{ fontSize: 13 }} />
            sha.ct.ws
          </span>
          <span className="w-6 h-6 rounded-full bg-[var(--md-sys-color-primary)]/20" />
        </div>
        <div className="space-y-1.5">
          <div className="h-2.5 w-3/4 rounded-full bg-[var(--md-sys-color-primary)]/35" />
          <div className="flex gap-2">
            <div className="h-6 w-20 rounded-full bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)] text-[10px] font-bold flex items-center justify-center">
              Bio Hub
            </div>
            <div className="h-6 w-16 rounded-full bg-[var(--md-sys-color-surface-container-lowest)]/75" />
          </div>
        </div>
      </div>
    );
  }

  if (project.id === 'codewith') {
    return (
      <div className="h-36 rounded-[20px] bg-[var(--md-sys-color-tertiary-container)] text-[var(--md-sys-color-on-tertiary-container)] p-4 flex flex-col justify-between overflow-hidden relative mb-5">
        <div className="flex items-center justify-between">
          <span className="font-mono-tech text-[11px] font-bold px-2.5 py-1 rounded-full bg-[var(--md-sys-color-surface-container-lowest)]/85 text-[var(--md-sys-color-on-surface)]">
            notebook.js
          </span>
          <span className="w-7 h-7 rounded-full bg-[var(--md-sys-color-tertiary)] text-[var(--md-sys-color-on-tertiary)] flex items-center justify-center">
            <PlayArrowRoundedIcon sx={{ fontSize: 16 }} />
          </span>
        </div>
        <div className="rounded-xl bg-[var(--md-sys-color-surface-container-lowest)]/80 text-[var(--md-sys-color-on-surface)] p-2.5 font-mono-tech text-[10px] leading-relaxed">
          <span className="text-[var(--md-sys-color-tertiary)] font-bold">const</span> out = run(cell);
          <br />
          <span className="opacity-70">// &gt; Executed smoothly</span>
        </div>
      </div>
    );
  }

  return (
    <div className="h-36 rounded-[20px] bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] p-4 flex flex-col justify-between overflow-hidden relative mb-5">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-full bg-[var(--md-sys-color-surface-container-lowest)]/85 text-[var(--md-sys-color-on-surface)]">
          <PaletteRoundedIcon sx={{ fontSize: 13 }} />
          Material You
        </span>
        <div className="flex -space-x-1.5">
          <span className="w-5 h-5 rounded-full bg-[var(--md-sys-color-primary)] border border-white/60" />
          <span className="w-5 h-5 rounded-full bg-[var(--md-sys-color-secondary)] border border-white/60" />
          <span className="w-5 h-5 rounded-full bg-[var(--md-sys-color-tertiary)] border border-white/60" />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2">
        <div className="h-9 rounded-xl bg-[var(--md-sys-color-primary)]/80" />
        <div className="h-9 rounded-xl bg-[var(--md-sys-color-surface-container-lowest)]/85" />
        <div className="h-9 rounded-xl bg-[var(--md-sys-color-tertiary)]/75" />
      </div>
    </div>
  );
};

const ProjectsSection = ({ projectsData }) => {
  const [filterCategory, setFilterCategory] = useState('All');

  const categories = ['All', 'Web Platform', 'Developer Tool', 'Portfolio App'];

  const filteredProjects =
    filterCategory === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === filterCategory);

  return (
    <section id="projects" className="py-20 sm:py-24 relative z-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <M3SectionHeader
          eyebrow="Featured Innovations"
          icon={AppsRoundedIcon}
          title="Web Applications & Open Source"
          subtitle="Production web applications and developer tools engineered for clarity, speed, and cross-platform reliability."
        />

        {/* Category Filter Chips */}
        <div className="flex flex-wrap justify-center gap-2 mb-10 sm:mb-12">
          {categories.map((cat) => (
            <M3FilterChip
              key={cat}
              label={cat}
              selected={filterCategory === cat}
              onClick={() => setFilterCategory(cat)}
            />
          ))}
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <Motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(idx * 0.08, 0.24),
                  ease: [0.05, 0.7, 0.1, 1],
                }}
                className="m3-card-elevated p-5 sm:p-6 flex flex-col justify-between group"
              >
                <div>
                  {/* Live Material 3 Mini-Wireframe Header */}
                  <ProjectVisualHeader project={project} />

                  {/* Category & Featured Pills */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-[var(--md-sys-color-surface-container-high)] text-[var(--md-sys-color-on-surface-variant)]">
                      {project.category}
                    </span>
                    {project.featured && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full bg-[var(--md-sys-color-tertiary-container)] text-[var(--md-sys-color-on-tertiary-container)]">
                        <StarRoundedIcon sx={{ fontSize: 13 }} />
                        <span>Featured</span>
                      </span>
                    )}
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="font-display text-xl font-bold text-[var(--md-sys-color-on-surface)] group-hover:text-[var(--md-sys-color-primary)] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs font-semibold text-[var(--md-sys-color-primary)] mt-0.5 mb-3">
                    {project.subtitle}
                  </p>

                  {/* Description */}
                  <p className="text-sm text-[var(--md-sys-color-on-surface-variant)] leading-relaxed mb-5">
                    {project.description}
                  </p>
                </div>

                <div>
                  {/* Tech Stack Chips */}
                  <div className="flex flex-wrap gap-1.5 mb-5 pt-4 border-t border-[var(--md-sys-color-outline-variant)]/60">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-medium px-2.5 py-0.5 rounded-lg bg-[var(--md-sys-color-surface-container-high)] text-[var(--md-sys-color-on-surface-variant)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2.5">
                    <M3Button
                      variant="filled"
                      size="sm"
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1"
                    >
                      <span>Visit Live Site</span>
                      <LaunchRoundedIcon sx={{ fontSize: 15 }} />
                    </M3Button>

                    <M3IconButton
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="outlined"
                      ariaLabel={`${project.title} GitHub`}
                      title="View on GitHub"
                    >
                      <GitHubIcon sx={{ fontSize: 19 }} />
                    </M3IconButton>
                  </div>
                </div>
              </Motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
