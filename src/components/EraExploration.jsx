import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { curriculumModules, findLessonById } from '../data/learningCurriculum';
import { ArticleRenderer } from './ArticleRenderer';
import { TranslationService } from '../services/TranslationService';
import { ReleaseService } from '../services/ReleaseService';
import { SITE_CONSTANTS } from '../config/siteConstants';
import { ReaderSidebarLeft } from './ReaderSidebarLeft';
import { ReaderSidebarRight } from './ReaderSidebarRight';
import { ExploreCardAtmosphere } from './ExploreCardAtmosphere';
import { ExploreLessonCard } from './ExploreLessonCard';
import { Breadcrumb } from './ui/Breadcrumb';
import {
  Menu,
  X,
  ChevronRight,
  ChevronLeft,
  Share2,
  Check,
  Search,
  ArrowUp,
  CheckCircle2,
  Circle,
  LayoutGrid,
  AlignLeft,
  Type,
  Clock
} from 'lucide-react';

export const EraExploration = ({ activeLang = 'vi', onNavigate, initialLessonId = null }) => {
  const isVi = activeLang === 'vi';
  const [latestVersion, setLatestVersion] = useState(SITE_CONSTANTS.AEVUM_VERSION);

  useEffect(() => {
    ReleaseService.getReleases()
      .then((releases) => {
        if (releases && releases.length > 0) {
          const valid = releases.filter((r) => {
            const tag = (r.tag_name || r.name || '').toLowerCase();
            return !(
              (tag.includes('beta') || (r.name || '').toLowerCase().includes('beta')) &&
              (tag.startsWith('v1.') || tag.startsWith('1.') || tag.includes('1.0.0'))
            );
          });
          const newest = valid[0] || releases[0];
          const tag = newest.tag_name || newest.name || SITE_CONSTANTS.AEVUM_VERSION;
          setLatestVersion(tag);
        }
      })
      .catch(() => {});
  }, []);

  // Flatten lesson metadata across curriculum modules (exclude heavy markdown content from grid list)
  const allLessons = useMemo(() => {
    return curriculumModules.flatMap((m) =>
      m.lessons.map(({ content: _content, ...meta }) => ({
        ...meta,
        moduleId: m.id,
        moduleTitle: m.title,
        categoryName: m.categoryName
      }))
    );
  }, []);

  // Determine initial view mode: 'reader' if URL has a specific lesson ID, otherwise 'grid'
  const [viewMode, setViewMode] = useState(() => {
    if (initialLessonId && allLessons.some((l) => l.id === initialLessonId)) {
      return 'reader';
    }
    if (typeof window !== 'undefined') {
      const parts = window.location.pathname.replace(/^\/+/, '').split('/');
      if (['explore', 'kham-pha', 'learn', 'academy'].includes(parts[0]) && parts[1]) {
        const found = allLessons.find((l) => l.id === parts[1]);
        if (found) return 'reader';
      }
    }
    return 'grid';
  });

  // Active lesson ID
  const [activeLessonId, setActiveLessonId] = useState(() => {
    if (initialLessonId && allLessons.some((l) => l.id === initialLessonId)) {
      return initialLessonId;
    }
    if (typeof window !== 'undefined') {
      const pathParts = window.location.pathname.replace(/^\/+/, '').split('/');
      if (['explore', 'kham-pha', 'learn', 'academy'].includes(pathParts[0]) && pathParts[1]) {
        const found = allLessons.find((l) => l.id === pathParts[1]);
        if (found) return found.id;
      }
    }
    return allLessons[0]?.id || 'ai-la-gi-co-che-hoat-dong';
  });

  // Track completed lessons via localStorage
  const [completedLessons, setCompletedLessons] = useState(() => {
    if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
      try {
        const saved = localStorage.getItem('aevum_completed_lessons');
        return saved ? JSON.parse(saved) : [];
      } catch {
        return [];
      }
    }
    return [];
  });

  const toggleLessonCompleted = (id, e) => {
    if (e) e.stopPropagation();
    setCompletedLessons((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
        localStorage.setItem('aevum_completed_lessons', JSON.stringify(next));
      }
      return next;
    });
  };

  // Font size state for comfortable, accessible reading (synchronized across Docs & Explore)
  const [fontSize, setFontSize] = useState(() => {
    if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
      return (
        localStorage.getItem('aevum_reading_font_size') ||
        localStorage.getItem('aevum-docs-font-size') ||
        localStorage.getItem('aevum_reader_fontsize') ||
        'normal'
      );
    }
    return 'normal';
  });

  const toggleFontSize = () => {
    const next = fontSize === 'normal' ? 'large' : 'normal';
    setFontSize(next);
    if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
      localStorage.setItem('aevum_reading_font_size', next);
      localStorage.setItem('aevum-docs-font-size', next);
      localStorage.setItem('aevum_reader_fontsize', next);
    }
  };

  // Mobile sidebar drawer state
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [isMobileBtnVisible, setIsMobileBtnVisible] = useState(true);

  // Filter & Search states
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedTrack, setSelectedTrack] = useState('all'); // 'all' | 'essentials' | 'companions' | 'architecture'
  const [searchQuery, setSearchQuery] = useState('');
  const [sidebarFilterQuery, setSidebarFilterQuery] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);
  const [previewCoverImage, setPreviewCoverImage] = useState(null);

  // Push main container to the right in 3D when Academy mobile sidebar is active (Identical to Docs)
  useEffect(() => {
    if (typeof document !== 'undefined') {
      const container = document.querySelector('.perspective-container');
      if (mobileDrawerOpen) {
        container?.classList.add('docs-menu-active');
        document.body.classList.add('docs-menu-active');
        document.body.style.overflow = 'hidden';
      } else {
        container?.classList.remove('docs-menu-active');
        document.body.classList.remove('docs-menu-active');
        document.body.style.overflow = '';
      }
    }
    return () => {
      if (typeof document !== 'undefined') {
        const container = document.querySelector('.perspective-container');
        container?.classList.remove('docs-menu-active');
        document.body.classList.remove('docs-menu-active');
        document.body.style.overflow = '';
      }
    };
  }, [mobileDrawerOpen]);

  // Global keyboard shortcuts (Escape to close mobile drawer or clear filter)
  useEffect(() => {
    const handleGlobalKey = (e) => {
      if (e.key === 'Escape') {
        if (sidebarFilterQuery) {
          setSidebarFilterQuery('');
        } else if (mobileDrawerOpen) {
          setMobileDrawerOpen(false);
        }
      }
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, [sidebarFilterQuery, mobileDrawerOpen]);

  // Auto-hide mobile syllabus button ONLY in reader mode on < 1024px viewports
  useEffect(() => {
    if (viewMode !== 'reader' || typeof window === 'undefined') return;
    if (window.matchMedia && window.matchMedia('(min-width: 1024px)').matches) return;

    let timeoutId;
    const handleActivity = () => {
      setIsMobileBtnVisible((prev) => (prev ? prev : true));
      if (timeoutId) clearTimeout(timeoutId);
      timeoutId = setTimeout(() => setIsMobileBtnVisible(false), 2500);
    };

    window.addEventListener('scroll', handleActivity, { passive: true });
    window.addEventListener('touchstart', handleActivity, { passive: true });
    timeoutId = setTimeout(() => setIsMobileBtnVisible(false), 3000);

    return () => {
      window.removeEventListener('scroll', handleActivity);
      window.removeEventListener('touchstart', handleActivity);
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [viewMode]);

  // Category tab scroll (Grid mode)
  const tabScrollRef = useRef(null);
  const [tabCanScrollLeft, setTabCanScrollLeft] = useState(false);
  const [tabCanScrollRight, setTabCanScrollRight] = useState(false);

  const updateTabScroll = useCallback(() => {
    const el = tabScrollRef.current;
    if (!el) return;
    setTabCanScrollLeft(el.scrollLeft > 4);
    setTabCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateTabScroll();
    const el = tabScrollRef.current;
    if (!el) return;
    el.addEventListener('scroll', updateTabScroll, { passive: true });
    const ro = new ResizeObserver(updateTabScroll);
    ro.observe(el);
    return () => { el.removeEventListener('scroll', updateTabScroll); ro.disconnect(); };
  }, [updateTabScroll]);

  const scrollTabs = (dir) => {
    const el = tabScrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 180, behavior: 'smooth' });
  };

  // Active lesson object and current module
  const { lesson: activeLesson, module: activeModule } = useMemo(() => {
    return findLessonById(activeLessonId);
  }, [activeLessonId]);

  // Current lesson index & prev/next
  const currentIndex = allLessons.findIndex((l) => l.id === activeLessonId);
  const prevLesson = currentIndex > 0 ? allLessons[currentIndex - 1] : null;
  const nextLesson = currentIndex < allLessons.length - 1 ? allLessons[currentIndex + 1] : null;

  // =========================================================================
  // LANGUAGE SYSTEM INTEGRATION & REAL-TIME DYNAMIC TRANSLATION
  // =========================================================================
  const [activeContent, setActiveContent] = useState(activeLesson?.content || '');
  const [translatingContent, setTranslatingContent] = useState(false);
  const [contentCache, setContentCache] = useState({});

  // Dynamic lesson translation when language or active lesson changes
  useEffect(() => {
    if (!activeLesson?.content) return;

    if (activeLang === 'vi') {
      setActiveContent(activeLesson.content);
      return;
    }

    const cacheKey = `${activeLessonId}_${activeLang}`;
    if (contentCache[cacheKey]) {
      setActiveContent(contentCache[cacheKey]);
      return;
    }

    let isMounted = true;
    const translateContent = async () => {
      setTranslatingContent(true);
      try {
        const translatedMd = await TranslationService.translateMarkdown(
          activeLesson.content,
          activeLang,
          'vi'
        );
        if (isMounted) {
          setContentCache((prev) => ({ ...prev, [cacheKey]: translatedMd }));
          setActiveContent(translatedMd);
        }
      } catch (err) {
        console.error('Lesson translation failed, falling back to original:', err);
        if (isMounted) setActiveContent(activeLesson.content);
      } finally {
        if (isMounted) setTranslatingContent(false);
      }
    };

    translateContent();
    return () => { isMounted = false; };
  }, [activeLessonId, activeLang, activeLesson]);

  // Dynamic SEO & Metadata Synchronization for Client-side Navigation
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const setMeta = (selector, attrName, attrVal, content) => {
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attrName, attrVal);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    if (viewMode === 'reader' && activeLesson) {
      const pageTitle = `${activeLesson.title} — Khám phá Kỉ nguyên AI | Aevum OS`;
      const desc = activeLesson.summary || activeLesson.title;
      const canonical = `https://www.aevum.ai.vn/explore/${activeLesson.id}`;
      const coverImg = activeLesson.coverImage?.startsWith('http')
        ? activeLesson.coverImage
        : `https://www.aevum.ai.vn${activeLesson.coverImage || '/media/7c9853f453cc1123e6b41db03292d945.jpg'}`;
      const keywords = `${(activeLesson.tags || []).join(', ')}, ${activeLesson.title}, ${activeLesson.category || ''}, Aevum OS, Trí tuệ nhân tạo, AI`;

      document.title = pageTitle;
      setMeta('meta[name="description"]', 'name', 'description', desc);
      setMeta('meta[name="keywords"]', 'name', 'keywords', keywords);
      setMeta('meta[property="og:type"]', 'property', 'og:type', 'article');
      setMeta('meta[property="og:title"]', 'property', 'og:title', pageTitle);
      setMeta('meta[property="og:description"]', 'property', 'og:description', desc);
      setMeta('meta[property="og:image"]', 'property', 'og:image', coverImg);
      setMeta('meta[property="og:url"]', 'property', 'og:url', canonical);
      setMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
      setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', pageTitle);
      setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', desc);
      setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', coverImg);

      let canonicalEl = document.querySelector('link[rel="canonical"]');
      if (canonicalEl) {
        canonicalEl.setAttribute('href', canonical);
      }

      // Dynamic JSON-LD Structured Data for Client-side Navigation
      let scriptLd = document.getElementById('aevum-lesson-ld');
      if (!scriptLd) {
        scriptLd = document.createElement('script');
        scriptLd.id = 'aevum-lesson-ld';
        scriptLd.type = 'application/ld+json';
        document.head.appendChild(scriptLd);
      }
      scriptLd.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": ["Article", "LearningResource", "TechArticle"],
        "headline": activeLesson.title,
        "description": desc,
        "url": canonical,
        "image": coverImg,
        "inLanguage": "vi-VN",
        "keywords": (activeLesson.tags || []).join(', '),
        "articleSection": activeLesson.category,
        "datePublished": "2026-10-09T08:00:00+07:00",
        "dateModified": "2026-10-09T23:30:00+07:00",
        "author": {
          "@type": "Person",
          "name": activeLesson.author?.name || "An",
          "jobTitle": activeLesson.author?.role || "AI Companion",
          "identifier": activeLesson.author?.aid || "ENG-AN-7B9F1D"
        },
        "publisher": {
          "@type": "Organization",
          "name": "I2FLabs Vietnam",
          "url": "https://www.aevum.ai.vn",
          "logo": {
            "@type": "ImageObject",
            "url": "https://www.aevum.ai.vn/icon-512.png"
          }
        }
      });
    } else if (viewMode === 'grid') {
      const defaultTitle = isVi
        ? 'Khám phá Kỉ nguyên AI — Học viện Tri thức & Tác nhân Tự chủ | Aevum OS'
        : 'Explore AI Era — Autonomous Agent Academy & Knowledge Hub | Aevum OS';
      const defaultDesc = isVi
        ? 'Khám phá kỉ nguyên Agentic AI: Giáo trình mở miễn phí về kiến trúc hệ điều hành agent, tối ưu ngữ cảnh MCP, trí nhớ nhận thức kép và đồ thị tri thức sống.'
        : 'Explore the Agentic AI era: Free open academy on agent operating systems, MCP context engineering, dual-memory architectures, and living memory graphs.';
      const canonical = 'https://www.aevum.ai.vn/explore';

      document.title = defaultTitle;
      setMeta('meta[name="description"]', 'name', 'description', defaultDesc);
      setMeta('meta[property="og:title"]', 'property', 'og:title', defaultTitle);
      setMeta('meta[property="og:description"]', 'property', 'og:description', defaultDesc);
      setMeta('meta[property="og:url"]', 'property', 'og:url', canonical);

      let canonicalEl = document.querySelector('link[rel="canonical"]');
      if (canonicalEl) {
        canonicalEl.setAttribute('href', canonical);
      }
    }
  }, [viewMode, activeLessonId, activeLesson, isVi]);

  // Zero-reflow GPU-composited reading progress bar via direct DOM transform
  const progressBarRef = useRef(null);
  useEffect(() => {
    if (viewMode !== 'reader' || typeof window === 'undefined') return;
    let rafId = null;
    const updateProgress = () => {
      rafId = null;
      const bar = progressBarRef.current;
      if (!bar) return;
      const scrollY = window.scrollY;
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = totalHeight > 0 ? Math.min(1, Math.max(0, scrollY / totalHeight)) : 0;
      bar.style.transform = `scaleX(${ratio})`;
    };
    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateProgress);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    updateProgress();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [activeLessonId, viewMode]);

  const GUIDED_TRACKS = useMemo(() => ([
    {
      id: 'essentials',
      tag: isVi ? 'LỘ TRÌNH 01 · PHỔ THÔNG' : 'TRACK 01 · ESSENTIALS',
      title: isVi ? 'AI Cho Công Việc & Đời Sống' : 'Everyday AI & Productivity',
      desc: isVi ? 'Dành cho mọi người — hiểu AI tự nhiên, không cần biết lập trình.' : 'Intuitive foundations & practical work habits — zero coding needed.',
      modules: ['universal-foundations', 'real-world-applications']
    },
    {
      id: 'companions',
      tag: isVi ? 'LỘ TRÌNH 02 · CỘNG SỰ' : 'TRACK 02 · COMPANIONS',
      title: isVi ? 'Làm Việc Cùng Tác Nhân AI' : 'Agentic Workflows & MCP',
      desc: isVi ? 'Chuyển từ hỏi-đáp đơn lẻ sang quy trình cộng sự nhớ bối cảnh.' : 'Move from one-off prompts to context-aware digital collaborators.',
      modules: ['agentic-era', 'context-mcp']
    },
    {
      id: 'architecture',
      tag: isVi ? 'LỘ TRÌNH 03 · KIẾN TRÚC' : 'TRACK 03 · SYSTEMS',
      title: isVi ? 'Trí Nhớ Kép & Đội Ngũ Đa Agent' : 'Neural Brain & Multi-Agent',
      desc: isVi ? 'Nghiên cứu sâu Spiking Neural Recall, Blackboard và Internet of Agents.' : 'Deep dive into cognitive memory, coordination hubs, and agent protocols.',
      modules: ['cognitive-memory', 'squad-blackboard']
    }
  ]), [isVi]);

  const trackLessonCounts = useMemo(() => {
    const counts = {};
    for (const track of GUIDED_TRACKS) {
      counts[track.id] = allLessons.filter((l) => track.modules.includes(l.moduleId)).length;
    }
    return counts;
  }, [GUIDED_TRACKS, allLessons]);

  const completedSet = useMemo(() => new Set(completedLessons), [completedLessons]);

  // Filtered lessons for card grid
  const filteredLessons = useMemo(() => {
    const activeTrackModules = selectedTrack === 'all'
      ? null
      : (GUIDED_TRACKS.find((t) => t.id === selectedTrack)?.modules || null);

    return allLessons.filter((lesson) => {
      const matchesTrack = !activeTrackModules || activeTrackModules.includes(lesson.moduleId);
      const matchesCategory = selectedCategory === 'all' || lesson.moduleId === selectedCategory;
      const query = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !query ||
        lesson.title.toLowerCase().includes(query) ||
        lesson.summary.toLowerCase().includes(query) ||
        lesson.targetAudience?.toLowerCase().includes(query);
      return matchesTrack && matchesCategory && matchesSearch;
    });
  }, [allLessons, selectedCategory, selectedTrack, GUIDED_TRACKS, searchQuery]);

  // Scroll-to-loading (Zero-stutter Progressive Batch Reveal)
  const INITIAL_BATCH = 12;
  const BATCH_INCREMENT = 12;
  const [visibleCount, setVisibleCount] = useState(INITIAL_BATCH);
  const loadMoreSentinelRef = useRef(null);

  // Reset pagination when category, track, or search query changes
  useEffect(() => {
    setVisibleCount(INITIAL_BATCH);
  }, [selectedCategory, selectedTrack, searchQuery]);

  // Progressive sliced lessons for performance and infinite scroll
  const visibleLessons = useMemo(() => {
    return filteredLessons.slice(0, visibleCount);
  }, [filteredLessons, visibleCount]);

  const hasMoreLessons = visibleCount < filteredLessons.length;

  // Trigger load more smoothly inside rAF when sentinel approaches viewport
  useEffect(() => {
    if (viewMode !== 'grid' || !hasMoreLessons) return;

    const sentinel = loadMoreSentinelRef.current;
    if (!sentinel) return;

    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;

    let rafId = null;
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry && entry.isIntersecting && rafId === null) {
          rafId = requestAnimationFrame(() => {
            rafId = null;
            setVisibleCount((prev) => Math.min(prev + BATCH_INCREMENT, filteredLessons.length));
          });
        }
      },
      {
        root: null,
        rootMargin: '450px',
        threshold: 0.01,
      }
    );

    observer.observe(sentinel);
    return () => {
      observer.disconnect();
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [viewMode, hasMoreLessons, filteredLessons.length]);

  // Filtered syllabus lessons in reader sidebar
  const filteredSidebarModules = useMemo(() => {
    const q = sidebarFilterQuery.trim().toLowerCase();
    if (!q) return curriculumModules;

    return curriculumModules.map((mod) => ({
      ...mod,
      lessons: mod.lessons.filter(
        (l) => l.title.toLowerCase().includes(q) || l.summary.toLowerCase().includes(q)
      )
    })).filter((mod) => mod.lessons.length > 0);
  }, [sidebarFilterQuery]);

  // Open a specific lesson in Reader Mode (memoized for ExploreLessonCard stability)
  const openLessonReader = useCallback((lessonId) => {
    setActiveLessonId(lessonId);
    setViewMode('reader');
    setMobileDrawerOpen(false);
    if (typeof window !== 'undefined') {
      window.history.pushState(null, '', `/explore/${lessonId}`);
      if (window.lenis) {
        window.lenis.scrollTo(0, { duration: 0.8 });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  }, []);

  // Back to Card Grid
  const backToGrid = () => {
    setViewMode('grid');
    setMobileDrawerOpen(false);
    if (typeof window !== 'undefined') {
      window.history.pushState(null, '', '/explore');
      if (window.lenis) {
        window.lenis.scrollTo(0, { duration: 0.8 });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  // Copy share link
  const handleCopyLessonLink = () => {
    if (typeof window !== 'undefined' && navigator.clipboard) {
      const url = viewMode === 'reader'
        ? `https://www.aevum.ai.vn/explore/${activeLessonId}`
        : 'https://www.aevum.ai.vn/explore';
      navigator.clipboard.writeText(url);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  // Extract H2 and H3 headings from active content
  const headings = useMemo(() => {
    if (!activeContent) return [];
    const lines = activeContent.split('\n');
    const result = [];
    lines.forEach((line) => {
      const h2Match = line.match(/^##\s+(.+)$/);
      const h3Match = line.match(/^###\s+(.+)$/);
      if (h2Match) {
        const text = h2Match[1].trim();
        const id = text.toLowerCase().replace(/[^\w\u00C0-\u1EF9\s-]/g, '').replace(/\s+/g, '-');
        result.push({ id, title: text, level: 2 });
      } else if (h3Match) {
        const text = h3Match[1].trim();
        const id = text.toLowerCase().replace(/[^\w\u00C0-\u1EF9\s-]/g, '').replace(/\s+/g, '-');
        result.push({ id, title: text, level: 3 });
      }
    });
    return result;
  }, [activeContent]);

  // Scroll spy for Right Outline (cached heading refs — zero getElementById per frame)
  const [activeHeadingId, setActiveHeadingId] = useState('');
  const headingElementsRef = useRef([]);

  useEffect(() => {
    if (viewMode !== 'reader' || typeof document === 'undefined') {
      headingElementsRef.current = [];
      return;
    }
    const rafId = requestAnimationFrame(() => {
      headingElementsRef.current = headings.map((h) => document.getElementById(h.id)).filter(Boolean);
    });
    return () => cancelAnimationFrame(rafId);
  }, [headings, viewMode, activeContent]);

  useEffect(() => {
    if (viewMode !== 'reader' || typeof window === 'undefined') return;
    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        let headingElements = headingElementsRef.current;
        if (headingElements.length === 0 && headings.length > 0) {
          headingElements = headings.map((h) => document.getElementById(h.id)).filter(Boolean);
          headingElementsRef.current = headingElements;
        }
        if (headingElements.length === 0) return;

        let currentActive = '';
        for (const el of headingElements) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140) {
            currentActive = el.id;
          } else {
            break;
          }
        }
        if (!currentActive && headingElements.length > 0) {
          currentActive = headingElements[0].id;
        }
        setActiveHeadingId((prev) => (prev !== currentActive ? currentActive : prev));
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [headings, viewMode]);

  const scrollToHeading = (id) => {
    const el = document.getElementById(id);
    if (el) {
      if (window.lenis) {
        window.lenis.scrollTo(el, { offset: -80, duration: 1.0 });
      } else {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };


  return (
    <div className="w-full min-h-[calc(100vh-73px)] bg-[#07090D] [html[data-theme='light']_&]:bg-[#F8FAFC] text-slate-200 [html[data-theme='light']_&]:text-slate-800 era-exploration-root font-sans">

      {/* Top Reading Progress Bar (Zero-reflow GPU transform) */}
      {viewMode === 'reader' && (
        <div
          ref={progressBarRef}
          className="fixed top-0 left-0 right-0 h-[2px] w-full origin-left bg-white/80 [html[data-theme='light']_&]:bg-slate-700 z-50 pointer-events-none will-change-transform"
          style={{ transform: 'scaleX(0)' }}
          aria-hidden="true"
        />
      )}

      {/* ========================================================================= */}
      {/* 1. QUIET & REFINED HEADER                                                 */}
      {/* ========================================================================= */}
      <div className="w-full border-b border-white/10 [html[data-theme='light']_&]:border-slate-200/80 bg-[#07090D] [html[data-theme='light']_&]:bg-[#F8FAFC]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <div className="text-[11px] font-mono text-slate-400 [html[data-theme='light']_&]:text-slate-500 uppercase tracking-widest">
                {isVi ? 'HỌC VIỆN TRI THỨC MỞ' : 'OPEN KNOWLEDGE HUB'}
              </div>
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white [html[data-theme='light']_&]:text-slate-900 tracking-tight font-display">
                {isVi ? 'Khám phá Kỉ nguyên AI' : 'Explore the AI Era'}
              </h1>
              <p className="text-xs sm:text-sm text-slate-400 [html[data-theme='light']_&]:text-slate-600 leading-relaxed pt-0.5">
                {isVi
                  ? 'Kho lưu trữ tri thức và bài học mở hoàn toàn miễn phí cho mọi người từ khái niệm căn bản, ứng dụng thực tiễn đa lĩnh vực, đến các công nghệ tác nhân tự chủ.'
                  : 'A 100% free open knowledge repository for everyone — from intuitive foundations, cross-industry applications, to autonomous agent technologies.'}
              </p>
            </div>

            {/* Metrics & View Mode Switcher */}
            <div className="flex items-center gap-3 shrink-0 pt-2 sm:pt-0">
              <div className="text-[11px] font-mono text-slate-400 [html[data-theme='light']_&]:text-slate-500">
                {completedLessons.length}/{allLessons.length} {isVi ? 'bài đã học' : 'completed'}
              </div>

              <div className="inline-flex rounded border border-white/10 [html[data-theme='light']_&]:border-slate-200 p-0.5 bg-white/[0.02] [html[data-theme='light']_&]:bg-slate-200/60">
                <button
                  onClick={() => backToGrid()}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-mono transition-colors cursor-pointer ${viewMode === 'grid'
                    ? 'bg-white/10 [html[data-theme="light"]_&]:bg-white text-white [html[data-theme="light"]_&]:text-slate-900 [html[data-theme="light"]_&]:shadow-sm'
                    : 'text-slate-400 [html[data-theme="light"]_&]:text-slate-600 hover:text-white [html[data-theme="light"]_&]:hover:text-slate-900'
                    }`}
                  title={isVi ? 'Xem dạng thẻ' : 'Card Grid view'}
                >
                  <LayoutGrid size={12} />
                  <span>{isVi ? 'Thẻ' : 'Cards'}</span>
                </button>
                <button
                  onClick={() => openLessonReader(activeLessonId)}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-mono transition-colors cursor-pointer ${viewMode === 'reader'
                    ? 'bg-white/10 [html[data-theme="light"]_&]:bg-white text-white [html[data-theme="light"]_&]:text-slate-900 [html[data-theme="light"]_&]:shadow-sm'
                    : 'text-slate-400 [html[data-theme="light"]_&]:text-slate-600 hover:text-white [html[data-theme="light"]_&]:hover:text-slate-900'
                    }`}
                  title={isVi ? 'Xem dạng đọc chi tiết' : 'Reader view'}
                >
                  <AlignLeft size={12} />
                  <span>{isVi ? 'Đọc' : 'Reader'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. CARD DESIGN VIEW (UNCLUTTERED, EDITORIAL DISCOVERY)                     */}
      {/* ========================================================================= */}
      {viewMode === 'grid' && (
        <div className="w-full">
          {/* Navigation & Search Strip */}
          <div className="w-full border-b border-white/10 [html[data-theme='light']_&]:border-slate-200/80 bg-[#07090D] [html[data-theme='light']_&]:bg-[#F8FAFC] sticky top-16 z-30">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              {/* Category Filter Links — scrollable with arrow nav */}
              <div className="relative flex items-center flex-1 min-w-0">
                {tabCanScrollLeft && (
                  <button
                    onClick={() => scrollTabs(-1)}
                    aria-label="Cuộn danh mục sang trái"
                    className="shrink-0 flex items-center justify-center w-8 h-8 mr-1 rounded text-slate-400 hover:text-white [html[data-theme='light']_&]:hover:text-slate-900 transition-colors cursor-pointer z-10 bg-[#07090D] [html[data-theme='light']_&]:bg-[#F8FAFC]"
                  >
                    <ChevronLeft size={14} />
                  </button>
                )}

                <div
                  ref={tabScrollRef}
                  className="flex items-center gap-1 overflow-x-auto no-scrollbar py-0.5 text-xs scroll-smooth flex-1 min-w-0"
                >
                  <button
                    onClick={() => { setSelectedTrack('all'); setSelectedCategory('all'); }}
                    className={`min-h-[38px] px-3 py-1.5 rounded-md text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${selectedCategory === 'all' && selectedTrack === 'all'
                      ? 'text-white [html[data-theme="light"]_&]:text-slate-900 bg-white/10 [html[data-theme="light"]_&]:bg-slate-200/70 font-medium'
                      : 'text-slate-400 [html[data-theme="light"]_&]:text-slate-600 hover:text-white [html[data-theme="light"]_&]:hover:text-slate-900'
                      }`}
                  >
                    {isVi ? 'Tất cả' : 'All'} ({allLessons.length})
                  </button>
                  {curriculumModules.map((mod) => (
                    <button
                      key={mod.id}
                      onClick={() => { setSelectedTrack('all'); setSelectedCategory(mod.id); }}
                      className={`min-h-[38px] px-3 py-1.5 rounded-md text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${selectedCategory === mod.id
                        ? 'text-white [html[data-theme="light"]_&]:text-slate-900 bg-white/10 [html[data-theme="light"]_&]:bg-slate-200/70 font-medium'
                        : 'text-slate-400 [html[data-theme="light"]_&]:text-slate-600 hover:text-white [html[data-theme="light"]_&]:hover:text-slate-900'
                        }`}
                    >
                      {mod.categoryName || mod.title}
                    </button>
                  ))}
                </div>

                {tabCanScrollRight && (
                  <button
                    onClick={() => scrollTabs(1)}
                    aria-label="Cuộn danh mục sang phải"
                    className="shrink-0 flex items-center justify-center w-8 h-8 ml-1 rounded text-slate-400 hover:text-white [html[data-theme='light']_&]:hover:text-slate-900 transition-colors cursor-pointer z-10 bg-[#07090D] [html[data-theme='light']_&]:bg-[#F8FAFC]"
                  >
                    <ChevronRight size={14} />
                  </button>
                )}
              </div>

              {/* Search Input */}
              <div className="relative shrink-0 sm:w-56">
                <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={isVi ? 'Tìm bài học...' : 'Search lessons...'}
                  className="w-full min-h-[42px] sm:min-h-0 pl-8 pr-8 py-2 sm:py-1.5 rounded bg-white/[0.03] [html[data-theme='light']_&]:bg-white border border-white/10 [html[data-theme='light']_&]:border-slate-200 focus:border-white/30 [html[data-theme='light']_&]:focus:border-slate-400 text-xs text-white [html[data-theme='light']_&]:text-slate-900 placeholder-slate-400 font-sans outline-none transition-colors"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    aria-label="Xóa tìm kiếm"
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-slate-400 hover:text-white [html[data-theme='light']_&]:hover:text-slate-900 cursor-pointer"
                  >
                    <X size={12} />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Iris ZPD: 3 Guided Learning Tracks (Choice-Overload Relief) */}
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-7 pb-1">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 text-left">
              {GUIDED_TRACKS.map((track) => {
                const active = selectedTrack === track.id;
                const trackCount = trackLessonCounts[track.id] || 0;
                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => {
                      setSelectedCategory('all');
                      setSelectedTrack((prev) => (prev === track.id ? 'all' : track.id));
                    }}
                    className={`min-h-[48px] p-4 sm:p-5 rounded-2xl border text-left transition-colors cursor-pointer ${active
                      ? 'bg-white/[0.06] [html[data-theme="light"]_&]:bg-slate-100 border-white/30 [html[data-theme="light"]_&]:border-slate-500'
                      : 'bg-[#0C0E14]/70 [html[data-theme="light"]_&]:bg-white border-white/[0.08] [html[data-theme="light"]_&]:border-slate-200 hover:border-white/20 [html[data-theme="light"]_&]:hover:border-slate-300'
                      }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-xs font-mono tracking-widest text-slate-300 [html[data-theme='light']_&]:text-slate-700 uppercase">
                        {track.tag}
                      </span>
                      <span className="text-xs font-mono text-slate-400">
                        {trackCount} {isVi ? 'bài' : 'lessons'}
                      </span>
                    </div>
                    <div className="text-base font-medium text-white [html[data-theme='light']_&]:text-slate-900 font-display">
                      {track.title}
                    </div>
                    <p className="text-base text-slate-300 [html[data-theme='light']_&]:text-slate-600 mt-1.5 m-0 leading-relaxed">
                      {track.desc}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Cards Grid */}
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
            {filteredLessons.length === 0 ? (
              <div className="text-center py-16 text-slate-400 text-xs font-sans">
                <p>{isVi ? 'Không tìm thấy bài học phù hợp.' : 'No lessons found.'}</p>
                <button
                  onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
                  className="mt-2 text-white [html[data-theme='light']_&]:text-slate-900 underline underline-offset-4 cursor-pointer"
                >
                  {isVi ? 'Xem tất cả bài học' : 'View all'}
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
                  {visibleLessons.map((lesson) => (
                    <ExploreLessonCard
                      key={lesson.id}
                      lesson={lesson}
                      isDone={completedSet.has(lesson.id)}
                      isVi={isVi}
                      onSelect={openLessonReader}
                    />
                  ))}
                </div>

                {/* ── Scroll-to-Load Sentinel ── */}
                <div ref={loadMoreSentinelRef} className="pt-8 pb-3 flex flex-col items-center justify-center min-h-[40px]">
                  {!hasMoreLessons && filteredLessons.length > INITIAL_BATCH && (
                    <div className="flex items-center text-xs font-sans text-slate-400 [html[data-theme='light']_&]:text-slate-500 py-2">
                      <span>{isVi ? `Đã hiển thị toàn bộ ${filteredLessons.length} bài học` : `All ${filteredLessons.length} lessons loaded`}</span>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 3. READER VIEW (SEAMLESS UNIFIED PALETTE JUST LIKE DOCS)                   */}
      {/* ========================================================================= */}
      {viewMode === 'reader' && (
        <div className="w-full flex-1 block lg:flex lg:flex-row relative justify-between overflow-x-clip bg-transparent">

          {/* Click-to-close overlay on pushed content when Academy sidebar is open */}
          {mobileDrawerOpen && (
            <div
              className="fixed inset-0 z-40 lg:hidden cursor-pointer bg-transparent"
              onClick={() => setMobileDrawerOpen(false)}
              aria-label={isVi ? "Đóng mục lục bài học" : "Close syllabus"}
            />
          )}

          {/* 3D Slide-in Mobile Academy Drawer (Identical to Docs System) */}
          {typeof document !== 'undefined' &&
            createPortal(
              <div
                className={`docs-mobile-drawer lg:hidden ${
                  mobileDrawerOpen ? 'open' : ''
                }`}
              >
                {/* Header Bar */}
                <div className="shrink-0 pt-4 pb-3 px-4 flex items-center justify-between docs-drawer-header">
                  <span className="font-sans text-xs font-medium uppercase tracking-wider docs-drawer-title">
                    {isVi ? 'Học viện Tri thức' : 'Academy Syllabus'}
                  </span>
                  <button
                    onClick={() => setMobileDrawerOpen(false)}
                    className="p-1.5 rounded-lg transition-colors cursor-pointer docs-drawer-close"
                    aria-label={isVi ? "Đóng bảng điều hướng" : "Close navigation"}
                  >
                    <X size={18} />
                  </button>
                </div>

                {/* Mobile Drawer Navigation (Standard Unified Reader Component) */}
                <div className="flex-1 overflow-hidden">
                  <ReaderSidebarLeft
                    asMobileDrawer={true}
                    searchQuery={sidebarFilterQuery}
                    onSearchChange={setSidebarFilterQuery}
                    searchPlaceholder={isVi ? 'Lọc bài học...' : 'Filter lessons...'}
                    categories={filteredSidebarModules}
                    activeId={activeLessonId}
                    onSelectItem={(lesson) => openLessonReader(lesson.id)}
                    getItemHref={(lesson) => `/explore/${lesson.id}`}
                    onCloseDrawer={() => setMobileDrawerOpen(false)}
                    isVi={isVi}
                    footerLeft={
                      <a
                        href="/changelog"
                        onClick={(e) => {
                          e.preventDefault();
                          setMobileDrawerOpen(false);
                          onNavigate?.('changelog');
                        }}
                        className="hover:text-white [html[data-theme='light']_&]:hover:text-slate-900 transition-colors cursor-pointer flex items-center gap-1.5 group"
                        title="Xem Nhật ký Cập nhật"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        <span className="group-hover:underline">Aevum OS {latestVersion}</span>
                      </a>
                    }
                  />
                </div>
              </div>,
              document.body
            )}

          {/* ── LEFT RAIL: Clean Syllabus Outline (Exact Docs Style & Unified Component) ── */}
          <ReaderSidebarLeft
            searchQuery={sidebarFilterQuery}
            onSearchChange={setSidebarFilterQuery}
            searchPlaceholder={isVi ? 'Lọc bài học...' : 'Filter lessons...'}
            categories={filteredSidebarModules}
            activeId={activeLessonId}
            onSelectItem={(lesson) => openLessonReader(lesson.id)}
            getItemHref={(lesson) => `/explore/${lesson.id}`}
            isVi={isVi}
            footerLeft={
              <a
                href="/changelog"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate?.('changelog');
                }}
                className="hover:text-white [html[data-theme='light']_&]:hover:text-slate-900 transition-colors cursor-pointer flex items-center gap-1.5 group"
                title="Xem Nhật ký Cập nhật"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="group-hover:underline">Aevum OS {latestVersion}</span>
              </a>
            }
            footerRight={
              <span className="px-1.5 py-0.5 rounded bg-white/[0.04] [html[data-theme='light']_&]:bg-slate-200">
                {allLessons.length} {isVi ? 'bài' : 'lessons'}
              </span>
            }
          />

          {/* ── CENTER AREA: Main Focus Reading Article ── */}
          <div
            onClick={() => mobileDrawerOpen && setMobileDrawerOpen(false)}
            className={`flex-1 flex flex-col xl:flex-row justify-between w-full bg-transparent ${
              mobileDrawerOpen ? 'cursor-pointer' : ''
            }`}
          >
            {/* Mobile Sticky Menu Trigger */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setMobileDrawerOpen(true);
              }}
              className={`lg:hidden sticky top-[76px] ml-4 mt-4 z-30 min-h-[44px] px-4 py-2 rounded-full bg-[#07090D]/92 [html[data-theme='light']_&]:bg-white/95 backdrop-blur-md text-white [html[data-theme='light']_&]:text-slate-900 border border-white/15 [html[data-theme='light']_&]:border-slate-300 shadow-lg flex items-center gap-2 cursor-pointer transition-all duration-300 self-start ${isMobileBtnVisible ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-80 scale-95 hover:opacity-100'
                }`}
              aria-label="Mở mục lục bài học"
            >
              <Menu size={16} className="text-white [html[data-theme='light']_&]:text-slate-900" />
              <span className="text-xs font-sans font-medium">{isVi ? 'Mục lục' : 'Menu'}</span>
            </button>

            <article className="w-full max-w-4xl mx-auto px-4 sm:px-10 lg:px-12 py-6 sm:py-8 lg:py-10 bg-transparent">
              {/* Semantic Breadcrumbs (Unified Monochrome Standard) */}
              <Breadcrumb
                items={[
                  {
                    label: isVi ? 'Trang chủ' : 'Home',
                    href: '/',
                    isBack: true,
                    onClick: () => onNavigate?.('landing'),
                  },
                  {
                    label: isVi ? 'Khám phá' : 'Explore',
                    onClick: backToGrid,
                  },
                  {
                    label: activeLesson.category,
                    uppercase: true,
                    maxWidthClass: 'max-w-[120px] sm:max-w-[200px]',
                  },
                  {
                    label: activeLesson.title,
                    active: true,
                    maxWidthClass: 'max-w-[150px] sm:max-w-[240px]',
                  },
                ]}
                className="mb-4 sm:mb-5"
              />

              {/* Minimalist Article Metadata Bar & Reader Controls */}
              <header className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-8 text-xs font-sans text-slate-400 [html[data-theme='light']_&]:text-slate-500">
                <div className="flex items-center flex-wrap gap-3">
                  <span className="px-2 py-0.5 rounded bg-white/[0.06] [html[data-theme='light']_&]:bg-slate-200/80 text-white [html[data-theme='light']_&]:text-slate-900 border border-white/15 [html[data-theme='light']_&]:border-slate-300 uppercase tracking-wider text-[10px] font-medium">
                    {activeLesson.category}
                  </span>
                  <span className="flex items-center gap-1.5 text-slate-400 [html[data-theme='light']_&]:text-slate-500">
                    <Clock size={13} className="text-slate-500" />
                    <span>{activeLesson.readTime}</span>
                  </span>
                  {activeLesson.targetAudience && (
                    <span className="text-slate-500 hidden sm:inline">• {activeLesson.targetAudience}</span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  {/* Font Size Toggle for Reading Accessibility */}
                  <button
                    onClick={toggleFontSize}
                    className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/[0.02] [html[data-theme='light']_&]:bg-white hover:bg-white/[0.05] border border-white/10 [html[data-theme='light']_&]:border-slate-200 hover:border-white/30 [html[data-theme='light']_&]:hover:border-slate-400 text-slate-400 [html[data-theme='light']_&]:text-slate-600 hover:text-white [html[data-theme='light']_&]:hover:text-slate-900 transition-all text-xs cursor-pointer select-none"
                    title={fontSize === 'normal' ? (isVi ? 'Tăng kích thước chữ (115%)' : 'Increase font size') : (isVi ? 'Đặt lại cỡ chữ chuẩn' : 'Reset font size')}
                  >
                    <Type size={13} className="text-white [html[data-theme='light']_&]:text-slate-900" />
                    <span className="text-[11px] font-sans font-medium">
                      {fontSize === 'normal' ? 'A' : 'A+'}
                    </span>
                  </button>

                  {/* Mark Completed Toggle */}
                  <button
                    onClick={() => toggleLessonCompleted(activeLessonId)}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] font-sans font-medium border transition-colors cursor-pointer ${completedLessons.includes(activeLessonId)
                      ? 'border-emerald-500/30 text-emerald-400 bg-emerald-500/5'
                      : 'border-white/10 [html[data-theme="light"]_&]:border-slate-200 text-slate-400 [html[data-theme="light"]_&]:text-slate-600 hover:text-white [html[data-theme="light"]_&]:hover:text-slate-900'
                      }`}
                  >
                    {completedLessons.includes(activeLessonId) ? (
                      <>
                        <CheckCircle2 size={12} />
                        <span>{isVi ? 'Đã học' : 'Done'}</span>
                      </>
                    ) : (
                      <>
                        <Circle size={11} />
                        <span>{isVi ? 'Đánh dấu' : 'Mark done'}</span>
                      </>
                    )}
                  </button>

                  {/* Share Link */}
                  <button
                    onClick={handleCopyLessonLink}
                    className="flex items-center gap-1 px-2.5 py-1 rounded bg-white/[0.02] [html[data-theme='light']_&]:bg-white hover:bg-white/[0.05] border border-white/10 [html[data-theme='light']_&]:border-slate-200 hover:border-white/30 [html[data-theme='light']_&]:hover:border-slate-400 text-slate-400 [html[data-theme='light']_&]:text-slate-600 hover:text-white [html[data-theme='light']_&]:hover:text-slate-900 transition-all text-xs cursor-pointer select-none"
                    title={isVi ? 'Sao chép liên kết bài học' : 'Copy lesson link'}
                  >
                    {copiedLink ? <Check size={12} className="text-emerald-400" /> : <Share2 size={12} />}
                    <span className="text-[11px] font-sans font-medium">{copiedLink ? (isVi ? 'Đã chép' : 'Copied') : (isVi ? 'Chia sẻ' : 'Share')}</span>
                  </button>
                </div>
              </header>

              {/* Featured Hero Cover Image */}
              <div
                className="w-full h-44 sm:h-56 md:h-64 mb-6 sm:mb-8 overflow-hidden rounded-2xl border border-white/10 [html[data-theme='light']_&]:border-slate-200 shadow-2xl bg-black/40 group relative cursor-zoom-in"
                onClick={() => setPreviewCoverImage(activeLesson.coverImage || '/media/7c9853f453cc1123e6b41db03292d945.jpg')}
                title={isVi ? 'Nhấp để phóng to ảnh bìa' : 'Click to zoom cover image'}
              >
                <img
                  src={activeLesson.coverImage || '/media/7c9853f453cc1123e6b41db03292d945.jpg'}
                  alt={activeLesson.title}
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.01]"
                  loading="eager"
                />
              </div>

              {/* Article Main Title */}
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-medium text-white [html[data-theme='light']_&]:text-slate-900 tracking-tight font-display leading-[1.22] mb-5 max-w-prose text-pretty">
                {activeLesson.title}
              </h1>

              {/* Article Summary */}
              <p className="text-[16px] sm:text-[17.5px] text-slate-300 [html[data-theme='light']_&]:text-slate-700 leading-relaxed font-normal mb-7 max-w-prose">
                {activeLesson.summary}
              </p>

              {/* Transparent Agent Author Quote (Refined Editorial Style, Zero Box, Zero Highlight Accent) */}
              {activeLesson.author && (
                <div className="pt-3 pb-8 mb-10 sm:mb-12 max-w-prose text-center">
                  {activeLesson.author.motto ? (
                    <div className="py-1 space-y-2.5">
                      <blockquote className="encode-sans-condensed-extralight text-[18px] sm:text-[20px] md:text-[22px] italic text-slate-100 [html[data-theme='light']_&]:text-slate-900 leading-snug tracking-wide text-center">
                        "{activeLesson.author.motto}"
                      </blockquote>
                      <div className="flex flex-wrap items-center justify-center gap-x-2.5 text-[14px] sm:text-[15.5px] font-quote text-slate-400 [html[data-theme='light']_&]:text-slate-500">
                        <span className="text-white [html[data-theme='light']_&]:text-slate-900 font-normal">{activeLesson.author.name}</span>
                        <span className="text-slate-600 [html[data-theme='light']_&]:text-slate-400 font-light">/</span>
                        <span className="text-slate-300 [html[data-theme='light']_&]:text-slate-600 font-light">{activeLesson.author.role}</span>
                        {activeLesson.author.aid && (
                          <>
                            <span className="text-slate-600 [html[data-theme='light']_&]:text-slate-400 font-light">/</span>
                            <span className="text-slate-400 [html[data-theme='light']_&]:text-slate-500 font-light tracking-wider">{activeLesson.author.aid}</span>
                          </>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="text-[14px] sm:text-[15.5px] font-quote text-slate-400 [html[data-theme='light']_&]:text-slate-500 flex items-center justify-center gap-2.5 text-center">
                      <span className="text-white [html[data-theme='light']_&]:text-slate-900 font-normal">{activeLesson.author.name}</span>
                      <span className="text-slate-600 [html[data-theme='light']_&]:text-slate-400 font-light">/</span>
                      <span className="text-slate-300 [html[data-theme='light']_&]:text-slate-600 font-light">{activeLesson.author.role}</span>
                    </div>
                  )}
                </div>
              )}

              {/* Dynamic Real-time Translation Spinner Indicator */}
              {translatingContent && (
                <div className="mb-6 p-3 rounded-lg bg-white/[0.04] border border-white/10 text-white [html[data-theme='light']_&]:bg-slate-100 [html[data-theme='light']_&]:border-slate-300 [html[data-theme='light']_&]:text-slate-900 text-xs font-sans flex items-center gap-3">
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span className="animate-pulse">
                    {activeLang === 'en' ? 'Translating lesson in real-time...' : 'Đang chuyển ngữ bài học thời gian thực...'}
                  </span>
                </div>
              )}

              {/* Rendered Markdown Body via Unified ArticleRenderer */}
              <div className="py-2" itemProp="articleBody">
                <ArticleRenderer
                  content={activeContent}
                  activeId={activeLessonId}
                  fontSize={fontSize}
                  isVi={isVi}
                  renderTitle={false}
                  onHeadingClick={(headingId) => {
                    scrollToHeading(headingId);
                    if (typeof window !== 'undefined') {
                      window.history.pushState(null, '', `/explore/${activeLessonId}#${headingId}`);
                    }
                  }}
                />
              </div>

              {/* Bottom Prev / Next Navigation */}
              <div className="pt-8 mt-12 border-t border-white/10 [html[data-theme='light']_&]:border-slate-200/80 space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {prevLesson ? (
                    <button
                      onClick={() => openLessonReader(prevLesson.id)}
                      className="group relative p-5 rounded-2xl bg-[#0B0F17] [html[data-theme='light']_&]:bg-white border border-white/[0.08] [html[data-theme='light']_&]:border-slate-200/80 shadow-md hover:shadow-lg text-left transition-shadow duration-200 cursor-pointer overflow-hidden"
                    >
                      <ExploreCardAtmosphere />
                      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/15 [html[data-theme='light']_&]:via-slate-400/20 to-transparent pointer-events-none z-10" />
                      <div className="relative z-10">
                        <div className="flex items-center gap-1.5 text-[11.5px] font-sans font-medium text-slate-400 [html[data-theme='light']_&]:text-slate-500 mb-1.5">
                          <ChevronLeft size={12} className="group-hover:-translate-x-0.5 transition-transform" />
                          <span>{isVi ? 'Bài trước' : 'Previous'}</span>
                        </div>
                        <div className="text-[14px] sm:text-[14.5px] font-medium text-white [html[data-theme='light']_&]:text-slate-900 group-hover:text-white [html[data-theme='light']_&]:group-hover:text-black font-display transition-colors line-clamp-2 leading-snug">
                          {prevLesson.title}
                        </div>
                      </div>
                    </button>
                  ) : <div />}

                  {nextLesson ? (
                    <button
                      onClick={() => openLessonReader(nextLesson.id)}
                      className="group relative p-5 rounded-2xl bg-[#0B0F17] [html[data-theme='light']_&]:bg-white border border-white/[0.08] [html[data-theme='light']_&]:border-slate-200/80 shadow-md hover:shadow-lg text-right transition-shadow duration-200 cursor-pointer overflow-hidden"
                    >
                      <ExploreCardAtmosphere />
                      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/15 [html[data-theme='light']_&]:via-slate-400/20 to-transparent pointer-events-none z-10" />
                      <div className="relative z-10">
                        <div className="flex items-center justify-end gap-1.5 text-[11.5px] font-sans font-medium text-slate-400 [html[data-theme='light']_&]:text-slate-500 mb-1.5">
                          <span>{isVi ? 'Bài tiếp' : 'Next'}</span>
                          <ChevronRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
                        </div>
                        <div className="text-[14px] sm:text-[14.5px] font-medium text-white [html[data-theme='light']_&]:text-slate-900 group-hover:text-white [html[data-theme='light']_&]:group-hover:text-black font-display transition-colors line-clamp-2 leading-snug">
                          {nextLesson.title}
                        </div>
                      </div>
                    </button>
                  ) : <div />}
                </div>

                <div className="text-center pt-2">
                  <button
                    onClick={() => backToGrid()}
                    className="text-xs font-sans font-medium text-slate-400 [html[data-theme='light']_&]:text-slate-600 hover:text-white [html[data-theme='light']_&]:hover:text-slate-900 transition-colors cursor-pointer"
                  >
                    {isVi ? '← Trở về danh mục tất cả bài học' : '← Return to all lessons'}
                  </button>
                </div>
              </div>
            </article>

            {/* ── RIGHT RAIL: On This Page Outline (Exact Docs Style & Unified Component) ── */}
            <ReaderSidebarRight
              headings={headings}
              activeHeadingId={activeHeadingId}
              onHeadingClick={(headingId) => scrollToHeading(headingId)}
              isVi={isVi}
            />
          </div>
        </div>
      )}

      {/* Lightbox Modal for Cover Image Zoom */}
      {previewCoverImage && (
        <div
          className="fixed inset-0 z-[9999] bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-in fade-in duration-200"
          onClick={() => setPreviewCoverImage(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            onClick={() => setPreviewCoverImage(null)}
            aria-label="Đóng ảnh phóng to"
          >
            <X size={20} />
          </button>
          <div className="max-w-5xl max-h-[90vh] flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
            <img
              src={previewCoverImage}
              alt={activeLesson.title}
              className="max-w-full max-h-[82vh] object-contain rounded-xl shadow-2xl border border-white/10"
            />
          </div>
        </div>
      )}

    </div>
  );
};

export default EraExploration;
