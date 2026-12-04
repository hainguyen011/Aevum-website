import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { ReleaseService } from '../services/ReleaseService';
import { filterPublicReleases } from '../utils/releaseAccess';

export const AnnouncementBanner = ({ onNavigate, activeLang, isScrolled: propIsScrolled }) => {
  const [internalScrolled, setInternalScrolled] = useState(false);
  const internalScrolledRef = useRef(false);
  const isScrolled = propIsScrolled !== undefined ? propIsScrolled : internalScrolled;
  const [latestVersion, setLatestVersion] = useState('v2.0.0-beta.8');
  const isVi = activeLang === 'vi';

  useEffect(() => {
    ReleaseService.getReleases({ includeDev: false })
      .then((releases) => {
        const publicReleases = filterPublicReleases(releases);
        if (publicReleases.length > 0) {
          const newest = publicReleases[0];
          const tag = newest.tag_name || newest.name || 'v2.0.0-beta.5';
          setLatestVersion(tag);
        }
      })
      .catch((err) => {
        console.error('[AnnouncementBanner] Failed to fetch latest release:', err);
      });
  }, []);

  const badgeText = latestVersion;
  const mobileMessage = isVi
    ? 'Ra mắt macOS & Windows'
    : 'Available on macOS & Windows';
  const mainMessage = isVi
    ? `Bản cập nhật ${latestVersion} đã chính thức phát hành cho macOS & Windows`
    : `Aevum OS ${latestVersion} is now available for macOS & Windows`;
  const ctaText = isVi ? 'Tải xuống' : 'Download';

  useEffect(() => {
    if (propIsScrolled !== undefined) return;

    let ticking = false;
    const updateScroll = () => {
      const scrollY = Math.max(0, window.pageYOffset ?? window.scrollY ?? document.documentElement.scrollTop ?? 0);
      if (internalScrolledRef.current) {
        if (scrollY <= 12) {
          internalScrolledRef.current = false;
          setInternalScrolled(false);
        }
      } else {
        if (scrollY > 60) {
          internalScrolledRef.current = true;
          setInternalScrolled(true);
        }
      }
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(updateScroll);
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    updateScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [propIsScrolled]);

  return (
    <div
      role="button"
      tabIndex={isScrolled ? -1 : 0}
      onClick={() => onNavigate && onNavigate('changelog')}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onNavigate && onNavigate('changelog');
        }
      }}
      className={`announcement-banner group relative w-full overflow-hidden cursor-pointer select-none transition-[max-height,opacity,padding] duration-300 ease-in-out border-b border-white/[0.08] [html[data-theme='light']_&]:border-slate-200/80 ${
        isScrolled
          ? 'max-h-0 opacity-0 py-0 border-b-transparent pointer-events-none'
          : 'max-h-12 opacity-100 py-1.5 sm:py-2.5 bg-white/[0.02] hover:bg-white/[0.05] [html[data-theme="light"]_&]:bg-slate-100 [html[data-theme="light"]_&]:hover:bg-slate-200/80 pointer-events-auto'
      }`}
      title={isVi ? "Bấm để xem nhật ký cập nhật & tải về" : "Click to view changelog & download"}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-center gap-1.5 sm:gap-3 text-[11px] sm:text-[13px] font-sans">
        {/* Version Badge Pill */}
        <span className="announcement-badge inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-white/10 text-white border border-white/20 tracking-wide shrink-0 [html[data-theme='light']_&]:bg-slate-200 [html[data-theme='light']_&]:text-slate-800 [html[data-theme='light']_&]:border-slate-300">
          {badgeText}
        </span>

        {/* Main Release Message */}
        <span className="announcement-text text-slate-200/90 [html[data-theme='light']_&]:text-slate-700 font-normal truncate sm:hidden">
          {mobileMessage}
        </span>
        <span className="announcement-text text-slate-200/90 [html[data-theme='light']_&]:text-slate-700 font-normal truncate hidden sm:inline">
          {mainMessage}
        </span>

        <span className="announcement-divider text-slate-500 [html[data-theme='light']_&]:text-slate-400 hidden sm:inline select-none">/</span>

        {/* CTA Link */}
        <span className="announcement-cta text-slate-300 [html[data-theme='light']_&]:text-slate-700 hover:text-white [html[data-theme='light']_&]:hover:text-slate-900 font-medium inline-flex items-center gap-1 transition-colors shrink-0">
          <span>{ctaText}</span>
          <ArrowRight size={13} />
        </span>
      </div>
    </div>
  );
};

export default AnnouncementBanner;
