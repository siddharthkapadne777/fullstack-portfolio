import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap, Languages, Sparkles, Trophy, UsersRound, BookOpen } from 'lucide-react';
import { IMPACT_STATS, PERSONAL_INFO } from '../data/portfolioData';
import { revealOnScroll } from '../utils/scrollReveal';
import DisplayText from './DisplayText';

gsap.registerPlugin(ScrollTrigger);

const statIcons = [UsersRound, Trophy, GraduationCap, BookOpen];

export default function About() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      revealOnScroll('.about-reveal', sectionRef.current, { y: 32, stagger: 0.1 });

      const counters = gsap.utils.toArray('.stat-counter');
      counters.forEach((el) => {
        const target = parseFloat(el.dataset.target || '0');
        const decimals = parseInt(el.dataset.decimals || '0', 10);
        const suffix = el.dataset.suffix || '';
        const obj = { val: 0 };

        const runCounter = () => {
          gsap.to(obj, {
            val: target,
            duration: 1.5,
            ease: 'power2.out',
            onUpdate: () => {
              el.textContent =
                decimals > 0
                  ? `${obj.val.toFixed(decimals)}${suffix}`
                  : `${Math.round(obj.val).toLocaleString()}${suffix}`;
            },
          });
        };

        ScrollTrigger.create({
          trigger: el,
          start: 'top 94%',
          once: true,
          onEnter: runCounter,
          onEnterBack: runCounter,
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section id="about" ref={sectionRef} className="relative py-24 sm:py-32 px-6 sm:px-10 max-w-7xl mx-auto">
      <div className="profile-intro grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5 about-reveal">
          <p className="text-xs font-mono-code uppercase tracking-[0.2em] text-sky-400 mb-3">
            01 // Profile
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
            <DisplayText>Engineering web platforms with</DisplayText>{' '}
            <span className="text-sky-400">precision &amp; AI.</span>
          </h2>
          <div className="profile-role"><Sparkles size={16} aria-hidden="true" /> Full-stack developer</div>
        </div>

        <div className="profile-summary lg:col-span-7 about-reveal">
          <div className="profile-caption">About me</div>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            {PERSONAL_INFO.summary}
          </p>
          <div className="profile-languages">
            <Languages size={17} aria-hidden="true" />
            <span className="profile-caption">Languages</span>
            {PERSONAL_INFO.languages.map((lang) => (
              <span
                key={lang}
                className="px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono-code text-slate-300"
              >
                {lang}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Impact Metrics Grid */}
      <div className="profile-metrics-heading"><span>At a glance</span></div>
      <div className="profile-metrics grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {IMPACT_STATS.map((stat, index) => {
          const Icon = statIcons[index];
          return (
          <div
            key={stat.label}
            className="profile-stat about-reveal group p-6 rounded-2xl relative overflow-hidden"
          >
            <div className="profile-stat-top"><span className="profile-stat-icon"><Icon size={19} aria-hidden="true" /></span><span className="profile-stat-index">0{index + 1}</span></div>
            <div
              className="stat-counter font-display text-3xl sm:text-4xl font-extrabold text-white"
              data-target={stat.value}
              data-decimals={stat.decimals || 0}
              data-suffix={stat.suffix}
            >
              {stat.decimals ? stat.value.toFixed(stat.decimals) : stat.value.toLocaleString()}
              {stat.suffix}
            </div>
            <div className="mt-2 text-sm font-semibold text-sky-300">{stat.label}</div>
            <p className="mt-1 text-xs text-slate-400 leading-relaxed">{stat.detail}</p>
          </div>
        );})}
      </div>
    </section>
  );
}
