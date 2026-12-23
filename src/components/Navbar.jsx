import { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ArrowUpRight, BriefcaseBusiness, FolderKanban, GraduationCap, House, Layers3, Mail, Menu, UserRound, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];
const MOBILE_ICONS = [House, UserRound, Layers3, FolderKanban, BriefcaseBusiness, GraduationCap, Mail];

export default function Navbar({ onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('#hero');
  const headerRef = useRef(null);
  const menuButtonRef = useRef(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ delay: 0.18, defaults: { ease: 'power3.out' } });
      tl.fromTo(
        '.nav-item-logo',
        { y: -18, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.55, clearProps: 'transform' }
      )
        .fromTo(
          '.nav-item-link',
          { y: -16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.45, stagger: 0.06, clearProps: 'transform' },
          '-=0.35'
        )
        .fromTo(
          '.nav-item-cta',
          { y: -16, opacity: 0, scale: 0.94 },
          { y: 0, opacity: 1, scale: 1, duration: 0.45, clearProps: 'transform' },
          '-=0.3'
        );
    },
    { scope: headerRef }
  );

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      if (window.innerWidth >= 1024) return;
      const current = NAV_LINKS.reduce((href, link) => {
        const section = document.querySelector(link.href);
        return section && section.getBoundingClientRect().top <= window.innerHeight * 0.38 ? link.href : href;
      }, '#hero');
      setActiveHref(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const desktop = window.matchMedia('(min-width: 1024px)');
    const onBreakpoint = () => { if (desktop.matches) setMobileOpen(false); };
    window.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', onBreakpoint);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', onBreakpoint);
    };
  }, [mobileOpen]);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    if (onNavigate) onNavigate(href);
  };

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
    >
      <button type="button" className="mobile-menu-backdrop" data-open={mobileOpen} tabIndex={-1}
        aria-label="Close menu" aria-hidden={!mobileOpen} onClick={() => setMobileOpen(false)} />
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10">
        <nav
          className={`flex items-center justify-between px-5 py-2.5 rounded-full transition-all duration-300 ${
            scrolled
              ? 'bg-[#070b14]/80 backdrop-blur-xl border border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.5)]'
              : 'bg-transparent border border-transparent'
          }`}
        >
          <a
            href="#hero"
            onClick={(e) => handleLinkClick(e, '#hero')}
            style={{ visibility: 'hidden' }}
            className="nav-item-logo font-display font-bold text-lg tracking-tight text-white flex items-center gap-2"
          >
            <span className="nav-brand-dot w-2 h-2 rounded-full bg-sky-400" />
            <span>SK.</span>
          </a>

          <ul className="hidden lg:flex items-center gap-5 lg:gap-7">
            {NAV_LINKS.map((link) => (
              <li key={link.href} className="nav-item-link">
                <a
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="text-sm text-slate-300 hover:text-sky-300 transition-colors font-medium"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact')}
              className="nav-item-cta hidden sm:inline-flex items-center px-4 py-1.5 rounded-full bg-sky-400/15 hover:bg-sky-400/25 border border-sky-400/35 text-sky-300 text-xs font-mono-code uppercase tracking-wider transition-colors duration-200"
            >
              Let&apos;s Talk
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="mobile-menu-toggle lg:hidden p-2 rounded-full bg-white/5 border border-white/10 text-slate-200"
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
            >
              <span className="mobile-menu-icon mobile-menu-icon-open" aria-hidden="true"><Menu size={18} /></span>
              <span className="mobile-menu-icon mobile-menu-icon-close" aria-hidden="true"><X size={18} /></span>
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
          <div id="mobile-navigation" className="mobile-navigation" data-open={mobileOpen}
            aria-hidden={!mobileOpen} inert={!mobileOpen}>
            <div className="mobile-menu-heading">Navigation</div>
            <div className="mobile-menu-grid">
            {NAV_LINKS.map((link, index) => {
              const Icon = MOBILE_ICONS[index];
              return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="mobile-menu-link"
                aria-current={activeHref === link.href ? 'location' : undefined}
                style={{ '--item-index': index }}
              >
                <Icon size={17} aria-hidden="true" /> <span>{link.label}</span>
              </a>
              );
            })}
            </div>
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact')}
              className="mobile-menu-cta"
            >
              Let&apos;s Talk <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
      </div>
    </header>
  );
}
