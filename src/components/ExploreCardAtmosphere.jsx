import React, { memo } from 'react';

/**
 * Kael 120Hz Zero-Blur Card Atmosphere
 * - Pre-feathered radial + linear gradient in a single layer (eliminates per-card filter: blur(30px)
 *   and per-card SVG fractalNoise + mix-blend-overlay + mask-image compositor passes).
 * - Renders at 0ms GPU blur overhead across 50+ stacked cards.
 */
export const ExploreCardAtmosphere = memo(function ExploreCardAtmosphere() {
  return (
    <div
      className="pointer-events-none absolute inset-0 w-full h-full rounded-2xl overflow-hidden z-0 select-none"
      aria-hidden="true"
    >
      {/* Dark Theme Pre-Feathered Horizon + Linear Flow */}
      <div
        className="absolute inset-0 w-full h-full pointer-events-none [html[data-theme='light']_&]:hidden"
        style={{
          background:
            'radial-gradient(ellipse 95% 55% at 50% -10%, rgba(56, 189, 248, 0.24) 0%, rgba(14, 165, 233, 0.10) 42%, transparent 78%), linear-gradient(180deg, rgba(14, 165, 233, 0.18) 0%, rgba(15, 23, 42, 0.32) 55%, transparent 100%)',
        }}
      />

      {/* Light Theme Pre-Feathered Horizon + Linear Flow */}
      <div
        className="hidden [html[data-theme='light']_&]:block absolute inset-0 w-full h-full pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 95% 55% at 50% -10%, rgba(56, 189, 248, 0.14) 0%, rgba(14, 165, 233, 0.05) 45%, transparent 78%), linear-gradient(180deg, rgba(14, 165, 233, 0.12) 0%, rgba(56, 189, 248, 0.04) 38%, transparent 85%)',
        }}
      />
    </div>
  );
});

export const getExploreCategoryTheme = () => ({
  accentDot: 'bg-cyan-400',
});

/**
 * ExploreCardSkeleton Component (Zero backdrop-blur)
 */
export const ExploreCardSkeleton = memo(function ExploreCardSkeleton() {
  return (
    <div
      className="relative flex flex-col justify-between rounded-2xl bg-[#090d14] [html[data-theme='light']_&]:bg-white border border-white/[0.08] [html[data-theme='light']_&]:border-slate-200/80 overflow-hidden pointer-events-none select-none"
      aria-hidden="true"
    >
      <ExploreCardAtmosphere />
      <div className="relative z-10 flex-1 p-6 pb-5 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-3.5">
            <div className="h-3 w-28 rounded-md bg-white/10 [html[data-theme='light']_&]:bg-slate-200" />
            <div className="h-3 w-12 rounded-md bg-white/10 [html[data-theme='light']_&]:bg-slate-200" />
          </div>
          <div className="space-y-2 mb-3.5">
            <div className="h-4 w-11/12 rounded-md bg-white/15 [html[data-theme='light']_&]:bg-slate-200" />
            <div className="h-4 w-3/5 rounded-md bg-white/15 [html[data-theme='light']_&]:bg-slate-200" />
          </div>
          <div className="space-y-1.5 pt-1">
            <div className="h-3 w-full rounded-md bg-white/5 [html[data-theme='light']_&]:bg-slate-100" />
            <div className="h-3 w-4/5 rounded-md bg-white/5 [html[data-theme='light']_&]:bg-slate-100" />
          </div>
        </div>
      </div>
      <div className="relative z-10 px-6 py-3.5 bg-black/20 [html[data-theme='light']_&]:bg-slate-900/[0.025] flex items-center justify-between">
        <div className="h-3 w-16 rounded-md bg-white/10 [html[data-theme='light']_&]:bg-slate-200" />
        <div className="h-3 w-14 rounded-md bg-white/10 [html[data-theme='light']_&]:bg-slate-200" />
      </div>
    </div>
  );
});

export default ExploreCardAtmosphere;
