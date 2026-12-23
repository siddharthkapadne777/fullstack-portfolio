import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ORBIT_SKILLS, RESUME_EXTRA_SKILLS } from '../data/portfolioData';
import { revealOnScroll } from '../utils/scrollReveal';

const CATEGORIES = [
  'All',
  'Languages',
  'Frontend',
  'Backend & APIs',
  'Databases & Cloud',
  'Data & AI',
  'Tools & Core',
];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('All');
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const ecosystemRef = useRef(null);
  const isFirstRender = useRef(true);

  // Filtering changes the document height, so subsequent reveal triggers need
  // their positions recalculated before scrolling into the next section.
  useLayoutEffect(() => {
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(frame);
  }, [activeCategory]);

  useEffect(() => {
    window.dispatchEvent(new CustomEvent('skills-filter-change', { detail: activeCategory }));
    if (activeCategory === 'All') return;

    let previousY = window.scrollY;
    const resetWhenLeavingUpward = () => {
      const currentY = window.scrollY;
      if (currentY < previousY && sectionRef.current?.getBoundingClientRect().top >= window.innerHeight) {
        setActiveCategory('All');
      }
      previousY = currentY;
    };
    window.addEventListener('scroll', resetWhenLeavingUpward, { passive: true });
    return () => window.removeEventListener('scroll', resetWhenLeavingUpward);
  }, [activeCategory]);

  const filteredOrbitSkills = useMemo(() => {
    if (activeCategory === 'All') return ORBIT_SKILLS;
    return ORBIT_SKILLS.filter((s) => s.category === activeCategory);
  }, [activeCategory]);

  const filteredExtraSkills = useMemo(() => {
    if (activeCategory === 'All') return RESUME_EXTRA_SKILLS;
    return RESUME_EXTRA_SKILLS.filter((s) => s.category === activeCategory);
  }, [activeCategory]);

  useGSAP(
    () => {
      revealOnScroll('.skills-header', sectionRef.current, { y: 26 });
      revealOnScroll('.skill-card', gridRef.current, {
        y: 0,
        duration: 0.55,
        stagger: { amount: 0.4, from: 'start' },
      });
    },
    { scope: sectionRef }
  );

  // Smoothly animate cards when switching category filters (skip initial mount)
  useGSAP(
    () => {
      if (isFirstRender.current) {
        isFirstRender.current = false;
        return;
      }
      gsap.fromTo(
        '.skill-card',
        { y: 14, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.35,
          stagger: 0.03,
          ease: 'power3.out',
          force3D: true,
          clearProps: 'transform',
          overwrite: 'auto',
        }
      );
    },
    { scope: gridRef, dependencies: [activeCategory] }
  );

  useGSAP(
    () => {
      const panel = ecosystemRef.current;
      if (!panel || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const tl = gsap.timeline({
        scrollTrigger: { trigger: panel, start: 'top 92%', once: true },
      });
      tl.fromTo(panel, { y: 24, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', clearProps: 'transform',
      }).fromTo(panel.querySelectorAll('.ecosystem-tag'), { y: 12, opacity: 0, scale: 0.94 }, {
        y: 0, opacity: 1, scale: 1, duration: 0.4, stagger: 0.035,
        ease: 'power3.out', clearProps: 'transform',
      }, '-=0.3');
    },
    { scope: sectionRef, dependencies: [activeCategory], revertOnUpdate: true }
  );

  const handleFilterChange = (cat) => {
    setActiveCategory(cat);
  };

  return (
    <section id="skills" ref={sectionRef} className="relative py-24 sm:py-32 px-6 sm:px-10 max-w-7xl mx-auto">
      <div className="skills-header flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
        <div>
          <p className="text-xs font-mono-code uppercase tracking-[0.2em] text-sky-400 mb-3">
            02 // Technical Arsenal
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Stack &amp; <span className="text-sky-400">Capabilities</span>
          </h2>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => handleFilterChange(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-mono-code transition-colors duration-200 cursor-pointer ${
                activeCategory === cat
                  ? 'bg-sky-400 text-slate-950 font-semibold shadow-[0_0_18px_rgba(56,189,248,0.35)]'
                  : 'bg-white/5 text-slate-300 border border-white/10 hover:border-sky-400/40'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Primary 22 Icon Skills Grid */}
      <div
        id="skills-grid"
        ref={gridRef}
        className="skills-grid grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4"
      >
        {filteredOrbitSkills.map((skill) => (
          <div
            key={skill.name}
            className="skill-card group p-4 rounded-2xl bg-[#090e1a]/80 border border-white/10 hover:border-sky-400/45 transition-colors duration-200 flex flex-col items-center text-center gap-3 relative overflow-hidden will-change-transform"
          >
            <div
              data-skill-slot={skill.name}
              className="w-12 h-12 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center p-2.5 group-hover:scale-110 transition-transform duration-300"
            >
              <img
                data-skill-img={skill.name}
                src={skill.icon}
                alt={skill.name}
                className="w-full h-full object-contain"
                loading="lazy"
              />
            </div>
            <div>
              <div className="text-sm font-semibold text-slate-100">{skill.name}</div>
              <div className="text-[10px] font-mono-code text-slate-400 mt-0.5">{skill.category}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Additional Resume Frameworks, Libraries & Databases */}
      {filteredExtraSkills.length > 0 && (
        <div ref={ecosystemRef} className="mt-8 p-6 rounded-2xl bg-[#070b14]/70 border border-white/10">
          <div className="text-xs font-mono-code uppercase tracking-wider text-slate-400 mb-3">
            Extended Ecosystem &amp; Libraries
          </div>
          <div className="flex flex-wrap gap-2.5">
            {filteredExtraSkills.map((item) => (
              <span
                key={item.name}
                className="ecosystem-tag px-3.5 py-1.5 rounded-full bg-sky-400/10 border border-sky-400/20 text-xs font-medium text-sky-200"
              >
                {item.name}
              </span>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
