import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap, BookOpen, MapPin } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import { revealOnScroll } from '../utils/scrollReveal';

gsap.registerPlugin(ScrollTrigger);

export default function Education() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      revealOnScroll('.edu-header', sectionRef.current, { y: 26 });

      // Converging left & right card entrance
      const cards = gsap.utils.toArray('.edu-card');
      cards.forEach((card, i) => {
        const fromX = i % 2 === 0 ? -42 : 42;
        gsap.set(card, { opacity: 0, x: fromX, y: 20 });

        const playCard = () => {
          gsap.to(card, {
            opacity: 1,
            x: 0,
            y: 0,
            duration: 0.8,
            delay: i * 0.12,
            ease: 'power3.out',
            force3D: true,
            clearProps: 'transform',
          });
        };

        ScrollTrigger.create({
          trigger: card,
          start: 'top 90%',
          once: true,
          onEnter: playCard,
          onEnterBack: playCard,
        });
      });

      // Smoothly fill CGPA bars and count up numbers in sync
      const bars = gsap.utils.toArray('.edu-bar-fill');
      bars.forEach((bar) => {
        gsap.set(bar, { scaleX: 0 });
        const playBar = () => {
          gsap.to(bar, {
            scaleX: 1,
            duration: 1.35,
            delay: 0.25,
            ease: 'power3.out',
            force3D: true,
          });
        };

        ScrollTrigger.create({
          trigger: bar,
          start: 'top 92%',
          once: true,
          onEnter: playBar,
          onEnterBack: playBar,
        });
      });

      const counters = gsap.utils.toArray('.edu-cgpa-counter');
      counters.forEach((el) => {
        const target = parseFloat(el.dataset.target || '0');
        const obj = { val: 0 };

        const playCounter = () => {
          gsap.to(obj, {
            val: target,
            duration: 1.35,
            delay: 0.25,
            ease: 'power3.out',
            onUpdate: () => {
              el.textContent = obj.val.toFixed(2);
            },
          });
        };

        ScrollTrigger.create({
          trigger: el,
          start: 'top 92%',
          once: true,
          onEnter: playCounter,
          onEnterBack: playCounter,
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section id="education" ref={sectionRef} className="relative py-24 sm:py-32 px-6 sm:px-10 max-w-7xl mx-auto">
      <div className="edu-header mb-12">
        <p className="text-xs font-mono-code uppercase tracking-[0.2em] text-sky-400 mb-3">
          05 // Academic Foundation
        </p>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
          Education &amp; <span className="text-sky-400">Credentials</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 overflow-x-clip">
        {EDUCATION.map((edu, index) => {
          const pct = (parseFloat(edu.cgpa) / parseFloat(edu.scale)) * 100;
          const LevelIcon = index === 0 ? GraduationCap : BookOpen;
          return (
            <div
              key={edu.degree}
              className="edu-card group relative p-7 sm:p-8 rounded-3xl flex flex-col justify-between will-change-transform"
            >
              <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
                <defs>
                  <mask id={`edu-notch-${index}`} x="0" y="0" width="1" height="1">
                    <rect width="10000" height="10000" fill="white" />
                    <path d="M10 -32 H230 V0 Q222 0 222 8 V10 Q222 26 206 26 H34 Q18 26 18 10 V8 Q18 0 10 0 Z" transform="translate(20 0)" fill="black" />
                  </mask>
                </defs>
              </svg>
              <div className="edu-card-surface" aria-hidden="true" style={{ mask: `url(#edu-notch-${index})` }} />
              <svg className="edu-notch-outline" width="240" height="28" viewBox="0 0 240 28" aria-hidden="true">
                <path d="M10 .5 Q18 .5 18 8 V10 Q18 26 34 26 H206 Q222 26 222 10 V8 Q222 .5 230 .5" />
              </svg>
              <div className="edu-level-tab">
                <LevelIcon className="w-4 h-4" />
                <span>{index === 0 ? 'Postgraduate' : 'Undergraduate'}</span>
              </div>
              <div className="relative">
                <div className="flex justify-end mb-4">
                  <span className="edu-period">
                    {edu.period}
                  </span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-white group-hover:text-sky-300 transition-colors duration-200">
                  {edu.degree}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{edu.institution}</p>
                <p className="mt-2 flex items-center gap-1.5 text-xs font-mono-code text-slate-400">
                  <MapPin className="w-3.5 h-3.5 text-sky-400" /> {edu.location}
                </p>
              </div>

              <div className="relative mt-7 pt-5 border-t border-white/10">
                <div className="flex items-end justify-between mb-3">
                  <span className="text-xs font-mono-code text-slate-400 uppercase tracking-wider">CGPA</span>
                  <span className="text-sky-300 font-semibold text-2xl font-display leading-none">
                    <span className="edu-cgpa-counter" data-target={edu.cgpa}>
                      {edu.cgpa}
                    </span><span className="text-xs font-mono-code text-slate-400 font-normal"> / {edu.scale}</span>
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden" role="progressbar"
                  aria-label={`${edu.degree} CGPA`} aria-valuemin={0} aria-valuemax={Number(edu.scale)} aria-valuenow={Number(edu.cgpa)}>
                  <div
                    className="edu-bar-fill origin-left h-full rounded-full bg-gradient-to-r from-sky-400 via-cyan-300 to-sky-200 shadow-[0_0_12px_rgba(56,189,248,0.6)]"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
