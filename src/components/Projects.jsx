import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight, ChevronDown, Cpu, ExternalLink, Github, Layers } from 'lucide-react';
import { PROJECTS, PERSONAL_INFO } from '../data/portfolioData';
import { revealOnScroll } from '../utils/scrollReveal';

export default function Projects() {
  const sectionRef = useRef(null);
  const listRef = useRef(null);
  const [expandedIds, setExpandedIds] = useState({});

  const toggleExpand = (id) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  useGSAP(
    () => {
      revealOnScroll('.projects-header', sectionRef.current, { y: 26 });
      revealOnScroll('.project-card', listRef.current, { y: 36, stagger: 0.16 });
    },
    { scope: sectionRef }
  );

  return (
    <section id="projects" ref={sectionRef} className="relative py-24 sm:py-32 px-6 sm:px-10 max-w-7xl mx-auto">
      <div className="projects-header flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14">
        <div>
          <p className="text-xs font-mono-code uppercase tracking-[0.2em] text-sky-400 mb-3">
            03 // Selected Work
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Featured <span className="text-sky-400">Projects</span>
          </h2>
        </div>

        <a
          href={PERSONAL_INFO.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 text-sm font-mono-code text-sky-300 hover:text-sky-200 transition-colors"
        >
          More on GitHub
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>

      <div ref={listRef} className="projects-list grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {PROJECTS.map((project, index) => {
          const primaryLink = project.liveUrl || project.githubUrl;
          const isExpanded = Boolean(expandedIds[project.id]);

          return (
            <article
              key={project.id}
              className="project-card group relative rounded-3xl bg-gradient-to-b from-[#0b1120] to-[#060911] border border-white/10 hover:border-sky-400/40 overflow-hidden transition-colors duration-200 flex flex-col"
            >
              <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-72 h-40 rounded-full bg-sky-500/10 blur-3xl group-hover:bg-sky-400/20 transition-colors duration-500" />

              {/* Project Thumbnail */}
              {project.thumbnail && (
                <a
                  href={primaryLink}
                  target="_blank"
                  rel="noreferrer"
                  className="relative block aspect-[16/9] w-full overflow-hidden border-b border-white/10 bg-[#050811]"
                >
                  <img
                    src={project.thumbnail}
                    alt={`${project.title} thumbnail`}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b1120]/70 via-transparent to-transparent" />
                  <span className="absolute top-3.5 right-3.5 px-2.5 py-1 rounded-full bg-[#04060a]/80 border border-white/15 backdrop-blur-md text-[10px] font-mono-code text-slate-200">
                    0{index + 1}
                  </span>
                </a>
              )}

              <div className="p-6 sm:p-7 flex flex-col">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3.5">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-400/10 border border-sky-400/25 text-xs font-mono-code text-sky-300">
                    {index === 0 ? <Cpu className="w-3.5 h-3.5" /> : <Layers className="w-3.5 h-3.5" />}
                    {project.subtitle}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold text-white group-hover:text-sky-300 transition-colors">
                  {project.title}
                </h3>

                <div className="mt-3.5 flex flex-wrap gap-2">
                  {project.metrics.map((m) => (
                    <span
                      key={m}
                      className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-[11px] font-mono-code text-cyan-200"
                    >
                      {m}
                    </span>
                  ))}
                </div>

                {/* Collapsible Details (only visible after clicking Read More) */}
                <div
                  className={`grid transition-[grid-template-rows,opacity,margin] duration-300 ease-out ${
                    isExpanded ? 'grid-rows-[1fr] opacity-100 mt-5' : 'grid-rows-[0fr] opacity-0 mt-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <ul className="space-y-2.5 text-sm text-slate-300/90 leading-relaxed">
                      {project.highlights.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-sky-400 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 pt-4 border-t border-white/10">
                      <div className="text-[10px] font-mono-code uppercase tracking-wider text-slate-500 mb-2.5">
                        Tech Stack
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-slate-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Links + Read More Toggle */}
                <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-sky-400 hover:bg-sky-300 text-slate-950 font-semibold text-xs transition-colors duration-200"
                      >
                        Live Demo
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-slate-100 font-medium text-xs transition-colors duration-200"
                      >
                        <Github className="w-3.5 h-3.5" />
                        Source Code
                      </a>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleExpand(project.id)}
                    aria-expanded={isExpanded}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-sky-400/10 hover:bg-sky-400/20 border border-sky-400/25 text-sky-300 text-xs font-mono-code transition-colors duration-200 cursor-pointer"
                  >
                    {isExpanded ? 'Show Less' : 'Read More'}
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-300 ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
