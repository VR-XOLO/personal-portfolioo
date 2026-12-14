import { useState, type CSSProperties, type KeyboardEvent } from 'react';
import { motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Info,
  LayoutGrid,
  Layers,
} from 'lucide-react';
import { PROJECTS } from '@/data/projects';
import { SectionWrapper } from '@/components/ui/SectionWrapper';
import { ProjectPreview } from '@/components/ui/ProjectPreview';
import { Badge } from '@/components/ui/Badge';
import { GitHubIcon } from '@/components/ui/BrandIcons';
import SpotlightCard from '@/components/reactbits/SpotlightCard';
import { cn } from '@/lib/cn';

type FilterOption = 'All' | 'Client / Professional' | 'Personal Project' | 'AI & Automation';
type ViewMode = 'carousel' | 'grid';

const FILTER_OPTIONS: FilterOption[] = [
  'All',
  'Client / Professional',
  'Personal Project',
  'AI & Automation',
];

export function ProjectsSection() {
  const [viewMode, setViewMode] = useState<ViewMode>('carousel');
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');
  const [activeIndex, setActiveIndex] = useState(0);

  const filteredProjects = PROJECTS.filter((project) => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'AI & Automation') {
      return (
        project.category === 'Professional / Automation' ||
        project.category === 'Internal Learning Project'
      );
    }
    return project.category === activeFilter;
  });

  const safeIndex = Math.min(activeIndex, Math.max(0, filteredProjects.length - 1));

  const goPrev = () => {
    setActiveIndex((prev) =>
      prev <= 0 ? filteredProjects.length - 1 : prev - 1
    );
  };

  const goNext = () => {
    setActiveIndex((prev) =>
      prev >= filteredProjects.length - 1 ? 0 : prev + 1
    );
  };

  const handleStageKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    }
  };

  return (
    <SectionWrapper
      id="projects"
      eyebrow="Featured Projects"
      title="Selected work & contributions"
      subtitle="Explore projects in the interactive 3D coverflow stage or switch to grid view to inspect every build side by side."
    >
      {/* Controls bar: category filters + 3D Carousel / Grid toggle */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-2"
        >
          {FILTER_OPTIONS.map((option) => {
            const isSelected = activeFilter === option;
            return (
              <button
                key={option}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setActiveFilter(option);
                  setActiveIndex(0);
                }}
                className={cn(
                  'relative rounded-full px-4 py-1.5 text-xs font-medium transition-colors',
                  isSelected
                    ? 'text-white'
                    : 'border border-white/10 bg-white/[0.03] text-slate-300 hover:border-indigo-400/35 hover:text-white'
                )}
              >
                {isSelected && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full border border-indigo-400/45 bg-indigo-500/25"
                  />
                )}
                {option}
              </button>
            );
          })}
        </div>

        {/* View switcher */}
        <div
          role="group"
          aria-label="Project layout view"
          className="inline-flex self-start rounded-full border border-white/10 bg-[#080d22]/80 p-1"
        >
          <button
            type="button"
            onClick={() => setViewMode('carousel')}
            aria-pressed={viewMode === 'carousel'}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors',
              viewMode === 'carousel'
                ? 'bg-indigo-500/30 text-white'
                : 'text-slate-400 hover:text-white'
            )}
          >
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            3D Prism
          </button>
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            aria-pressed={viewMode === 'grid'}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors',
              viewMode === 'grid'
                ? 'bg-indigo-500/30 text-white'
                : 'text-slate-400 hover:text-white'
            )}
          >
            <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
            All Grid
          </button>
        </div>
      </div>

      {/* 3D Perspective Prism / Coverflow Carousel */}
      {viewMode === 'carousel' && filteredProjects.length > 0 ? (
        <div data-gsap="reveal-block">
          <div
            tabIndex={0}
            role="region"
            aria-label="3D Project Carousel — use left and right arrow keys or buttons to navigate"
            onKeyDown={handleStageKeyDown}
            className="prism-stage relative flex min-h-[750px] w-full items-center justify-center overflow-x-clip py-8 focus-visible:outline-none sm:min-h-[690px]"
          >
            {filteredProjects.map((project, idx) => {
              const offset = idx - safeIndex;
              const absOffset = Math.abs(offset);
              const isActive = offset === 0;

              return (
                <div
                  key={project.id}
                  data-active={isActive}
                  onClick={() => !isActive && setActiveIndex(idx)}
                  style={
                    {
                      '--o': offset,
                      '--a': absOffset,
                    } as CSSProperties
                  }
                  className="prism-card absolute w-[88%] max-w-[460px] sm:w-[440px]"
                >
                  <SpotlightCard
                    spotlightColor="#6366f1"
                    intensity={isActive ? 0.22 : 0.08}
                    proximity={220}
                    borderGlow={isActive ? 0.85 : 0.3}
                    className={cn(
                      'cosmic-spotlight flex flex-col rounded-2xl p-5 sm:p-6',
                      isActive && 'border-indigo-400/45 shadow-[0_28px_64px_rgba(30,27,75,0.7)]'
                    )}
                  >
                    <ProjectPreview project={project} />

                    <div className="mt-5 flex flex-1 flex-col">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <h3 className="font-display text-xl font-semibold text-white">
                            {project.title}
                          </h3>
                          <p className="mt-0.5 font-mono text-xs text-indigo-300">
                            Role: {project.role}
                          </p>
                        </div>
                        <Badge variant="subtle">{project.category}</Badge>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-slate-300">
                        {project.summary}
                      </p>

                      <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-slate-300/90 sm:text-sm">
                        {project.contribution.map((point, pointIdx) => (
                          <li key={pointIdx} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <Badge key={tech} variant="default">
                            {tech}
                          </Badge>
                        ))}
                      </div>

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3.5">
                        {project.liveUrl || project.repoUrl ? (
                          <div className="flex flex-wrap items-center gap-3">
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-300 transition-colors hover:text-white"
                              >
                                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                                Live Preview
                              </a>
                            )}
                            {project.repoUrl && (
                              <a
                                href={project.repoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 transition-colors hover:text-white"
                              >
                                <GitHubIcon className="h-3.5 w-3.5" />
                                Source Code
                              </a>
                            )}
                          </div>
                        ) : (
                          <p className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                            <Info className="h-3.5 w-3.5 shrink-0 text-indigo-300/80" aria-hidden="true" />
                            <span>{project.linkNotice}</span>
                          </p>
                        )}
                      </div>
                    </div>
                  </SpotlightCard>
                </div>
              );
            })}
          </div>

          {/* Prism Carousel Controls */}
          {filteredProjects.length > 1 && (
            <div className="mt-4 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous project"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#080d22]/85 text-slate-200 transition-all hover:border-indigo-400/50 hover:bg-indigo-500/20 hover:text-white"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>

              <span className="min-w-[4.5rem] text-center font-mono text-xs text-slate-300">
                {safeIndex + 1} / {filteredProjects.length}
              </span>

              <button
                type="button"
                onClick={goNext}
                aria-label="Next project"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#080d22]/85 text-slate-200 transition-all hover:border-indigo-400/50 hover:bg-indigo-500/20 hover:text-white"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      ) : (
        /* Grid View */
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2" data-gsap="reveal-block">
          {filteredProjects.map((project) => (
            <SpotlightCard
              key={project.id}
              spotlightColor="#6366f1"
              intensity={0.2}
              proximity={220}
              borderGlow={0.75}
              className="cosmic-spotlight group flex flex-col rounded-2xl p-5 sm:p-6"
            >
              <ProjectPreview project={project} />

              <div className="mt-5 flex flex-1 flex-col">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-white">
                      {project.title}
                    </h3>
                    <p className="mt-0.5 font-mono text-xs text-indigo-300">
                      Role: {project.role}
                    </p>
                  </div>
                  <Badge variant="subtle">{project.category}</Badge>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {project.summary}
                </p>

                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-300/90">
                  {project.contribution.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <Badge key={tech} variant="default">
                      {tech}
                    </Badge>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                  {project.liveUrl || project.repoUrl ? (
                    <div className="flex flex-wrap items-center gap-3">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-300 transition-colors hover:text-white"
                        >
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          Live Preview
                        </a>
                      )}
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 transition-colors hover:text-white"
                        >
                          <GitHubIcon className="h-3.5 w-3.5" />
                          Source Code
                        </a>
                      )}
                    </div>
                  ) : (
                    <p className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                      <Info className="h-3.5 w-3.5 shrink-0 text-indigo-300/80" aria-hidden="true" />
                      <span>{project.linkNotice}</span>
                    </p>
                  )}
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      )}
    </SectionWrapper>
  );
}
