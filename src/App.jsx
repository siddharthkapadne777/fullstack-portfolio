import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ScrollSkillMorph from './components/ScrollSkillMorph';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Contact from './components/Contact';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const lenisRef = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.45,
      easing: (t) => 1 - Math.pow(1 - t, 4),
      smoothWheel: true,
      wheelMultiplier: 0.88,
      touchMultiplier: 1.35,
      infinite: false,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const refreshId = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 1400);

    return () => {
      clearTimeout(refreshId);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  const handleNavigate = (href) => {
    const target = document.querySelector(href);
    if (target && lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: window.innerWidth < 1024 ? -84 : -20 });
    } else if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#04060a] text-slate-100">
      {/* Subtle global film grain & ambient background glow */}
      <div className="pointer-events-none fixed inset-0 z-40 cinematic-grain" />
      <div
        className="pointer-events-none fixed top-1/3 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full opacity-20 blur-[140px]"
        style={{ background: 'radial-gradient(circle, rgba(14,165,233,0.22), transparent 70%)' }}
      />

      <Navbar onNavigate={handleNavigate} />

      {/* Continuous scroll-driven 3D skill sphere: hand -> fall with scroll -> blast -> exact skill slots (and reverse on scroll up!) */}
      <ScrollSkillMorph />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
      </main>

      <Contact />
    </div>
  );
}
