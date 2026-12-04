import React from 'react';
import { ArrowLeft, ChevronRight } from 'lucide-react';

/**
 * Unified Breadcrumb component used across all subpages (Docs, Explore, Changelog, Profile, Privacy, Terms).
 * Guarantees a single-line horizontal trail on narrow mobile screens with crisp truncation and >=36px touch targets.
 */
export const Breadcrumb = ({
  items = [],
  rightSlot = null,
  className = 'mb-4 sm:mb-5',
}) => {
  if (!Array.isArray(items) || items.length === 0) return null;

  return (
    <div className={`flex items-center justify-between gap-2.5 min-w-0 ${className}`.trim()}>
      <nav
        aria-label="Breadcrumb"
        className="flex items-center flex-nowrap gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar whitespace-nowrap min-w-0 flex-1 text-xs font-sans text-slate-400 [html[data-theme='light']_&]:text-slate-600"
      >
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          const isActive = item.active ?? isLast;
          const showBackIcon = Boolean(item.isBack);

          const baseInteractiveClass =
            'inline-flex items-center gap-1.5 min-h-[36px] py-1 rounded-md text-xs font-medium text-slate-400 hover:text-white [html[data-theme="light"]_&]:text-slate-600 [html[data-theme="light"]_&]:hover:text-slate-950 transition-colors cursor-pointer shrink-0';

          let node = null;
          if (item.href && !isActive) {
            node = (
              <a
                href={item.href}
                onClick={(e) => {
                  if (item.onClick) {
                    e.preventDefault();
                    item.onClick(e);
                  }
                }}
                className={baseInteractiveClass}
              >
                {showBackIcon && <ArrowLeft size={13} className="shrink-0" />}
                <span>{item.label}</span>
              </a>
            );
          } else if (item.onClick && !isActive) {
            node = (
              <button
                type="button"
                onClick={item.onClick}
                className={`${baseInteractiveClass} bg-transparent border-transparent`}
              >
                {showBackIcon && <ArrowLeft size={13} className="shrink-0" />}
                <span>{item.label}</span>
              </button>
            );
          } else {
            node = (
              <span
                aria-current={isActive ? 'page' : undefined}
                className={
                  isActive
                    ? `text-white [html[data-theme='light']_&]:text-slate-900 font-medium truncate min-w-0 ${
                        item.maxWidthClass || 'max-w-[170px] sm:max-w-xs md:max-w-md'
                      }`
                    : `text-slate-400 [html[data-theme='light']_&]:text-slate-600 truncate shrink-0 ${
                        item.maxWidthClass || 'max-w-[120px] sm:max-w-[200px]'
                      } ${item.uppercase ? 'uppercase tracking-wider text-[11px] font-medium' : ''}`
                }
              >
                {item.label}
              </span>
            );
          }

          return (
            <React.Fragment key={item.key || `${item.label}-${idx}`}>
              {idx > 0 && (
                <ChevronRight
                  size={12}
                  aria-hidden="true"
                  className="text-slate-600 [html[data-theme='light']_&]:text-slate-400 shrink-0"
                />
              )}
              {node}
            </React.Fragment>
          );
        })}
      </nav>

      {rightSlot && (
        <div className="shrink-0 whitespace-nowrap flex items-center">
          {rightSlot}
        </div>
      )}
    </div>
  );
};

export default Breadcrumb;
