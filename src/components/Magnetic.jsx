import { useEffect, useRef } from 'react';
import gsap from 'gsap';

/**
 * Magnetic cursor-follow wrapper using GSAP quickTo.
 * Smoothly pulls its child toward the cursor within a clamped radius
 * and springs back elastically when the cursor leaves.
 */
export default function Magnetic({ children, strength = 0.28, maxOffset = 10, className = '' }) {
  const wrapRef = useRef(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const xTo = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3.out' });

    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      const relX = (e.clientX - (rect.left + rect.width / 2)) * strength;
      const relY = (e.clientY - (rect.top + rect.height / 2)) * strength;

      const clampedX = Math.max(-maxOffset, Math.min(maxOffset, relX));
      const clampedY = Math.max(-maxOffset, Math.min(maxOffset, relY));

      xTo(clampedX);
      yTo(clampedY);
    };

    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);

    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      xTo.tween.kill();
      yTo.tween.kill();
      gsap.set(el, { clearProps: 'transform' });
    };
  }, [strength, maxOffset]);

  return (
    <div ref={wrapRef} className={`inline-block will-change-transform ${className}`}>
      {children}
    </div>
  );
}
