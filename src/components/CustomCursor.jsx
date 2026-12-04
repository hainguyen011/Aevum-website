import React, { useEffect, useState, useRef } from 'react';
import unikornLogo from '../../assets/unikorn-logo.webp';
import unikornLogoDark from '../../assets/unikorn-logo-dark.webp';

/**
 * Kael x Luna 120Hz Liquid Custom Cursor
 * - Frame-rate independent rAF spring interpolation (normalized to 60Hz baseline so 60/120/144Hz feel identical)
 * - Subtle directional velocity stretch & squash (fluid droplet feel, max 24% stretch, auto-settles to 0% idle CPU)
 * - Zero React re-renders during normal hover/press/reading transitions (updates DOM attrs & transforms directly)
 * - Iris Comfort Guard: softens opacity & shrinks subtly inside inputs and long-form reading articles
 * - Respects pointer: coarse and prefers-reduced-motion: reduce
 */
export const CustomCursor = () => {
  const [isDodgeZone, setIsDodgeZone] = useState(false);
  const [isUnikornZone, setIsUnikornZone] = useState(false);
  const [emojiIndex, setEmojiIndex] = useState(0);

  const angerEmojis = ['😒', '😠', '😑', '😡', '🤬'];

  const ringRef = useRef(null);
  const unikornRef = useRef(null);

  const mousePos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const scaleRef = useRef({ current: 1, target: 1 });
  const isVisibleRef = useRef(false);
  const isHoveredRef = useRef(false);
  const isPressedRef = useRef(false);
  const isQuietRef = useRef(false);
  const isDodgeRef = useRef(false);
  const isUnikornRef = useRef(false);

  const isDisabled = useRef(
    typeof window !== 'undefined'
      ? (window.matchMedia('(pointer: coarse)').matches ||
          window.matchMedia('(hover: none)').matches ||
          window.matchMedia('(max-width: 1023px)').matches ||
          window.matchMedia('(prefers-reduced-motion: reduce)').matches)
      : true
  );

  useEffect(() => {
    if (typeof window === 'undefined' || isDisabled.current) return;

    const shouldHideCursor = () =>
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(hover: none)').matches ||
      window.matchMedia('(max-width: 1023px)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animFrameId = null;
    let lastTime = performance.now();

    const syncVisualState = () => {
      const ring = ringRef.current;
      if (!ring) return;

      if (shouldHideCursor() || isUnikornRef.current) {
        scaleRef.current.target = isUnikornRef.current ? 0 : 1;
        ring.style.opacity = '0';
        ring.dataset.cursorState = isUnikornRef.current ? 'unikorn' : 'idle';
        return;
      }

      ring.style.opacity = isVisibleRef.current ? (isQuietRef.current && !isHoveredRef.current ? '0.28' : '1') : '0';

      if (isDodgeRef.current) {
        scaleRef.current.target = 1;
        ring.dataset.cursorState = 'dodge';
      } else if (isPressedRef.current) {
        scaleRef.current.target = 0.76;
        ring.dataset.cursorState = 'press';
      } else if (isHoveredRef.current) {
        scaleRef.current.target = 1.24;
        ring.dataset.cursorState = 'hover';
      } else if (isQuietRef.current) {
        scaleRef.current.target = 0.72;
        ring.dataset.cursorState = 'quiet';
      } else {
        scaleRef.current.target = 1;
        ring.dataset.cursorState = 'idle';
      }
    };

    const render = (now) => {
      const rawDt = (now - lastTime) / 16.6667;
      lastTime = now;
      const dt = Math.min(2.2, Math.max(0.35, rawDt));

      const dx = mousePos.current.x - ringPos.current.x;
      const dy = mousePos.current.y - ringPos.current.y;
      const posFactor = 1 - Math.pow(1 - 0.24, dt);
      const scaleFactor = 1 - Math.pow(1 - 0.22, dt);

      const vx = dx * posFactor;
      const vy = dy * posFactor;
      ringPos.current.x += vx;
      ringPos.current.y += vy;

      const sDiff = scaleRef.current.target - scaleRef.current.current;
      scaleRef.current.current += sDiff * scaleFactor;

      const dist = Math.hypot(dx, dy);
      const speed = Math.hypot(vx, vy) / dt;

      if (dist < 0.08 && Math.abs(sDiff) < 0.002 && speed < 0.05) {
        ringPos.current.x = mousePos.current.x;
        ringPos.current.y = mousePos.current.y;
        scaleRef.current.current = scaleRef.current.target;

        const settledTransform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0) translate(-50%, -50%) scale(${scaleRef.current.current})`;
        if (ringRef.current) ringRef.current.style.transform = settledTransform;
        if (unikornRef.current) {
          const uScale = unikornRef.current.dataset.scale || '0';
          unikornRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0) translate(-50%, -50%) scale(${uScale})`;
        }
        animFrameId = null;
        return;
      }

      // Subtle liquid stretch along velocity vector (disabled inside emoji dodge zone)
      const stretch = isDodgeRef.current ? 0 : Math.min(0.24, speed * 0.0075);
      const angle = stretch > 0.005 ? Math.atan2(vy, vx) : 0;
      const baseScale = scaleRef.current.current;
      const scaleX = baseScale * (1 + stretch);
      const scaleY = baseScale * (1 - stretch * 0.45);

      if (ringRef.current) {
        ringRef.current.style.transform =
          `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0) translate(-50%, -50%) rotate(${angle.toFixed(4)}rad) scale(${scaleX.toFixed(4)}, ${scaleY.toFixed(4)})`;
      }
      if (unikornRef.current) {
        const uScale = unikornRef.current.dataset.scale || '0';
        unikornRef.current.style.transform =
          `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0) translate(-50%, -50%) scale(${uScale})`;
      }

      animFrameId = requestAnimationFrame(render);
    };

    const scheduleRender = () => {
      if (animFrameId === null && !document.hidden) {
        lastTime = performance.now();
        animFrameId = requestAnimationFrame(render);
      }
    };

    const handleMouseMove = (e) => {
      const isOverRightScrollbar = e.clientX >= (document.documentElement.clientWidth - 8);
      const isOverBottomScrollbar = e.clientY >= (document.documentElement.clientHeight - 8);

      if (isOverRightScrollbar || isOverBottomScrollbar) {
        if (isVisibleRef.current) {
          isVisibleRef.current = false;
          syncVisualState();
        }
        return;
      }

      if (!isVisibleRef.current) {
        ringPos.current.x = e.clientX;
        ringPos.current.y = e.clientY;
        isVisibleRef.current = true;
      }

      let targetX = e.clientX;
      let targetY = e.clientY;

      const target = e.target;
      if (target && typeof target.closest === 'function') {
        const inUnikorn = !!target.closest('#unikorn, [data-unikorn-zone]');
        if (inUnikorn !== isUnikornRef.current) {
          isUnikornRef.current = inUnikorn;
          setIsUnikornZone(inUnikorn);
        }

        const inI2F = !!target.closest('#i2flabs');
        const tauntElement = inI2F ? document.querySelector('[data-is-taunting="true"]') : null;
        const isTaunted = !!tauntElement && inI2F && !inUnikorn;
        if (isTaunted !== isDodgeRef.current) {
          isDodgeRef.current = isTaunted;
          setIsDodgeZone(isTaunted);
        }

        if (tauntElement) {
          const rawCount = parseInt(tauntElement.getAttribute('data-dodge-count') || '1', 10);
          const level = Math.min(4, Math.floor(Math.max(0, rawCount - 1) / 2));
          setEmojiIndex((prev) => (prev !== level ? level : prev));
        }

        const interactiveEl = target.closest('a, button, [role="button"], .cursor-pointer, kbd');
        isHoveredRef.current = !!interactiveEl && !isTaunted && !inUnikorn;
        isQuietRef.current = !!target.closest('input, textarea, select, [contenteditable="true"], .prose-reading, article[itemscope]');

        // Opt-in micro magnetic pull for primary CTAs (capped at 3.5px so click precision is preserved)
        const magneticEl = target.closest('[data-magnetic]');
        if (magneticEl && !isTaunted && !inUnikorn) {
          const rect = magneticEl.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          const pullX = Math.max(-3.5, Math.min(3.5, (cx - e.clientX) * 0.12));
          const pullY = Math.max(-3.5, Math.min(3.5, (cy - e.clientY) * 0.12));
          targetX += pullX;
          targetY += pullY;
        }
      }

      mousePos.current.x = targetX;
      mousePos.current.y = targetY;
      syncVisualState();
      scheduleRender();
    };

    const handleMouseDown = () => {
      isPressedRef.current = true;
      syncVisualState();
      scheduleRender();
    };

    const handleMouseUp = () => {
      isPressedRef.current = false;
      syncVisualState();
      scheduleRender();
    };

    const handleMouseLeave = () => {
      isVisibleRef.current = false;
      syncVisualState();
    };

    const handleTouchStart = () => {
      isVisibleRef.current = false;
      syncVisualState();
    };

    const handleResize = () => {
      if (shouldHideCursor()) {
        isVisibleRef.current = false;
        syncVisualState();
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    window.addEventListener('mouseup', handleMouseUp, { passive: true });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('mouseleave', handleMouseLeave);
      if (animFrameId !== null) cancelAnimationFrame(animFrameId);
    };
  }, []);

  if (isDisabled.current) return null;

  return (
    <div className="custom-cursor-root hidden lg:block pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {/* 120Hz Liquid Ring — pure GPU transform + subtle monochrome membrane */}
      <div
        ref={ringRef}
        data-cursor-state="idle"
        className={`custom-cursor-ring fixed top-0 left-0 w-11 h-11 rounded-full border flex items-center justify-center transition-[opacity,border-color,background-color] duration-200 ease-out will-change-transform ${
          isDodgeZone
            ? 'border-red-500 bg-[#07090D]/90'
            : 'border-white/45 [html[data-theme="light"]_&]:border-slate-800/45 bg-transparent data-[cursor-state=hover]:border-white/80 [html[data-theme="light"]_&]:data-[cursor-state=hover]:border-slate-900/80 data-[cursor-state=hover]:bg-white/[0.04] [html[data-theme="light"]_&]:data-[cursor-state=hover]:bg-slate-900/[0.04] data-[cursor-state=press]:border-white/75 [html[data-theme="light"]_&]:data-[cursor-state=press]:border-slate-900/75'
        }`}
        style={{
          transform: `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0) translate(-50%, -50%)`,
          opacity: 0,
        }}
      >
        {!isDodgeZone && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full opacity-60 [html[data-theme='light']_&]:opacity-35"
            style={{
              background:
                'radial-gradient(circle at 32% 28%, rgba(255, 255, 255, 0.14) 0%, rgba(255, 255, 255, 0.02) 55%, transparent 100%)',
            }}
          />
        )}
        {isDodgeZone && (
          <span className="text-[35px] sm:text-[36px] leading-none select-none flex items-center justify-center pointer-events-none scale-135">
            {angerEmojis[emojiIndex]}
          </span>
        )}
      </div>

      {/* Unikorn Logo — blooms independently when entering Unikorn zone */}
      <div
        ref={unikornRef}
        data-scale={isUnikornZone ? '1' : '0'}
        className="fixed top-0 left-0 pointer-events-none transition-opacity duration-300 ease-out will-change-transform"
        style={{
          transform: `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0) translate(-50%, -50%) scale(${isUnikornZone ? 1 : 0})`,
          opacity: isUnikornZone ? 1 : 0,
        }}
      >
        <img
          src={unikornLogo}
          alt="Unikorn Logo"
          className="dark-logo w-28 h-28 object-contain pointer-events-none animate-spin"
          style={{ animationDuration: '3s', animationTimingFunction: 'linear' }}
          draggable={false}
          loading="lazy"
          decoding="async"
        />
        <img
          src={unikornLogoDark}
          alt="Unikorn Logo"
          className="light-logo w-28 h-28 object-contain pointer-events-none animate-spin"
          style={{ animationDuration: '3s', animationTimingFunction: 'linear' }}
          draggable={false}
          loading="lazy"
          decoding="async"
        />
      </div>
    </div>
  );
};

export default CustomCursor;
