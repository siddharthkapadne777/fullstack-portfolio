import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, MapPin, MessageCircle, MessageSquareText, Phone, Send, UserRound } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import DisplayText from './DisplayText';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef(null);
  const [copied, setCopied] = useState(null);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });

  useGSAP(
    () => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out', force3D: true },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 84%',
          once: true,
        },
      });

      tl.fromTo(
        '.contact-left-head',
        { x: -36, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.7, clearProps: 'transform' }
      )
        .fromTo(
          '.contact-info-item',
          { x: -24, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.55, stagger: 0.1, clearProps: 'transform' },
          '-=0.4'
        )
        .fromTo(
          '.contact-form-card',
          { x: 40, opacity: 0, scale: 0.98 },
          { x: 0, opacity: 1, scale: 1, duration: 0.75, clearProps: 'transform' },
          '-=0.65'
        )
        .fromTo(
          '.contact-form-field',
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.45, stagger: 0.08, clearProps: 'transform' },
          '-=0.45'
        )
        .fromTo(
          '.contact-footer-bar',
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, clearProps: 'transform' },
          '-=0.2'
        );
    },
    { scope: sectionRef }
  );

  const copyText = (text, key) => {
    navigator.clipboard?.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formState.name || 'Visitor'}`);
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
    );
    window.open(`mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`, '_blank', 'noopener,noreferrer');
  };

  const channels = [
    { label: 'Email', value: PERSONAL_INFO.email, icon: Mail, href: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PERSONAL_INFO.email)}`, copy: 'email' },
    { label: 'Phone', value: PERSONAL_INFO.phone, icon: Phone, href: `tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`, copy: 'phone' },
    { label: 'WhatsApp', value: PERSONAL_INFO.phone, icon: MessageCircle, href: PERSONAL_INFO.whatsapp, action: 'Chat', green: true },
    { label: 'LinkedIn', value: 'Siddharth Kapadne', icon: Linkedin, href: PERSONAL_INFO.linkedin, action: 'Connect' },
  ];

  return (
    <footer
      id="contact"
      ref={sectionRef}
      className="relative pt-24 pb-12 px-6 sm:px-10 max-w-7xl mx-auto border-t border-white/10 overflow-x-clip"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-6">
          <div className="contact-left-head will-change-transform">
            <p className="text-xs font-mono-code uppercase tracking-[0.2em] text-sky-400 mb-3">
              06 // Connect
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
              <DisplayText>Let&apos;s build something</DisplayText>{' '}<span className="text-sky-400">impactful.</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-400 max-w-md leading-relaxed">
              Open to full-stack engineering roles, Python &amp; React.js projects, and AI-powered web
              development collaborations.
            </p>
            </div>

          <div className="contact-channels mt-8 space-y-3">
            {channels.map(({ label, value, icon: Icon, href, copy, action, green }) => (
              <div key={label} className={`contact-info-item contact-channel ${green ? 'contact-channel-green' : ''}`}>
                <div className="flex items-center gap-3 min-w-0">
                  <span className="contact-channel-icon"><Icon className="w-4 h-4" /></span>
                  <div className="min-w-0">
                    <div className="contact-channel-label">{label}</div>
                    <a href={href} target="_blank" rel="noopener noreferrer" className="contact-channel-link">
                      {label === 'Email' ? <>{value.split('@')[0]}<wbr />@{value.split('@')[1]}</> : value}
                    </a>
                  </div>
                </div>
                {copy ? (
                  <button type="button" onClick={() => copyText(value, copy)} className="contact-channel-action" aria-label={`Copy ${label.toLowerCase()}`}>
                    {copied === copy ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                ) : (
                  <a href={href} target="_blank" rel="noopener noreferrer" className="contact-channel-action contact-channel-action-text" aria-label={`${action} on ${label}`}>
                    {action} <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            ))}
            <div className="contact-info-item contact-location">
              <MapPin className="w-4 h-4 text-sky-400" />
              <span>{PERSONAL_INFO.location}</span>
            </div>
          </div>

        </div>

        <form
          onSubmit={handleSubmit}
          className="contact-form-card group relative lg:col-span-6 p-7 sm:p-8 rounded-3xl space-y-4 will-change-transform"
        >
          <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
            <defs>
              <mask id="contact-form-notch" x="0" y="0" width="1" height="1">
                <rect width="10000" height="10000" fill="white" />
                <svg x="50%" y="0" width="1" height="1" overflow="visible">
                  <path d="M10 -32 H230 V0 Q222 0 222 8 V10 Q222 26 206 26 H34 Q18 26 18 10 V8 Q18 0 10 0 Z" transform="translate(-120 0)" fill="black" />
                </svg>
              </mask>
            </defs>
          </svg>
          <div className="contact-form-surface" aria-hidden="true" />
          <svg className="edu-notch-outline contact-form-notch-outline" width="240" height="28" viewBox="0 0 240 28" aria-hidden="true">
            <path d="M10 .5 Q18 .5 18 8 V10 Q18 26 34 26 H206 Q222 26 222 10 V8 Q222 .5 230 .5" />
          </svg>
          <div className="contact-form-tab">
            <Mail className="w-4 h-4" />
            <h3>Send a message</h3>
          </div>
          <p className="contact-form-description contact-form-field">Tell me what you have in mind.</p>

          <div className="contact-form-field contact-input-group relative">
            <label htmlFor="contact-name" className="block text-xs font-mono-code text-slate-400 mb-1.5">
              Your Name
            </label>
            <div className="contact-input-wrap">
            <UserRound className="contact-input-icon" aria-hidden="true" />
            <input
              id="contact-name"
              type="text"
              autoComplete="name"
              required
              value={formState.name}
              onChange={(e) => setFormState({ ...formState, name: e.target.value })}
              placeholder="Enter your full name"
              className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 focus:border-sky-400/60 focus:outline-none text-sm text-white placeholder:text-slate-600 transition-colors duration-200"
            />
            </div>
          </div>

          <div className="contact-form-field contact-input-group relative">
            <label htmlFor="contact-email" className="block text-xs font-mono-code text-slate-400 mb-1.5">
              Email Address
            </label>
            <div className="contact-input-wrap">
            <Mail className="contact-input-icon" aria-hidden="true" />
            <input
              id="contact-email"
              type="email"
              autoComplete="email"
              required
              value={formState.email}
              onChange={(e) => setFormState({ ...formState, email: e.target.value })}
              placeholder="you@example.com"
              className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 focus:border-sky-400/60 focus:outline-none text-sm text-white placeholder:text-slate-600 transition-colors duration-200"
            />
            </div>
          </div>

          <div className="contact-form-field contact-input-group relative">
            <label htmlFor="contact-message" className="block text-xs font-mono-code text-slate-400 mb-1.5">
              Message
            </label>
            <div className="contact-input-wrap">
            <MessageSquareText className="contact-input-icon" aria-hidden="true" />
            <textarea
              id="contact-message"
              rows={5}
              required
              value={formState.message}
              onChange={(e) => setFormState({ ...formState, message: e.target.value })}
              placeholder="Tell me about your project or opportunity..."
              className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 focus:border-sky-400/60 focus:outline-none text-sm text-white placeholder:text-slate-600 resize-none transition-colors duration-200"
            />
            </div>
          </div>

          <button
            type="submit"
            className="contact-form-field contact-send-button relative w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-sky-400 hover:bg-sky-300 text-slate-950 font-semibold text-sm transition-colors duration-200 cursor-pointer"
          >
            Send Message
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>

      <div className="contact-footer-bar mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
        <p>© {new Date().getFullYear()} {PERSONAL_INFO.name}. Engineered with React, Tailwind CSS &amp; GSAP.</p>
        <div className="flex items-center gap-4">
          <a
            href={PERSONAL_INFO.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="hover:text-emerald-300 transition-colors inline-flex items-center gap-1.5"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            WhatsApp
          </a>
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noreferrer"
            className="hover:text-sky-300 transition-colors inline-flex items-center gap-1.5"
          >
            <Github className="w-3.5 h-3.5" />
            GitHub
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noreferrer"
            className="hover:text-sky-300 transition-colors inline-flex items-center gap-1.5"
          >
            <Linkedin className="w-3.5 h-3.5" />
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
