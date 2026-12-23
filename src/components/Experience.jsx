import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Briefcase, Building2, CalendarDays, MapPin, Trophy } from 'lucide-react';
import { ACHIEVEMENTS, EXPERIENCE } from '../data/portfolioData';
import { revealOnScroll } from '../utils/scrollReveal';
import DisplayText from './DisplayText';

gsap.registerPlugin(ScrollTrigger);

function AchievementArt({ index, award }) {
  const gradientId = `achievement-art-${index}`;
  return (
    <svg className="achievement-art" viewBox="0 0 240 100" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={gradientId} x1="0" y1="100" x2="230" y2="0" gradientUnits="userSpaceOnUse">
          <stop stopColor="#38bdf8" stopOpacity="0.05" />
          <stop offset="1" stopColor="#7dd3fc" stopOpacity="0.85" />
        </linearGradient>
      </defs>
      <g stroke={`url(#${gradientId})`} strokeWidth="1">
        <circle cx="173" cy="48" r="43" />
        <circle cx="173" cy="48" r="34" strokeDasharray="2 4" />
        <ellipse cx="173" cy="48" rx="66" ry="22" transform={`rotate(${index % 2 ? -24 : 24} 173 48)`} />
        <path d="M92 48h21m100 0h22M173 0v10m0 76v12" />
        {award ? (
          <>
            <path d="M173 25l5 5 7 1 1 7 5 5-4 6-1 7-7 2-6 4-6-4-7-2-1-7-4-6 5-5 1-7 7-1z" />
            <path d="M164 57l-5 17 14-6 13 6-5-17M169 42l3 3 6-7" />
          </>
        ) : index % 2 ? (
          <path d="M163 37l-10 11 10 11m20-22 10 11-10 11m-6-27-8 32" />
        ) : (
          <><path d="M173 27l18 10v21l-18 11-18-11V37z" /><path d="M155 37l18 11 18-11m-18 11v21" /></>
        )}
      </g>
      <g fill="#7dd3fc"><circle cx="118" cy="63" r="2" /><circle cx="211" cy="20" r="2" /><circle cx="225" cy="69" r="1.5" /></g>
    </svg>
  );
}

export default function Experience() {
  const sectionRef = useRef(null);
  const timelineRef = useRef(null);
  const achievementsRef = useRef(null);

  useGSAP(
    () => {
      revealOnScroll('.exp-header', sectionRef.current, { y: 26 });
      revealOnScroll('.exp-card', timelineRef.current, { x: -24, y: 12, stagger: 0.16 });
      revealOnScroll('.achievement-card', achievementsRef.current, { y: 24, stagger: 0.12 });

      gsap.fromTo(
        '.timeline-spine-fill',
        { scaleY: 0, xPercent: -50 },
        {
          scaleY: 1,
          xPercent: -50,
          ease: 'none',
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 75%',
            end: 'bottom 75%',
            scrub: true,
          },
        }
      );

      timelineRef.current.querySelectorAll('.timeline-dot').forEach((dot) => {
        const setActive = (active) => {
          dot.style.backgroundColor = active ? '#38bdf8' : '#090e1a';
          dot.style.borderColor = active ? '#bae6fd' : '#38bdf8';
          dot.style.boxShadow = active ? '0 0 14px #38bdf8' : 'none';
        };
        ScrollTrigger.create({
          trigger: dot,
          start: 'center 75%',
          onEnter: () => setActive(true),
          onLeaveBack: () => setActive(false),
          onRefresh: (self) => setActive(window.scrollY >= self.start),
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section id="experience" ref={sectionRef} className="relative py-24 sm:py-32 px-6 sm:px-10 max-w-7xl mx-auto">
      <div className="exp-header mb-14">
        <p className="text-xs font-mono-code uppercase tracking-[0.2em] text-sky-400 mb-3">
          04 // Journey &amp; Recognition
        </p>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
          Experience &amp; <span className="text-sky-400">Hackathons</span>
        </h2>
      </div>

      {/* Professional Experience Timeline */}
      <div ref={timelineRef} className="timeline-container relative [--timeline-indent:2rem] sm:[--timeline-indent:2.5rem] pl-[var(--timeline-indent)] space-y-8">
        <div className="absolute left-3 -translate-x-1/2 top-2 bottom-2 w-px bg-white/10" />
        <div className="timeline-spine-fill origin-top absolute left-3 -translate-x-1/2 top-2 bottom-2 w-px bg-gradient-to-b from-sky-400 via-cyan-300 to-sky-500 shadow-[0_0_12px_#38bdf8]" />

        {EXPERIENCE.map((exp) => (
          <div key={`${exp.company}-${exp.role}`} className="relative">
            <div
              className="timeline-dot absolute left-[calc(0.75rem-var(--timeline-indent))] -translate-x-1/2 top-8 w-3.5 h-3.5 rounded-full border-2 border-sky-400 bg-[#090e1a] transition-colors duration-200"
            />
            <div className={`exp-card ${exp.current ? 'exp-card-current' : ''} relative p-6 sm:p-8 rounded-3xl`}>
            <div className="exp-card-header">
              <div className="flex items-start gap-3.5 min-w-0">
                <span className="exp-role-icon"><Briefcase className="w-5 h-5" /></span>
                <div className="min-w-0">
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white leading-tight">
                    {exp.role}
                  </h3>
                  <div className="exp-meta">
                    <span className="text-sky-300">{exp.company}</span>
                    <span className="exp-meta-location"><MapPin className="w-3.5 h-3.5" /> {exp.location}</span>
                  </div>
                </div>
              </div>

              <span
                className={`exp-period ${exp.current ? 'exp-period-current' : ''}`}
              >
                <CalendarDays className="w-3.5 h-3.5" />
                {exp.period}
              </span>
            </div>

            <div className="exp-responsibilities">
              <p className="exp-responsibilities-label">Responsibilities</p>
              <ul className="exp-points text-sm text-slate-300/90 leading-relaxed">
                {exp.points.map((point, idx) => (
                  <li key={idx}>
                    <span className="exp-point-number" aria-hidden="true">{String(idx + 1).padStart(2, '0')}</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            </div>
          </div>
        ))}
      </div>

      {/* Hackathons & Achievements */}
      <div className="mt-16">
        <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-6 flex items-center gap-2.5">
          <Trophy className="w-5 h-5 text-sky-400" />
          Hackathons &amp; Achievements
        </h3>

        <div ref={achievementsRef} className="achievements-grid grid grid-cols-1 md:grid-cols-3 gap-5">
          {ACHIEVEMENTS.map((item, index) => {
            const [detailLabel, ...detailParts] = item.detail.split(' · ');
            return (
            <div
              key={item.title}
              className="achievement-card"
            >
              <div className="achievement-card-top">
                <span className="achievement-type">{item.badge}</span>
                <AchievementArt index={index} award={item.badge === 'Award'} />
              </div>
              <div className="achievement-card-body">
              <h4 className="font-display text-xl font-bold text-white">
                {item.url ? <a href={item.url} target="_blank" rel="noopener noreferrer" className="achievement-link"><span className="achievement-link-title"><DisplayText>{item.title}</DisplayText></span><ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" /></a> : <DisplayText>{item.title}</DisplayText>}
              </h4>
              <div className="achievement-org"><Building2 className="w-3.5 h-3.5 shrink-0" /> <span>{item.org}</span></div>
              <div className="achievement-detail">
                <span className="achievement-detail-label">
                  {detailLabel}
                </span>
                <p>{detailParts.join(' · ') || detailLabel}</p>
              </div>
              </div>
            </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
