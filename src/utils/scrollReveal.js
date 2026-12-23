import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Reliably animates elements into view on scroll without ever leaving them
 * stuck at opacity: 0 when jumping via anchors or scrolling fast.
 */
export function revealOnScroll(targets, triggerEl, options = {}) {
  const { y = 28, x = 0, duration = 0.75, stagger = 0.1 } = options;
  const elements = gsap.utils.toArray(targets);
  if (!elements.length || !triggerEl) return;

  gsap.set(elements, { opacity: 0, y, x });

  const play = () => {
    gsap.to(elements, {
      opacity: 1,
      y: 0,
      x: 0,
      duration,
      stagger,
      ease: 'power3.out',
      overwrite: 'auto',
    });
  };

  ScrollTrigger.create({
    trigger: triggerEl,
    start: 'top 94%',
    once: true,
    onEnter: play,
    onEnterBack: play,
  });

  // Fallback if already in or above viewport on mount/refresh
  const rect = triggerEl.getBoundingClientRect();
  if (rect.top < window.innerHeight * 0.95) {
    play();
  }
}
