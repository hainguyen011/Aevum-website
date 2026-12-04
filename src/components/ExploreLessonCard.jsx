import React, { memo } from 'react';
import { CheckCircle2, ChevronRight } from 'lucide-react';
import { ExploreCardAtmosphere } from './ExploreCardAtmosphere';

const CARD_CONTAINMENT_STYLE = {
  contentVisibility: 'auto',
  containIntrinsicSize: 'auto 252px',
  contain: 'layout paint style',
};

/**
 * Memoized Lesson Card for /explore grid:
 * - Zero backdrop-blur-xl (solid-backed surface + pre-feathered ExploreCardAtmosphere)
 * - CSS content-visibility + layout/paint containment skips offscreen cards cleanly
 */
export const ExploreLessonCard = memo(function ExploreLessonCard({
  lesson,
  isDone,
  isVi,
  onSelect,
}) {
  return (
    <div
      onClick={() => onSelect(lesson.id)}
      style={CARD_CONTAINMENT_STYLE}
      className="group relative flex flex-col justify-between rounded-2xl bg-[#0B0F17] [html[data-theme='light']_&]:bg-white border border-white/[0.08] [html[data-theme='light']_&]:border-slate-200/80 hover:border-white/20 [html[data-theme='light']_&]:hover:border-slate-300 shadow-[0_2px_12px_-4px_rgba(0,0,0,0.3)] hover:shadow-[0_10px_24px_-4px_rgba(0,0,0,0.4)] transition-[border-color,box-shadow] duration-200 cursor-pointer overflow-hidden"
    >
      <ExploreCardAtmosphere />

      {/* Top Specular Hairline Rim Light */}
      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 [html[data-theme='light']_&]:via-slate-300/60 to-transparent pointer-events-none z-10" />

      {/* Main Body Section */}
      <div className="relative z-10 flex-1 p-6 pb-5 flex flex-col justify-between rounded-b-2xl border-b border-white/[0.08] [html[data-theme='light']_&]:border-slate-900/[0.08] overflow-hidden">
        <div>
          <div className="flex items-center justify-between text-xs font-sans font-medium text-slate-300 [html[data-theme='light']_&]:text-slate-600 mb-3">
            <span className="truncate">{lesson.category}</span>
            <span className="shrink-0 text-slate-400 [html[data-theme='light']_&]:text-slate-500 text-xs ml-2">
              {lesson.readTime}
            </span>
          </div>

          <h3 className="text-[17px] sm:text-lg font-medium text-white [html[data-theme='light']_&]:text-slate-900 group-hover:text-slate-200 [html[data-theme='light']_&]:group-hover:text-black transition-colors leading-[1.38] line-clamp-2 font-display mb-2.5 tracking-[-0.01em]">
            {lesson.title}
          </h3>

          <p className="text-base text-slate-300 [html[data-theme='light']_&]:text-slate-600 leading-[1.65] line-clamp-2 font-sans font-normal">
            {lesson.summary}
          </p>
        </div>
      </div>

      {/* Footer Dock Layer */}
      <div className="relative z-10 px-6 py-3.5 bg-black/20 [html[data-theme='light']_&]:bg-slate-900/[0.025] flex items-center justify-between text-sm rounded-b-2xl overflow-hidden">
        <div className="flex items-center gap-2">
          <span className="text-xs font-sans font-medium text-slate-400 [html[data-theme='light']_&]:text-slate-600">
            {lesson.author?.name || 'Aevum'}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {isDone ? (
            <span className="inline-flex items-center gap-1.5 text-xs text-white [html[data-theme='light']_&]:text-slate-900 font-sans font-semibold">
              <CheckCircle2 size={14} />
              <span>{isVi ? 'Đã học' : 'Done'}</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-xs text-slate-300 [html[data-theme='light']_&]:text-slate-600 group-hover:text-white [html[data-theme='light']_&]:group-hover:text-slate-900 font-sans font-medium transition-colors">
              <span>{isVi ? 'Khám phá' : 'Read'}</span>
              <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform text-slate-400 group-hover:text-white [html[data-theme='light']_&]:group-hover:text-slate-900" />
            </span>
          )}
        </div>
      </div>
    </div>
  );
});

export default ExploreLessonCard;
