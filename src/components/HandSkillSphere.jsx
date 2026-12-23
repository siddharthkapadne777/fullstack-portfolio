import { useEffect, useMemo, useRef, useState } from 'react';
import { ORBIT_SKILLS } from '../data/portfolioData';

const AXIAL_TILT = (23.5 * Math.PI) / 180; // Earth's 23.5° axial tilt

export default function HandSkillSphere() {
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const [radius, setRadius] = useState(125);
  const angleRef = useRef(0);
  const pausedRef = useRef(false);
  const itemRefs = useRef([]);

  // Responsive sphere radius sized to sit cleanly above the open palm
  useEffect(() => {
    const updateRadius = () => {
      const w = window.innerWidth;
      if (w < 640) setRadius(76);
      else if (w < 1024) setRadius(96);
      else if (w < 1440) setRadius(114);
      else setRadius(128);
    };
    updateRadius();
    window.addEventListener('resize', updateRadius);
    return () => window.removeEventListener('resize', updateRadius);
  }, []);

  // Distribute 22 skills evenly on a 3D sphere using Fibonacci lattice
  const basePoints = useMemo(() => {
    const n = ORBIT_SKILLS.length;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    return ORBIT_SKILLS.map((skill, i) => {
      const y = 1 - (i / (n - 1)) * 2;
      const rAtY = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const x = Math.cos(theta) * rAtY;
      const z = Math.sin(theta) * rAtY;
      return { skill, x, y, z };
    });
  }, []);

  useEffect(() => {
    let rafId;
    let lastTime = performance.now();

    const animate = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const speed = pausedRef.current ? 0.08 : 0.48;
      angleRef.current += dt * speed;

      const cosA = Math.cos(angleRef.current);
      const sinA = Math.sin(angleRef.current);
      const cosT = Math.cos(AXIAL_TILT);
      const sinT = Math.sin(AXIAL_TILT);

      basePoints.forEach((pt, idx) => {
        const el = itemRefs.current[idx];
        if (!el) return;

        // 1. Rotate around Y axis (planetary spin)
        const x1 = pt.x * cosA - pt.z * sinA;
        const z1 = pt.x * sinA + pt.z * cosA;
        const y1 = pt.y;

        // 2. Apply Earth's axial tilt
        const y2 = y1 * cosT - z1 * sinT;
        const z2 = y1 * sinT + z1 * cosT;
        const x2 = x1;

        // 3. Perspective projection
        const perspective = 620;
        const depthScale = perspective / (perspective - z2 * radius);
        const screenX = x2 * radius * depthScale;
        const screenY = y2 * radius * depthScale;

        const normalizedZ = (z2 + 1) / 2;
        const iconScale = 0.6 + normalizedZ * 0.5;
        const opacity = 0.25 + normalizedZ * 0.75;
        const zIndex = Math.round(normalizedZ * 40);

        el.style.transform = `translate3d(${screenX.toFixed(1)}px, ${screenY.toFixed(1)}px, 0) scale(${iconScale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(zIndex);
        el.style.filter = normalizedZ < 0.35 ? 'blur(0.7px)' : 'none';
      });

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [basePoints, radius]);

  return (
    <div
      className="relative flex items-center justify-center select-none pointer-events-auto"
      style={{ width: radius * 2.4, height: radius * 2.4 }}
      onMouseLeave={() => {
        pausedRef.current = false;
        setHoveredSkill(null);
      }}
      aria-label="3D orbiting technical skills globe"
    >
      {/* Holographic projection glow rising from Siddharth's open palm */}
      <div
        className="pointer-events-none absolute -bottom-8 left-1/2 -translate-x-1/2 w-40 h-20 rounded-full blur-2xl"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(56, 189, 248, 0.4) 0%, rgba(14, 165, 233, 0.12) 55%, transparent 80%)',
        }}
      />

      {/* Glowing Earth Core */}
      <div
        className="pointer-events-none absolute rounded-full earth-core-pulse"
        style={{
          width: radius * 1.15,
          height: radius * 1.15,
          zIndex: 20,
          background:
            'radial-gradient(circle at 35% 35%, rgba(56, 189, 248, 0.26), rgba(14, 116, 144, 0.15) 48%, rgba(4, 6, 10, 0.58) 85%)',
          boxShadow:
            '0 0 42px rgba(56, 189, 248, 0.25), inset 0 0 26px rgba(125, 211, 252, 0.2)',
          border: '1px solid rgba(56, 189, 248, 0.25)',
        }}
      />

      {/* Tilted Orbital Rings */}
      <div
        className="pointer-events-none absolute rounded-full border border-sky-400/25 orbit-ring-1"
        style={{
          width: radius * 1.9,
          height: radius * 1.9,
          zIndex: 18,
          boxShadow: '0 0 18px rgba(56, 189, 248, 0.08)',
        }}
      />
      <div
        className="pointer-events-none absolute rounded-full border border-cyan-300/15 border-dashed orbit-ring-2"
        style={{
          width: radius * 2.18,
          height: radius * 2.18,
          zIndex: 17,
        }}
      />

      {/* 22 Orbiting Skill Icons */}
      {basePoints.map(({ skill }, idx) => (
        <button
          key={skill.name}
          type="button"
          ref={(el) => {
            itemRefs.current[idx] = el;
          }}
          onMouseEnter={() => {
            pausedRef.current = true;
            setHoveredSkill(skill);
          }}
          onFocus={() => {
            pausedRef.current = true;
            setHoveredSkill(skill);
          }}
          onBlur={() => {
            pausedRef.current = false;
            setHoveredSkill(null);
          }}
          title={`${skill.name} (${skill.category})`}
          className="absolute left-1/2 top-1/2 -ml-4.5 -mt-4.5 w-9 h-9 sm:w-10 sm:h-10 sm:-ml-5 sm:-mt-5 rounded-xl bg-[#070b14]/85 backdrop-blur-md border border-sky-400/25 hover:border-sky-300/80 flex items-center justify-center p-1.5 sm:p-2 shadow-[0_0_16px_rgba(56,189,248,0.18)] hover:shadow-[0_0_24px_rgba(56,189,248,0.55)] transition-colors duration-200 cursor-pointer focus:outline-none"
        >
          <img
            src={skill.icon}
            alt={skill.name}
            className="w-full h-full object-contain pointer-events-none"
            loading="eager"
          />
        </button>
      ))}

      {/* Hovered Skill HUD Tooltip */}
      {hoveredSkill && (
        <div className="pointer-events-none absolute -top-5 left-1/2 -translate-x-1/2 z-50 px-3.5 py-1.5 rounded-full bg-[#070c17]/95 border border-sky-400/40 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.65)] flex items-center gap-2 whitespace-nowrap">
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: hoveredSkill.accent }}
          />
          <span className="text-xs font-semibold text-white tracking-wide">
            {hoveredSkill.name}
          </span>
          <span className="text-[10px] font-mono-code text-sky-300/80 uppercase">
            {hoveredSkill.category}
          </span>
        </div>
      )}
    </div>
  );
}
