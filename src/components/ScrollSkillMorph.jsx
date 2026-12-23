import { useEffect, useMemo, useRef, useState } from 'react';
import { ORBIT_SKILLS } from '../data/portfolioData';

const AXIAL_TILT = (23.5 * Math.PI) / 180;
const SPARK_COUNT = 18;

function clamp(v, min = 0, max = 1) {
  return Math.max(min, Math.min(max, v));
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

function easeOutQuart(t) {
  return 1 - Math.pow(1 - t, 4);
}

function easeOutBack(t) {
  const c1 = 1.25;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function scrollProgress(scrollY, layout) {
  if (layout.vw >= 1024) return clamp(scrollY / layout.scrollEnd);
  const { blastScroll, scrollEnd } = layout;
  return scrollY < blastScroll
    ? 0.64 * clamp(scrollY / blastScroll)
    : 0.64 + 0.36 * clamp((scrollY - blastScroll) / (scrollEnd - blastScroll));
}

export default function ScrollSkillMorph() {
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const angleRef = useRef(0);
  const pausedRef = useRef(false);
  const smoothPRef = useRef(0);
  const filterRef = useRef('All');

  // State machine: 'intro-wait' | 'hand' | 'falling' | 'landed' | 'regenerating'
  const phaseRef = useRef('intro-wait');
  const introTimerRef = useRef(0.85);
  const regenPRef = useRef(0);
  const blastShakeDoneRef = useRef(false);
  const shakeTimerRef = useRef(0);

  // DOM refs
  const overlayRef = useRef(null);
  const coreRef = useRef(null);
  const ring1Ref = useRef(null);
  const ring2Ref = useRef(null);
  const beamRef = useRef(null);
  const shockwaveRef = useRef(null);
  const shockwave2Ref = useRef(null);
  const flashRef = useRef(null);
  const tooltipRef = useRef(null);
  const itemRefs = useRef([]);
  const sparkRefs = useRef([]);

  // Cached layout measurements (document coordinates)
  const layoutRef = useRef({
    vw: 1280,
    vh: 800,
    radius: 118,
    heroAnchorDocX: 400,
    heroAnchorDocY: 500,
    skillsGridDocCenterY: 1800,
    scrollEnd: 1300,
    slots: {},
  });

  // Fibonacci lattice + unique blast/summon arc vectors per skill
  const basePoints = useMemo(() => {
    const n = ORBIT_SKILLS.length;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    return ORBIT_SKILLS.map((skill, i) => {
      const y = 1 - (i / (n - 1)) * 2;
      const rAtY = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const x = Math.cos(theta) * rAtY;
      const z = Math.sin(theta) * rAtY;
      const blastAngle = (i / n) * Math.PI * 2 + (i % 2 === 0 ? 0.16 : -0.16);
      const blastSpread = 110 + (i % 4) * 44;
      return {
        skill,
        x,
        y,
        z,
        blastX: Math.cos(blastAngle) * blastSpread,
        blastY: Math.sin(blastAngle) * blastSpread * 0.72,
        launchDelay: (i % 6) * 0.022,
        summonAngle: blastAngle + Math.PI * 0.6,
        summonDist: 175 + (i % 5) * 44,
      };
    });
  }, []);

  // Deterministic energy spark rays for blast & magical summoning
  const sparks = useMemo(() => {
    return Array.from({ length: SPARK_COUNT }, (_, i) => {
      const angle = (i / SPARK_COUNT) * Math.PI * 2 + (i % 3) * 0.12;
      return {
        angle,
        dist: 170 + (i % 4) * 65,
        length: 14 + (i % 3) * 10,
        size: i % 2 === 0 ? 3 : 2,
        hue: i % 3 === 0 ? '#e0f2fe' : i % 3 === 1 ? '#38bdf8' : '#22d3ee',
      };
    });
  }, []);

  useEffect(() => {
    let cachedGridImgs = [];
    let lastGridOpacity = null;

    const refreshGridImgCache = () => {
      cachedGridImgs = ORBIT_SKILLS.map((s) =>
        document.querySelector(`[data-skill-img="${s.name}"]`)
      );
    };

    const setGridIconsOpacity = (val) => {
      if (lastGridOpacity === val && cachedGridImgs.length > 0) return;
      if (cachedGridImgs.length === 0) refreshGridImgCache();
      lastGridOpacity = val;
      for (let i = 0; i < cachedGridImgs.length; i++) {
        if (cachedGridImgs[i]) cachedGridImgs[i].style.opacity = val;
      }
    };

    const measure = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const scrollY = window.scrollY;

      let radius = 128;
      if (vw < 640) radius = Math.min(42, vw * 0.095);
      else if (vw < 1024) radius = 92;
      else if (vw < 1440) radius = 112;

      const anchor = document.getElementById('hero-hand-anchor');
      let heroAnchorDocX = vw * 0.312;
      let heroAnchorDocY = vh * 0.615;
      if (anchor) {
        const r = anchor.getBoundingClientRect();
        heroAnchorDocX = r.left + r.width / 2;
        heroAnchorDocY = r.top + r.height / 2 + scrollY;
      }

      const skillsGrid = document.getElementById('skills-grid');
      let skillsGridDocCenterY = vh * 2.1;
      let skillsGridDocTop = vh * 1.6;
      const slots = {};
      if (skillsGrid) {
        const gr = skillsGrid.getBoundingClientRect();
        skillsGridDocCenterY = gr.top + gr.height / 2 + scrollY;
        skillsGridDocTop = gr.top + scrollY;

        const slotNodes = skillsGrid.querySelectorAll('[data-skill-slot]');
        slotNodes.forEach((node) => {
          const name = node.getAttribute('data-skill-slot');
          // Layout offsets exclude the card's reveal and filter animations.
          let x = node.offsetWidth / 2;
          let y = node.offsetHeight / 2;
          for (let el = node; el; el = el.offsetParent) {
            x += el.offsetLeft + el.clientLeft;
            y += el.offsetTop + el.clientTop;
          }
          slots[name] = {
            x: x - window.scrollX,
            y,
            size: Math.min(node.offsetWidth, node.offsetHeight) || 44,
          };
        });
      }

      const blastScroll = Math.max(100, skillsGridDocTop - vh * 0.82);
      const scrollEnd = vw < 1024
        ? Math.max(blastScroll + 100, skillsGridDocTop - vh * 0.40)
        : Math.max(400, skillsGridDocCenterY - vh * 0.52);
      refreshGridImgCache();

      layoutRef.current = {
        vw,
        vh,
        radius,
        heroAnchorDocX,
        heroAnchorDocY,
        skillsGridDocCenterY,
        skillsGridDocTop,
        blastScroll,
        scrollEnd,
        slots,
      };
    };

    const onFilterChange = (e) => {
      filterRef.current = e.detail || 'All';
      if (e.detail === 'All') {
        requestAnimationFrame(measure);
      } else {
        setGridIconsOpacity('1');
      }
    };

    measure();
    const timer1 = setTimeout(measure, 350);
    const timer2 = setTimeout(measure, 900);
    window.addEventListener('resize', measure);
    window.addEventListener('load', measure);
    window.addEventListener('skills-filter-change', onFilterChange);

    const initP = scrollProgress(window.scrollY, layoutRef.current);
    if (initP >= 0.96) {
      phaseRef.current = 'landed';
      smoothPRef.current = 1;
      setGridIconsOpacity('1');
    } else if (window.scrollY > 35) {
      phaseRef.current = 'falling';
      smoothPRef.current = initP;
      setGridIconsOpacity('0');
    } else {
      phaseRef.current = 'intro-wait';
      introTimerRef.current = 0.85;
      regenPRef.current = 0;
      smoothPRef.current = 0;
      setGridIconsOpacity('0');
    }

    let rafId;
    let lastTime = performance.now();

    const animate = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const scrollY = window.scrollY;
      const { vw, vh, radius, heroAnchorDocX, heroAnchorDocY, slots } = layoutRef.current;
      const isAllFilter = filterRef.current === 'All';

      // Apply decaying whole-page shockwave shake when the blast hits
      if (shakeTimerRef.current > 0) {
        shakeTimerRef.current = Math.max(0, shakeTimerRef.current - dt);
        const mainEl = document.querySelector('main');
        const footerEl = document.querySelector('footer');
        const intensity = shakeTimerRef.current / 0.55;
        const decay = intensity * intensity;
        const sx = Math.sin(now * 0.085) * 12 * decay;
        const sy = Math.cos(now * 0.11) * 8 * decay;
        const tf = shakeTimerRef.current > 0 ? `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0)` : '';
        if (mainEl) mainEl.style.transform = tf;
        if (footerEl) footerEl.style.transform = tf;
      }

      const targetP = scrollProgress(scrollY, layoutRef.current);
      const phase = phaseRef.current;

      // --- State Machine Transitions ---
      if (phase === 'intro-wait') {
        introTimerRef.current -= dt;
        if (scrollY > 35) {
          phaseRef.current = 'falling';
          smoothPRef.current = targetP;
        } else if (introTimerRef.current <= 0) {
          phaseRef.current = 'regenerating';
          regenPRef.current = 0;
        }
      } else if (phase === 'hand') {
        blastShakeDoneRef.current = false;
        if (scrollY > 35) {
          phaseRef.current = 'falling';
          smoothPRef.current = targetP;
        }
      } else if (phase === 'falling') {
        // Buttery frame-rate-independent damping on scroll progress
        const damp = 1 - Math.exp(-9.5 * dt);
        smoothPRef.current = lerp(smoothPRef.current, targetP, damp);
        if (Math.abs(targetP - smoothPRef.current) < 0.0004) {
          smoothPRef.current = targetP;
        }
        // Reset shake latch when scrolling back before the blast zone so re-blast shakes again
        if (smoothPRef.current < 0.56) {
          blastShakeDoneRef.current = false;
        }
        // Trigger whole-page shockwave shake right when the blast ignites!
        if (!blastShakeDoneRef.current && smoothPRef.current >= 0.62) {
          blastShakeDoneRef.current = true;
          shakeTimerRef.current = 0.55;
        }
        if (smoothPRef.current >= 0.999) {
          phaseRef.current = 'landed';
          smoothPRef.current = 1;
          setGridIconsOpacity('1');
        } else if (scrollY <= 10 && smoothPRef.current <= 0.012) {
          phaseRef.current = 'hand';
          smoothPRef.current = 0;
          blastShakeDoneRef.current = false;
        }
      } else if (phase === 'landed') {
        if (scrollY <= 110) {
          phaseRef.current = 'regenerating';
          regenPRef.current = 0;
          smoothPRef.current = 0;
          blastShakeDoneRef.current = false;
          if (isAllFilter) {
            setGridIconsOpacity('0');
          }
        }
      } else if (phase === 'regenerating') {
        regenPRef.current = Math.min(1, regenPRef.current + dt / 1.0);
        if (scrollY > 180) {
          phaseRef.current = 'falling';
          smoothPRef.current = targetP;
        } else if (regenPRef.current >= 1) {
          phaseRef.current = 'hand';
          regenPRef.current = 1;
        }
      }

      const activePhase = phaseRef.current;
      const heroScreenX = heroAnchorDocX;
      const heroScreenY = vw < 1024
        ? Math.max(vh * 0.22, heroAnchorDocY - scrollY)
        : heroAnchorDocY - scrollY;

      const p = smoothPRef.current;
      const chargeBoost =
        activePhase === 'falling' && p > 0.18 && p < 0.72
          ? 1 + Math.pow((p - 0.18) / 0.54, 1.4) * 4.2
          : activePhase === 'regenerating'
          ? 3.0 - regenPRef.current * 2.0
          : 1;
      const speed = pausedRef.current && activePhase === 'hand' ? 0.08 : 0.52 * chargeBoost;
      angleRef.current += dt * speed;

      const cosA = Math.cos(angleRef.current);
      const sinA = Math.sin(angleRef.current);
      const cosT = Math.cos(AXIAL_TILT);
      const sinT = Math.sin(AXIAL_TILT);

      if (activePhase === 'landed' || activePhase === 'intro-wait') {
        if (overlayRef.current) {
          overlayRef.current.style.visibility = 'hidden';
        }
        if (activePhase === 'landed' && isAllFilter) {
          setGridIconsOpacity('1');
        }
        rafId = requestAnimationFrame(animate);
        return;
      }

      if (overlayRef.current) {
        overlayRef.current.style.visibility = 'visible';
      }

      if (!isAllFilter) {
        setGridIconsOpacity('1');
      }

      // Crossfade into the card icons only as the flying icons reach their slots.
      const landingT = activePhase === 'falling' && isAllFilter
        ? easeInOutCubic(clamp((p - 0.94) / 0.06))
        : 0;
      if (activePhase === 'falling' && isAllFilter) {
        setGridIconsOpacity(landingT.toFixed(3));
      }

      const pulse = 1 + Math.sin(now * 0.0018) * 0.035;
      let sphereX = heroScreenX;
      let sphereY = heroScreenY;
      let activeRadius = radius;
      let coreFade = 1;
      let coreScale = pulse;
      let beamFade = 1;
      let ringsFade = 1;
      let ringsExpand = 1;
      let blastT = 0;
      let waveT = 0;
      let wave2T = 0;
      let flashT = 0;
      let sparkT = 0;
      let waveCenterX = heroScreenX;
      let waveCenterY = heroScreenY;
      let isRegen = false;
      let regenT = 1;

      if (activePhase === 'hand') {
        beamFade = 1;
        ringsFade = 1;
      } else if (activePhase === 'falling') {
        const travelProgress = clamp(p / 0.65);
        const easedTravel = easeInOutCubic(travelProgress);
        const travelT = vw >= 1024
          ? lerp(lerp(easedTravel, travelProgress, 0.55), 1 - (1 - travelProgress) ** 3, 0.5)
          : easedTravel;
        blastT = clamp((p - 0.64) / 0.32);

        // Lead with horizontal motion, then accelerate downward toward the blast.
        const xTravel = vw >= 1024 ? lerp(travelT, 1 - (1 - travelT) ** 2, 0.65) : travelT;
        const yTravel = vw >= 1024 ? lerp(travelT, travelT ** 2, 0.65) : travelT;
        sphereX = lerp(heroScreenX, vw * 0.5, xTravel);
        sphereY = lerp(heroScreenY, vh * 0.46, yTravel);

        // Charge-up compression just before the supernova blast
        const preBlastCompress =
          p > 0.50 && p < 0.65 ? 1 - Math.sin(((p - 0.50) / 0.15) * Math.PI) * 0.28 : 1;
        activeRadius = radius * lerp(1, 0.86, travelT) * preBlastCompress;

        coreFade = p < 0.62 ? 1 : clamp(1 - (p - 0.62) / 0.08);
        coreScale = lerp(1, 1.65, clamp((p - 0.60) / 0.1)) * pulse;
        beamFade = clamp(1 - p / 0.18);
        ringsFade = p < 0.56 ? 1 : clamp(1 - (p - 0.56) / 0.11);
        ringsExpand = 1 + clamp((p - 0.44) / 0.22) * 0.55;

        // Multi-layered shockwave & sparks timing
        waveT = clamp((p - 0.62) / 0.24);
        wave2T = clamp((p - 0.66) / 0.26);
        flashT = clamp((p - 0.62) / 0.16);
        sparkT = clamp((p - 0.62) / 0.26);
        waveCenterX = sphereX;
        waveCenterY = sphereY;
      } else if (activePhase === 'regenerating') {
        isRegen = true;
        regenT = regenPRef.current;
        const rEase = easeOutCubic(regenT);
        const coreEase = easeOutBack(clamp(regenT / 0.72));

        sphereX = heroScreenX;
        sphereY = heroScreenY;
        activeRadius = radius * lerp(0.35, 1, rEase);
        coreFade = clamp(regenT / 0.45);
        coreScale = clamp(coreEase, 0, 1.15) * pulse;
        beamFade = rEase;
        ringsFade = rEase;
        ringsExpand = lerp(0.4, 1, rEase);

        waveT = clamp(regenT / 0.65);
        wave2T = clamp((regenT - 0.08) / 0.65);
        flashT = clamp(regenT / 0.5);
        sparkT = clamp(regenT / 0.7);
        waveCenterX = heroScreenX;
        waveCenterY = heroScreenY;
      }

      // Position Earth Core
      if (coreRef.current) {
        const coreSize = activeRadius * 1.15;
        coreRef.current.style.width = `${coreSize}px`;
        coreRef.current.style.height = `${coreSize}px`;
        coreRef.current.style.transform = `translate3d(${(sphereX - coreSize / 2).toFixed(1)}px, ${(sphereY - coreSize / 2).toFixed(1)}px, 0) scale(${coreScale.toFixed(3)})`;
        coreRef.current.style.opacity = (coreFade * (0.74 + Math.sin(now * 0.0018) * 0.16)).toFixed(3);
      }

      // Position Palm Glow
      if (beamRef.current) {
        beamRef.current.style.transform = `translate3d(${(heroScreenX - 80).toFixed(1)}px, ${(heroScreenY + radius * 0.72).toFixed(1)}px, 0)`;
        beamRef.current.style.opacity = beamFade.toFixed(3);
      }

      // Position Orbital Rings
      if (ring1Ref.current) {
        const r1 = activeRadius * 1.9 * ringsExpand;
        ring1Ref.current.style.width = `${r1}px`;
        ring1Ref.current.style.height = `${r1}px`;
        ring1Ref.current.style.left = `${(sphereX - r1 / 2).toFixed(1)}px`;
        ring1Ref.current.style.top = `${(sphereY - r1 / 2).toFixed(1)}px`;
        ring1Ref.current.style.opacity = ringsFade.toFixed(3);
      }
      if (ring2Ref.current) {
        const r2 = activeRadius * 2.18 * ringsExpand;
        ring2Ref.current.style.width = `${r2}px`;
        ring2Ref.current.style.height = `${r2}px`;
        ring2Ref.current.style.left = `${(sphereX - r2 / 2).toFixed(1)}px`;
        ring2Ref.current.style.top = `${(sphereY - r2 / 2).toFixed(1)}px`;
        ring2Ref.current.style.opacity = ringsFade.toFixed(3);
      }

      // Primary Shockwave Ring
      if (shockwaveRef.current) {
        if (waveT > 0 && waveT < 1) {
          const maxWave = isRegen ? 380 : Math.min(vw, 980) * 1.08;
          const wSize = isRegen
            ? lerp(maxWave, 42, easeOutQuart(waveT))
            : lerp(42, maxWave, easeOutQuart(waveT));
          shockwaveRef.current.style.width = `${wSize}px`;
          shockwaveRef.current.style.height = `${wSize}px`;
          shockwaveRef.current.style.transform = `translate3d(${(waveCenterX - wSize / 2).toFixed(1)}px, ${(waveCenterY - wSize / 2).toFixed(1)}px, 0)`;
          shockwaveRef.current.style.opacity = (Math.pow(Math.sin(waveT * Math.PI), 0.75) * 0.95).toFixed(3);
        } else {
          shockwaveRef.current.style.opacity = '0';
        }
      }

      // Secondary Delayed Harmonic Shockwave Ring
      if (shockwave2Ref.current) {
        if (wave2T > 0 && wave2T < 1) {
          const maxWave2 = isRegen ? 270 : Math.min(vw, 760) * 0.95;
          const w2Size = isRegen
            ? lerp(maxWave2, 30, easeOutCubic(wave2T))
            : lerp(30, maxWave2, easeOutCubic(wave2T));
          shockwave2Ref.current.style.width = `${w2Size}px`;
          shockwave2Ref.current.style.height = `${w2Size}px`;
          shockwave2Ref.current.style.transform = `translate3d(${(waveCenterX - w2Size / 2).toFixed(1)}px, ${(waveCenterY - w2Size / 2).toFixed(1)}px, 0)`;
          shockwave2Ref.current.style.opacity = (Math.sin(wave2T * Math.PI) * 0.55).toFixed(3);
        } else {
          shockwave2Ref.current.style.opacity = '0';
        }
      }

      // White-Hot Energy Flash Burst
      if (flashRef.current) {
        if (flashT > 0 && flashT < 1) {
          const maxFlash = isRegen ? 300 : Math.min(vw, 700);
          const fSize = lerp(45, maxFlash, easeOutQuart(flashT));
          flashRef.current.style.width = `${fSize}px`;
          flashRef.current.style.height = `${fSize}px`;
          flashRef.current.style.transform = `translate3d(${(waveCenterX - fSize / 2).toFixed(1)}px, ${(waveCenterY - fSize / 2).toFixed(1)}px, 0)`;
          flashRef.current.style.opacity = Math.min(1, Math.sin(flashT * Math.PI) * 1.2).toFixed(3);
        } else {
          flashRef.current.style.opacity = '0';
        }
      }

      // Radiating / Imploding Energy Spark Streaks (centered accurately on waveCenterX/Y)
      sparks.forEach((sp, i) => {
        const el = sparkRefs.current[i];
        if (!el) return;
        if (sparkT > 0 && sparkT < 1) {
          const progress = isRegen ? 1 - easeOutCubic(sparkT) : easeOutQuart(sparkT);
          const d = sp.dist * (isRegen ? 0.95 : 1.45) * progress;
          const sx = waveCenterX + Math.cos(sp.angle) * d - sp.length / 2;
          const sy = waveCenterY + Math.sin(sp.angle) * d - sp.size / 2;
          // Flip streak 180deg on regen so bright tips point straight INTO the center
          const deg = (sp.angle * 180) / Math.PI + (isRegen ? 180 : 0);
          const stretch = lerp(0.6, 1.5, Math.sin(sparkT * Math.PI));
          el.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) rotate(${deg.toFixed(1)}deg) scaleX(${stretch.toFixed(2)})`;
          el.style.opacity = (Math.sin(sparkT * Math.PI) * 0.95).toFixed(3);
        } else {
          el.style.opacity = '0';
        }
      });

      // Hover Tooltip (only when docked in hand)
      if (tooltipRef.current) {
        tooltipRef.current.style.transform = `translate3d(${sphereX.toFixed(1)}px, ${(sphereY - activeRadius - 42).toFixed(1)}px, 0) translateX(-50%)`;
        tooltipRef.current.style.opacity = activePhase === 'hand' ? '1' : '0';
      }

      // Update each of the 22 skill icons
      basePoints.forEach((pt, idx) => {
        const el = itemRefs.current[idx];
        if (!el) return;

        const x1 = pt.x * cosA - pt.z * sinA;
        const z1 = pt.x * sinA + pt.z * cosA;
        const y1 = pt.y;
        const y2 = y1 * cosT - z1 * sinT;
        const z2 = y1 * sinT + z1 * cosT;
        const x2 = x1;

        const perspective = 620;
        const depthScale = perspective / (perspective - z2 * activeRadius);
        const orbScreenX = sphereX + x2 * activeRadius * depthScale;
        const orbScreenY = sphereY + y2 * activeRadius * depthScale;

        const normalizedZ = (z2 + 1) / 2;
        const orbScale = 0.62 + normalizedZ * 0.48;
        const orbOpacity = 0.28 + normalizedZ * 0.72;
        const zIndex = Math.round(normalizedZ * 40);

        let finalX = orbScreenX;
        let finalY = orbScreenY;
        const orbitIconScale = vw < 640 ? 0.48 : 1;
        let finalScale = orbScale * orbitIconScale;
        let finalOpacity = orbOpacity;
        let finalBlur = normalizedZ < 0.35 ? 0.7 : 0;
        let finalRotate = 0;

        if (activePhase === 'falling' && blastT > 0 && isAllFilter) {
          const slot = slots[pt.skill.name];
          if (slot) {
            const targetScreenX = slot.x;
            const targetScreenY = slot.y - scrollY;
            const localT = clamp((blastT - pt.launchDelay) / (1 - pt.launchDelay));
            const moveEase = easeInOutCubic(localT);
            const arcBell = Math.pow(Math.sin(localT * Math.PI), 2);
            finalX = lerp(orbScreenX, targetScreenX, moveEase) + pt.blastX * arcBell * 0.62;
            finalY = lerp(orbScreenY, targetScreenY, moveEase) + pt.blastY * arcBell * 0.62;
            finalScale = lerp(orbScale * orbitIconScale, slot.size / 42, easeInOutCubic(localT)) * (1 + arcBell * 0.16);
            finalBlur = 0;
            finalRotate = arcBell * (idx % 2 === 0 ? 22 : -22);
            finalOpacity = lerp(orbOpacity, 1, clamp(localT * 2.1));
          } else {
            finalOpacity = clamp(1 - blastT * 1.5);
          }
        } else if (activePhase === 'falling' && !isAllFilter && p > 0.64) {
          finalOpacity = clamp(1 - (p - 0.64) / 0.12);
        } else if (isRegen) {
          const stagger = (idx / basePoints.length) * 0.22;
          const localT = clamp((regenT - stagger) / (1 - stagger));
          const easeT = easeOutBack(localT);
          const swirlAngle = pt.summonAngle + (1 - localT) * 2.4;
          const swirlDist = pt.summonDist * (1 - clamp(easeT, 0, 1.05));
          finalX = orbScreenX + Math.cos(swirlAngle) * swirlDist;
          finalY = orbScreenY + Math.sin(swirlAngle) * swirlDist;
          finalScale = orbScale * orbitIconScale * lerp(0.15, 1, clamp(easeT, 0, 1.1));
          finalOpacity = orbOpacity * clamp(localT * 1.6);
          finalBlur = (1 - localT) * 2.0;
          finalRotate = (1 - localT) * (idx % 2 === 0 ? 90 : -90);
        }

        const iconBoxHalf = 21;
        el.style.transform = `translate3d(${(finalX - iconBoxHalf).toFixed(1)}px, ${(finalY - iconBoxHalf).toFixed(1)}px, 0) scale(${finalScale.toFixed(3)}) rotate(${finalRotate.toFixed(1)}deg)`;
        el.style.opacity = (finalOpacity * (1 - landingT)).toFixed(3);
        el.style.zIndex = String(activePhase === 'falling' && blastT > 0 ? 35 : zIndex);
        el.style.pointerEvents = activePhase === 'hand' ? 'auto' : 'none';
      });

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(timer1);
      clearTimeout(timer2);
      const mainEl = document.querySelector('main');
      const footerEl = document.querySelector('footer');
      if (mainEl) mainEl.style.transform = '';
      if (footerEl) footerEl.style.transform = '';
      window.removeEventListener('resize', measure);
      window.removeEventListener('load', measure);
      window.removeEventListener('skills-filter-change', onFilterChange);
    };
  }, [basePoints, sparks]);

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-25 pointer-events-none overflow-hidden select-none"
      aria-hidden="false"
    >
      {/* Holographic projection glow on Siddharth's palm */}
      <div
        ref={beamRef}
        className="skill-palm-beam absolute top-0 left-0 w-40 h-20 rounded-full blur-2xl will-change-transform"
        style={{
          opacity: 0,
          background:
            'radial-gradient(ellipse at center, rgba(56, 189, 248, 0.45) 0%, rgba(14, 165, 233, 0.14) 55%, transparent 80%)',
        }}
      />

      {/* Glowing Earth Core */}
      <div
        ref={coreRef}
        className="absolute top-0 left-0 rounded-full will-change-transform"
        style={{
          zIndex: 20,
          background:
            'radial-gradient(circle at 35% 35%, rgba(56, 189, 248, 0.28), rgba(14, 116, 144, 0.16) 48%, rgba(4, 6, 10, 0.58) 85%)',
          boxShadow:
            '0 0 46px rgba(56, 189, 248, 0.28), inset 0 0 28px rgba(125, 211, 252, 0.22)',
          border: '1px solid rgba(56, 189, 248, 0.28)',
        }}
      />

      {/* Tilted Orbital Rings */}
      <div
        ref={ring1Ref}
        className="absolute rounded-full border border-sky-400/25 orbit-ring-1 will-change-transform"
        style={{
          zIndex: 18,
          boxShadow: '0 0 18px rgba(56, 189, 248, 0.09)',
        }}
      />
      <div
        ref={ring2Ref}
        className="absolute rounded-full border border-cyan-300/15 border-dashed orbit-ring-2 will-change-transform"
        style={{ zIndex: 17 }}
      />

      {/* White-Hot Energy Flash Burst */}
      <div
        ref={flashRef}
        className="absolute top-0 left-0 rounded-full blur-2xl will-change-transform"
        style={{
          opacity: 0,
          zIndex: 30,
          background:
            'radial-gradient(circle, rgba(255,255,255,0.95) 0%, rgba(125,211,252,0.75) 28%, rgba(56,189,248,0.4) 55%, transparent 75%)',
        }}
      />

      {/* Primary Crisp Shockwave Ring */}
      <div
        ref={shockwaveRef}
        className="absolute top-0 left-0 rounded-full border-2 border-sky-200/90 will-change-transform"
        style={{
          opacity: 0,
          zIndex: 31,
          boxShadow: '0 0 50px rgba(56, 189, 248, 0.65), inset 0 0 36px rgba(125, 211, 252, 0.35)',
        }}
      />

      {/* Secondary Delayed Harmonic Shockwave Ring */}
      <div
        ref={shockwave2Ref}
        className="absolute top-0 left-0 rounded-full border border-cyan-300/70 border-dashed will-change-transform"
        style={{
          opacity: 0,
          zIndex: 30,
          boxShadow: '0 0 30px rgba(34, 211, 238, 0.45)',
        }}
      />

      {/* 18 Radiating Energy Spark Streaks */}
      {sparks.map((sp, i) => (
        <div
          key={i}
          ref={(el) => {
            sparkRefs.current[i] = el;
          }}
          className="absolute top-0 left-0 rounded-full will-change-transform"
          style={{
            width: `${sp.length}px`,
            height: `${sp.size}px`,
            opacity: 0,
            zIndex: 32,
            background: `linear-gradient(90deg, transparent, ${sp.hue})`,
            boxShadow: `0 0 10px ${sp.hue}`,
          }}
        />
      ))}

      {/* 22 Skill Icons */}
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
          onMouseLeave={() => {
            pausedRef.current = false;
            setHoveredSkill(null);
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
          style={{ opacity: 0 }}
          className="absolute top-0 left-0 w-[42px] h-[42px] rounded-xl bg-[#070b14]/92 border border-sky-400/30 hover:border-sky-300/90 flex items-center justify-center p-2 shadow-[0_0_12px_rgba(56,189,248,0.2)] hover:shadow-[0_0_20px_rgba(56,189,248,0.55)] transition-colors duration-200 cursor-pointer focus:outline-none will-change-transform"
        >
          <img
            src={skill.icon}
            alt={skill.name}
            className="w-full h-full object-contain pointer-events-none"
            loading="eager"
          />
        </button>
      ))}

      {/* Hover Tooltip when docked on Siddharth's hand */}
      <div
        ref={tooltipRef}
        className="absolute top-0 left-0 z-50 pointer-events-none transition-opacity duration-200"
        style={{ opacity: 0 }}
      >
        {hoveredSkill && (
          <div className="px-3.5 py-1.5 rounded-full bg-[#070c17]/95 border border-sky-400/40 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.65)] flex items-center gap-2 whitespace-nowrap">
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
    </div>
  );
}
