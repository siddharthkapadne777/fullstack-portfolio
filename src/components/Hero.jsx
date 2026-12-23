import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, Github, Linkedin, Mail, MapPin, MessageCircle, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import Magnetic from './Magnetic';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const heroRef = useRef(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out', force3D: true } });
      tl.fromTo(
        '.hero-photo',
        { autoAlpha: 0, y: 20, scale: 1.03 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.85, ease: 'power3.out', clearProps: 'transform' }
      )
        .fromTo(
          '.hero-badge',
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.45, clearProps: 'transform' },
          '-=0.45'
        )
        .fromTo(
          '.hero-title-line',
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, stagger: 0.08, clearProps: 'transform' },
          '-=0.35'
        )
        .fromTo(
          '.hero-subtitle',
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.45, clearProps: 'transform' },
          '-=0.35'
        )
        .fromTo(
          '.hero-cta',
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.45, stagger: 0.07, clearProps: 'transform' },
          '-=0.35'
        )
        .fromTo(
          '.hero-meta-bar',
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.45, clearProps: 'transform' },
          '-=0.4'
        )
        .fromTo(
          '.hero-social-btn',
          { y: 14, opacity: 0, scale: 0.92 },
          { y: 0, opacity: 1, scale: 1, duration: 0.4, stagger: 0.06, clearProps: 'transform' },
          '-=0.4'
        );

      // Keep the portrait fully framed as the hero scrolls away.
      gsap.fromTo(
        '.hero-photo-zoom',
        { scale: 1.06 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      // Deepen the hero environment smoothly into darkness as the image zooms out
      gsap.fromTo(
        '.hero-scroll-darken',
        { opacity: 0 },
        {
          opacity: 0.78,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom 20%',
            scrub: true,
          },
        }
      );
    },
    { scope: heroRef }
  );

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen w-full overflow-hidden bg-[#04060a] flex items-center justify-center"
    >
      {/* Full-bleed 16:9 stage locked to hero-banner.png so the sphere stays pinned above Siddharth's palm */}
      <div className="hero-stage relative w-full h-screen min-h-[680px] flex items-center justify-center overflow-hidden">
        <div className="hero-photo-zoom relative h-full w-auto aspect-[16/9] min-w-full shrink-0 origin-center will-change-transform">
          <img
            src="/images/hero-banner.png"
            alt=""
            style={{ visibility: 'hidden' }}
            className="hero-photo w-full h-full object-cover object-center select-none pointer-events-none"
          />

          {/* Anchor point directly above Siddharth's open palm for the ScrollSkillMorph globe */}
          <div
            id="hero-hand-anchor"
            className="absolute -translate-x-1/2 -translate-y-1/2 w-2 h-2 pointer-events-none"
          />
        </div>

        {/* Cinematic edge vignettes */}
        <div
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            background:
              'linear-gradient(90deg, rgba(4,6,10,0.65) 0%, rgba(4,6,10,0.12) 24%, rgba(4,6,10,0.04) 52%, rgba(4,6,10,0.65) 75%, rgba(4,6,10,0.94) 100%)',
          }}
        />
        <div
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            background:
              'linear-gradient(180deg, rgba(4,6,10,0.6) 0%, transparent 18%, transparent 74%, #04060a 100%)',
          }}
        />

        {/* Scroll-driven darkness veil synced with zoom-out */}
        <div className="hero-scroll-darken pointer-events-none absolute inset-0 z-20 bg-black" />
      </div>

      {/* Foreground Content Overlay: positioned in the open right-side negative space on desktop */}
      <div className="hero-content absolute inset-0 z-30 pointer-events-none max-w-7xl mx-auto px-6 sm:px-10 flex flex-col justify-between pt-24 pb-10">
        <div className="flex justify-end items-center flex-1">
          <div className="hero-copy w-full max-w-sm lg:max-w-[400px] xl:max-w-[440px] 2xl:max-w-lg text-left lg:text-right pointer-events-auto lg:ml-auto">
            <div className="hero-badge inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/25 backdrop-blur-md mb-5">
              <Sparkles className="w-3.5 h-3.5 text-sky-400" />
              <span className="text-xs font-mono-code text-sky-300 tracking-wider uppercase">
                Full-Stack &amp; AI Engineer
              </span>
            </div>

            <h1 className="hero-name font-display font-extrabold tracking-tight leading-[0.98] text-3xl sm:text-4xl lg:text-[2.5rem] xl:text-[2.85rem] 2xl:text-6xl text-white">
              <span className="hero-title-line block">SIDDHARTH</span>
              <span className="hero-title-line block bg-gradient-to-r from-sky-300 via-cyan-200 to-slate-200 bg-clip-text text-transparent">
                KAPADNE
              </span>
            </h1>

            <p className="hero-subtitle mt-4 text-sm sm:text-base text-slate-300/90 leading-relaxed lg:ml-auto max-w-sm xl:max-w-md">
              Building intelligent, data-driven web platforms with{' '}
              <span className="text-sky-300 font-medium">Python</span>,{' '}
              <span className="text-sky-300 font-medium">React.js</span>,{' '}
              <span className="text-sky-300 font-medium">Django &amp; Flask</span>, and modern AI pipelines.
            </p>

            <div className="mt-6 flex flex-wrap items-center lg:justify-end gap-3">
              <Magnetic strength={0.32} maxOffset={12}>
                <a
                  href="#projects"
                  className="hero-cta inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-sky-400 hover:bg-sky-300 text-slate-950 font-semibold text-sm transition-colors duration-200 shadow-[0_0_25px_rgba(56,189,248,0.35)]"
                >
                  View Projects
                  <ArrowDownRight className="w-4 h-4" />
                </a>
              </Magnetic>
              <Magnetic strength={0.32} maxOffset={12}>
                <a
                  href="#contact"
                  className="hero-cta inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-slate-100 font-medium text-sm backdrop-blur-md transition-colors duration-200"
                >
                  Contact Me
                </a>
              </Magnetic>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="hero-bottom flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 pointer-events-auto">
          <div className="hero-meta-bar flex items-center gap-2 text-xs font-mono-code text-slate-400">
            <MapPin className="w-3.5 h-3.5 text-sky-400" />
            <span>{PERSONAL_INFO.location}</span>
            <span className="text-slate-600">•</span>
            <span className="hero-hover-hint text-sky-300/80">Hover the orbiting skills</span>
            <span className="hero-tap-hint text-sky-300/80">Tap the orbiting skills</span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="hero-social-btn p-2.5 rounded-full bg-white/5 hover:bg-sky-400/15 border border-white/10 hover:border-sky-400/40 text-slate-300 hover:text-sky-300 transition-colors duration-200"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="hero-social-btn p-2.5 rounded-full bg-white/5 hover:bg-sky-400/15 border border-white/10 hover:border-sky-400/40 text-slate-300 hover:text-sky-300 transition-colors duration-200"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.whatsapp}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="hero-social-btn p-2.5 rounded-full bg-white/5 hover:bg-emerald-500/15 border border-white/10 hover:border-emerald-400/40 text-slate-300 hover:text-emerald-300 transition-colors duration-200"
            >
              <MessageCircle className="w-4 h-4" />
            </a>
            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PERSONAL_INFO.email)}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Email"
              className="hero-social-btn p-2.5 rounded-full bg-white/5 hover:bg-sky-400/15 border border-white/10 hover:border-sky-400/40 text-slate-300 hover:text-sky-300 transition-colors duration-200"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
