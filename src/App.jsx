import { useState, useEffect, useCallback, lazy, Suspense } from 'react';
import { flushSync } from 'react-dom';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PartnersInfiniteSection } from './components/PartnersInfiniteSection';
import { CoreMissionSection } from './components/CoreMissionSection';
import { ValuePropsSection } from './components/ValuePropsSection';
import { CoEvolutionSection } from './components/CoEvolutionSection';
import { WorkflowStepsSection } from './components/WorkflowStepsSection';
import { ProofMetricsSection } from './components/ProofMetricsSection';
import { IoARoadmapSection } from './components/IoARoadmapSection';
import { FaqSection } from './components/FaqSection';
import { CoralCtaSection } from './components/CoralCtaSection';
import { ScrollToTop } from './components/ScrollToTop';
import { prefetchPage } from './utils/prefetch';
import { CustomCursor } from './components/CustomCursor';
import { useScrollReveal } from './hooks/useScrollReveal';
import { useSEO } from './hooks/useSEO';
import logoImg from '../assets/logos/AevumOS-transparent.webp';
import { translations } from './data/translations';
import { Search, X, Sun, Atom, User } from 'lucide-react';

// Code-split standalone pages & interactive modals on client (synchronous overrides injected during SSR in entry-server.jsx)
const LazyDocs = lazy(() => import('./components/Docs').then(m => ({ default: m.Docs || m.default })));
const LazyEraExploration = lazy(() => import('./components/EraExploration').then(m => ({ default: m.EraExploration || m.default })));
const LazyFooter = lazy(() => import('./components/Footer').then(m => ({ default: m.Footer })));
const LazyPricing = lazy(() => import('./components/Pricing').then(m => ({ default: m.Pricing })));
const LazyAbout = lazy(() => import('./components/About').then(m => ({ default: m.About })));
const LazyChangelog = lazy(() => import('./components/Changelog').then(m => ({ default: m.Changelog })));
const Discussions = lazy(() => import('./components/Discussions').then(m => ({ default: m.Discussions })));
const Profile = lazy(() => import('./components/Profile').then(m => ({ default: m.Profile })));
const LazyPrivacy = lazy(() => import('./components/Privacy').then(m => ({ default: m.Privacy })));
const LazyTerms = lazy(() => import('./components/Terms').then(m => ({ default: m.Terms })));
const LazyAuthLockGate = lazy(() => import('./components/ui/AuthLockGate').then(m => ({ default: m.AuthLockGate })));
const SearchModal = lazy(() => import('./components/SearchModal').then(m => ({ default: m.SearchModal })));
const AuthModal = lazy(() => import('./components/AuthModal').then(m => ({ default: m.AuthModal })));
const TrialModal = lazy(() => import('./components/TrialModal').then(m => ({ default: m.TrialModal })));
const PaymentModal = lazy(() => import('./components/PaymentModal').then(m => ({ default: m.PaymentModal })));
const DesktopAuthSuccessModal = lazy(() => import('./components/DesktopAuthSuccessModal').then(m => ({ default: m.DesktopAuthSuccessModal })));
const PiperNetAuthSuccessModal = lazy(() => import('./components/PiperNetAuthSuccessModal').then(m => ({ default: m.PiperNetAuthSuccessModal })));
const SquarePopupBanner = lazy(() => import('./components/SquarePopupBanner').then(m => ({ default: m.SquarePopupBanner })));

export function App({
  initialPage = null,
  initialLang = 'vi',
  initialDocId = null,
  initialLessonId = null,
  ssrComponents = {}
}) {
  const DocsComponent = ssrComponents.Docs || LazyDocs;
  const ExploreComponent = ssrComponents.EraExploration || LazyEraExploration;
  const PricingView = ssrComponents.Pricing || LazyPricing;
  const AboutView = ssrComponents.About || LazyAbout;
  const ChangelogView = ssrComponents.Changelog || LazyChangelog;
  const PrivacyView = ssrComponents.Privacy || LazyPrivacy;
  const TermsView = ssrComponents.Terms || LazyTerms;
  const AuthLockGateView = ssrComponents.AuthLockGate || LazyAuthLockGate;
  const FooterView = ssrComponents.Footer || LazyFooter;
  const [currentPage, setCurrentPage] = useState(() => {
    if (initialPage) return initialPage;
    if (typeof window !== 'undefined') {
      const path = window.location.pathname.replace(/^\/+/, '').toLowerCase();
      if (['pricing', 'docs', 'about', 'changelog', 'discussions', 'privacy', 'terms', 'explore'].includes(path) || path.startsWith('docs/') || path.startsWith('explore/') || path === 'kham-pha' || path.startsWith('kham-pha/') || path === 'learn' || path.startsWith('learn/') || path === 'academy' || path.startsWith('academy/')) {
        if (path.startsWith('docs/')) return 'docs';
        if (path === 'kham-pha' || path.startsWith('kham-pha/') || path === 'learn' || path.startsWith('learn/') || path === 'academy' || path.startsWith('academy/') || path === 'explore' || path.startsWith('explore/')) return 'explore';
        return path;
      }
    }
    return 'landing';
  });
  const [isTrialModalOpen, setIsTrialModalOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [pendingOpenTrial, setPendingOpenTrial] = useState(false);
  const [pendingRedirectPage, setPendingRedirectPage] = useState(null);
  const [user, setUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [isEyeCare, setIsEyeCare] = useState(() => {
    if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
      return localStorage.getItem('aevum-eyecare') === 'true';
    }
    return false;
  });
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
      return localStorage.getItem('aevum-theme') || 'dark';
    }
    return 'dark';
  });

  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [paymentCycle, setPaymentCycle] = useState('monthly');
  const [paymentTier, setPaymentTier] = useState('pro');

  const handleOpenTrialModal = () => {
    if (!user) {
      setPendingOpenTrial(true);
      setIsAuthModalOpen(true);
    } else {
      setIsTrialModalOpen(true);
    }
  };

  const handleOpenPaymentModal = (cycle = 'monthly', tierSlug = 'pro') => {
    setPaymentCycle(cycle);
    setPaymentTier(tierSlug === 'pioneer' ? 'pioneer' : 'pro');
    if (!user) {
      setIsAuthModalOpen(true);
    } else {
      setIsPaymentModalOpen(true);
    }
  };

  useEffect(() => {
    if (user && pendingOpenTrial) {
      setPendingOpenTrial(false);
      setIsTrialModalOpen(true);
    }
    if (user && pendingRedirectPage) {
      const target = pendingRedirectPage;
      setPendingRedirectPage(null);
      handleNavigate(target);
    }
  }, [user, pendingOpenTrial, pendingRedirectPage]);


  // State for Desktop Handoff Banner & PiperNet Handoff
  const [desktopAuthConnected, setDesktopAuthConnected] = useState(false);
  const [pipernetAuthConnected, setPipernetAuthConnected] = useState(false);
  const [authSession, setAuthSession] = useState(null);
  const [authReturnUrl, setAuthReturnUrl] = useState(() => {
    if (typeof window !== 'undefined' && typeof sessionStorage !== 'undefined') {
      return sessionStorage.getItem('aevum_return_url') || null;
    }
    return null;
  });

  // Helper to extract query parameters from regular search, hash route, or full href
  const getQueryParam = (name) => {
    try {
      const searchParams = new URLSearchParams(window.location.search);
      if (searchParams.get(name)) return searchParams.get(name);

      if (window.location.hash.includes('?')) {
        const hashQuery = window.location.hash.substring(window.location.hash.indexOf('?'));
        const hashParams = new URLSearchParams(hashQuery);
        if (hashParams.get(name)) return hashParams.get(name);
      }

      const match = window.location.href.match(new RegExp(`[?&]${name}=([^&#]*)`));
      return match ? decodeURIComponent(match[1]) : null;
    } catch (e) {
      return null;
    }
  };

  // Dedicated Desktop & PiperNet Broadcast function with multiple heartbeat retries
  const broadcastDesktopSession = useCallback(async (forcedNonce, isSilent = false) => {
    const authParam = getQueryParam('auth');
    const clientParam = getQueryParam('client');
    const storedClient = typeof sessionStorage !== 'undefined' ? sessionStorage.getItem('aevum_auth_client') : null;
    const effectiveNonce = forcedNonce || getQueryParam('nonce') || sessionStorage.getItem('aevum_pipernet_nonce') || sessionStorage.getItem('aevum_desktop_nonce');
    
    // Strict PiperNet intent detection
    const isPiperNet = authParam === 'pipernet' 
      || clientParam === 'pipernet' 
      || storedClient === 'pipernet'
      || (typeof effectiveNonce === 'string' && effectiveNonce.startsWith('pip_'));

    const isHandoffIntent = authParam === 'desktop'
      || authParam === 'pipernet'
      || authParam === 'iframe'
      || Boolean(getQueryParam('nonce'))
      || Boolean(sessionStorage.getItem('aevum_desktop_nonce'))
      || Boolean(sessionStorage.getItem('aevum_pipernet_nonce'));

    // Chỉ kích hoạt nếu có nonce hợp lệ
    if (!isHandoffIntent || !effectiveNonce) return;

    try {
      const { supabase } = await import('./services/supabaseClient');
      let { data: { session } } = await supabase.auth.getSession();
      if (!session || !session.user) return;

      // Đảm bảo token luôn mới trước khi phát đi
      const now = Math.floor(Date.now() / 1000);
      if (session.expires_at && session.expires_at <= now + 60) {
        try {
          const { data: refreshed } = await supabase.auth.refreshSession();
          if (refreshed?.session) {
            session = refreshed.session;
            setAuthSession(session);
          }
        } catch (refreshErr) {
          console.warn('[Handoff] Token refresh warning:', refreshErr);
        }
      }

      const mode = isSilent ? 'Silent iframe' : (isPiperNet ? 'PiperNet' : 'Desktop');
      console.log(`[${mode} Handoff] Broadcasting token to channel:`, `auth-handoff:${effectiveNonce}`);
      const channel = supabase.channel(`auth-handoff:${effectiveNonce}`);

      channel.subscribe((status) => {
        if (status === 'SUBSCRIBED') {
          const sendSession = () => {
            channel.send({
              type: 'broadcast',
              event: 'session',
              payload: {
                access_token: session.access_token,
                refresh_token: session.refresh_token,
                user: session.user,
              },
            });
          };

          // Send immediately and repeat once after 500ms
          sendSession();
          setTimeout(sendSession, 500);

          // Chỉ hiện UI khi không phải silent iframe mode
          if (!isSilent) {
            if (isPiperNet) {
              setPipernetAuthConnected(true);
              setDesktopAuthConnected(false);
            } else {
              setDesktopAuthConnected(true);
              setPipernetAuthConnected(false);
            }
            setIsAuthModalOpen(false);
          }

          // Xóa nonce khỏi sessionStorage sau khi đã phát thành công
          sessionStorage.removeItem('aevum_desktop_nonce');
          sessionStorage.removeItem('aevum_pipernet_nonce');

          setTimeout(() => {
            channel.unsubscribe();
          }, 4000);
        }
      });
    } catch (err) {
      console.error('[Handoff] Broadcast failed:', err);
    }
  }, []);

  // Handle ?auth=signin, ?auth=login, ?auth=desktop, ?auth=pipernet, ?auth=iframe parameter
  useEffect(() => {
    const authType = getQueryParam('auth');
    const clientType = getQueryParam('client');
    const urlNonce = getQueryParam('nonce');
    const returnUrl = getQueryParam('return_url') || getQueryParam('redirect_uri');

    const isPiperNet = authType === 'pipernet'
      || clientType === 'pipernet'
      || (typeof urlNonce === 'string' && urlNonce.startsWith('pip_'))
      || sessionStorage.getItem('aevum_auth_client') === 'pipernet';

    if (isPiperNet) {
      sessionStorage.setItem('aevum_auth_client', 'pipernet');
      sessionStorage.removeItem('aevum_desktop_nonce');
      if (urlNonce) sessionStorage.setItem('aevum_pipernet_nonce', urlNonce);
    } else if (authType === 'desktop') {
      sessionStorage.setItem('aevum_auth_client', 'desktop');
      sessionStorage.removeItem('aevum_pipernet_nonce');
      if (urlNonce) sessionStorage.setItem('aevum_desktop_nonce', urlNonce);
    } else if (urlNonce) {
      sessionStorage.setItem('aevum_desktop_nonce', urlNonce);
    }

    if (returnUrl) {
      sessionStorage.setItem('aevum_return_url', returnUrl);
      setAuthReturnUrl(returnUrl);
    }

    // Silent iframe mode: broadcast if logged in, no UI, no modal
    if (authType === 'iframe' && urlNonce) {
      import('./services/supabaseClient').then(async ({ supabase }) => {
        try {
          let { data: { session } } = await supabase.auth.getSession();
          if (session?.user) {
            const now = Math.floor(Date.now() / 1000);
            if (session.expires_at && session.expires_at <= now + 60) {
              const { data: refreshed } = await supabase.auth.refreshSession();
              if (refreshed?.session) session = refreshed.session;
            }

            // Gửi postMessage trực tiếp cho parent window (PiperNet Hub)
            if (window.parent && window.parent !== window) {
              window.parent.postMessage({
                type: 'PIPERNET_AUTH_SUCCESS',
                payload: {
                  access_token: session.access_token,
                  refresh_token: session.refresh_token,
                  user: session.user,
                }
              }, '*');
            }

            broadcastDesktopSession(urlNonce, true);
          } else {
            // Không có session
            if (window.parent && window.parent !== window) {
              window.parent.postMessage({ type: 'PIPERNET_AUTH_NONE' }, '*');
            }
          }
        } catch {
          if (window.parent && window.parent !== window) {
            window.parent.postMessage({ type: 'PIPERNET_AUTH_NONE' }, '*');
          }
        }
      });
      return; // Không làm gì thêm với iframe mode
    }

    if (authType === 'signin' || authType === 'login' || authType === 'desktop' || authType === 'pipernet' || getQueryParam('openAuth') === 'true') {
      import('./services/supabaseClient').then(({ supabase }) => {
        supabase.auth.getSession().then(({ data: { session } }) => {
          if (!session?.user) {
            setIsAuthModalOpen(true);
          } else {
            broadcastDesktopSession(urlNonce);
          }
        });
      });
    }
  }, [broadcastDesktopSession]);

  // If user state updates and desktop/pipernet nonce exists, broadcast session
  useEffect(() => {
    const effectiveNonce = getQueryParam('nonce') || sessionStorage.getItem('aevum_pipernet_nonce') || sessionStorage.getItem('aevum_desktop_nonce');
    if (effectiveNonce && user) {
      broadcastDesktopSession(effectiveNonce);
    }
  }, [user, broadcastDesktopSession]);

  // Supabase Auth session listener (asynchronous on client only)
  useEffect(() => {
    let unsub = null;
    import('./services/supabaseClient').then(({ supabase }) => {
      supabase.auth.getSession().then(({ data: { session } }) => {
        setUser(session?.user ?? null);
        setAuthSession(session ?? null);
        if (session?.user) {
          broadcastDesktopSession();
        }
      });

      const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
        setUser(session?.user ?? null);
        setAuthSession(session ?? null);
        if (session?.user && (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED' || event === 'INITIAL_SESSION')) {
          broadcastDesktopSession();
        }
      });
      unsub = subscription;
    });

    return () => {
      if (unsub) unsub.unsubscribe();
    };
  }, [broadcastDesktopSession]);

  // Fetch user profile (role, full_name) when session updates
  useEffect(() => {
    if (user?.id) {
      import('./services/DiscussionService').then(({ DiscussionService }) => {
        DiscussionService.getUserProfile(user.id).then(profile => {
          setUserProfile(profile);
        });
      });
    } else {
      setUserProfile(null);
    }
  }, [user?.id]);

  // Toggle eye-care class on body
  useEffect(() => {
    localStorage.setItem('aevum-eyecare', isEyeCare);
    if (isEyeCare) {
      document.body.classList.add('eye-care-active');
    } else {
      document.body.classList.remove('eye-care-active');
    }
  }, [isEyeCare]);

  // Toggle theme mode attribute on html element
  useEffect(() => {
    localStorage.setItem('aevum-theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const handleToggleTheme = (e) => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';

    // Fallback if browser doesn't support View Transitions API
    if (!document.startViewTransition) {
      setTheme(nextTheme);
      return;
    }

    const x = e?.clientX ?? (window.innerWidth - 60);
    const y = e?.clientY ?? (window.innerHeight / 2);
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = document.startViewTransition(() => {
      flushSync(() => {
        setTheme(nextTheme);
        document.documentElement.setAttribute('data-theme', nextTheme);
      });
    });

    transition.ready.then(() => {
      const clipPath = [
        `circle(0px at ${x}px ${y}px)`,
        `circle(${endRadius}px at ${x}px ${y}px)`
      ];
      document.documentElement.animate(
        {
          clipPath: clipPath
        },
        {
          duration: 800,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          pseudoElement: '::view-transition-new(root)'
        }
      );
    });
  };


  // Initialize Scroll Reveal Animations Hook
  useScrollReveal([currentPage]);

  // Language Preference Manager (Default to 'vi')
  const [activeLang, setActiveLang] = useState(() => {
    if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
      const saved = localStorage.getItem('aevum-lang');
      return saved === 'en' ? 'en' : 'vi';
    }
    return initialLang;
  });

  const handleLanguageChange = (lang) => {
    setActiveLang(lang);
    localStorage.setItem('aevum-lang', lang);
  };

  // Dynamic SEO & Generative Engine Optimization (GEO) Head Manager
  useSEO(currentPage, activeLang);

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const t = translations[activeLang] || translations.en;

  // Global shortcut listener for Command Palette (Ctrl+K or Cmd+K)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Lock background body scroll and pause Lenis engine when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      if (window.lenis) window.lenis.stop();
      document.body.style.overflow = 'hidden';
    } else {
      if (window.lenis) window.lenis.start();
      document.body.style.overflow = '';
    }
    return () => {
      if (window.lenis) window.lenis.start();
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  // Helper scroll function
  const scrollToTarget = (target, offset = -80) => {
    if (window.lenis) {
      window.lenis.scrollTo(target, { offset, duration: 0.75 });
    } else if (typeof target === 'string') {
      const el = document.querySelector(target);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: target, behavior: 'smooth' });
    }
  };

  // Handle mobile drawer links scrolling
  const handleNavLink = (e, target) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const scrollToElement = () => {
      const el = document.getElementById(target);
      if (el) {
        if (window.lenis) {
          window.lenis.scrollTo(el, { offset: -80, duration: 0.75 });
        } else {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }
    };

    if (currentPage !== 'landing') {
      handleNavigate('landing');
      setTimeout(scrollToElement, 150);
    } else {
      scrollToElement();
    }
  };

  // Full Clean Path & Hash Routing Listener (supports /about, /docs, /changelog, #breakthroughs, etc.)
  useEffect(() => {
    const handleLocationChange = () => {
      const path = window.location.pathname.replace(/^\/+/, '').toLowerCase();
      const hash = window.location.hash.replace('#', '').toLowerCase();

      if (path === 'about' || hash === 'about') {
        setCurrentPage('about');
        scrollToTarget(0);
      } else if (path === 'pricing' || hash === 'pricing') {
        setCurrentPage('pricing');
        scrollToTarget(0);
      } else if (path === 'docs' || path.startsWith('docs/') || hash === 'docs' || (typeof window !== 'undefined' && window.location.search.includes('doc='))) {
        setCurrentPage('docs');
        if (!window.location.hash) {
          scrollToTarget(0);
        }
      } else if (path === 'explore' || path.startsWith('explore/') || path === 'kham-pha' || path.startsWith('kham-pha/') || path === 'learn' || path.startsWith('learn/') || path === 'academy' || path.startsWith('academy/') || hash === 'explore') {
        setCurrentPage('explore');
        // Cleanly rewrite legacy Vietnamese / alias routes to English /explore without full page reload
        if (typeof window !== 'undefined' && (path.startsWith('kham-pha') || path.startsWith('learn') || path.startsWith('academy'))) {
          const parts = window.location.pathname.replace(/^\/+/, '').split('/');
          const suffix = parts[1] ? `/${parts[1]}` : '';
          window.history.replaceState(null, '', `/explore${suffix}`);
        }
        if (!window.location.hash) {
          scrollToTarget(0);
        }
      } else if (path === 'changelog' || hash === 'changelog') {
        setCurrentPage('changelog');
        scrollToTarget(0);
      } else if (path === 'discussions' || hash === 'discussions') {
        setCurrentPage('discussions');
        scrollToTarget(0);
      } else if (path === 'privacy' || hash === 'privacy') {
        setCurrentPage('privacy');
        scrollToTarget(0);
      } else if (path === 'terms' || hash === 'terms') {
        setCurrentPage('terms');
        scrollToTarget(0);
      } else if (hash && hash !== 'landing' && hash !== 'home') {
        // Landing anchor section (#breakthroughs, #architecture, #orchestration, #cli)
        setCurrentPage('landing');
        setTimeout(() => {
          const el = document.getElementById(hash);
          if (el) {
            scrollToTarget(el, -80);
          }
        }, 100);
      } else {
        setCurrentPage('landing');
      }
    };

    // Initialize on mount
    handleLocationChange();

    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, []);

  // Handle routing navigation and scroll to top with Clean URL paths & Native View Transitions
  const handleNavigate = (page, docId = null, headingId = null) => {
    const protectedPages = ['discussions', 'profile'];
    if (protectedPages.includes(page) && !user) {
      setPendingRedirectPage(page);
      setIsAuthModalOpen(true);
      return;
    }

    const performNavigation = () => {
      setCurrentPage(page);
      if (page === 'landing') {
        window.history.pushState(null, '', '/');
        scrollToTarget(0);
      } else if (page === 'docs') {
        const url = docId ? `/docs?doc=${docId}${headingId ? `#${headingId}` : ''}` : '/docs';
        window.history.pushState(null, '', url);
        window.dispatchEvent(new Event('popstate'));
        if (!headingId) scrollToTarget(0);
      } else if (page === 'explore' || page === 'kham-pha' || page === 'learn') {
        const url = docId ? `/explore/${docId}` : '/explore';
        window.history.pushState(null, '', url);
        window.dispatchEvent(new Event('popstate'));
        scrollToTarget(0);
      } else {
        window.history.pushState(null, '', `/${page}`);
        scrollToTarget(0);
      }
    };

    if (typeof document !== 'undefined' && document.startViewTransition) {
      document.startViewTransition(() => {
        flushSync(performNavigation);
      });
    } else {
      performNavigation();
    }
  };


  // Dynamic SEO & Meta Tags Manager per Page & Language
  useEffect(() => {
    const isVi = activeLang === 'vi';

    const seoConfig = {
      landing: {
        title: isVi
          ? 'Aevum OS — Hệ điều hành Agent Độc lập & Bộ não Ngoại vi'
          : 'Aevum OS — Standalone Agentic OS & Workspace External Brain',
        description: isVi
          ? 'Aevum OS là Hệ điều hành không gian làm việc độc lập và Bộ não ngoại vi — lưu giữ bộ nhớ hướng tên miền (DDD), biểu đồ bộ nhớ tự phục hồi và điều phối biệt đội đa agent tự trị.'
          : 'Aevum OS is an independent workspace Operating System and External Brain housing domain-driven planning, self-healing memory graphs, and autonomous multi-agent squad orchestration.',
        url: 'https://www.aevum.ai.vn/'
      },
      pricing: {
        title: isVi
          ? 'Bảng Giá & Gói Phân Hạng Thành Viên — Aevum OS'
          : 'Transparent Pricing & Membership Tiers — Aevum OS',
        description: isVi
          ? 'Bảng giá chính thức Aevum OS: Gói Community miễn phí vĩnh viễn Local-First và gói Pro siêu việt tặng 14 ngày trải nghiệm Biệt đội Đa Agent & Đồng bộ Ký ức Đám mây.'
          : 'Official pricing for Aevum OS: Free forever Local-First Community tier and supercharged Pro tier with 14-Day Free Beta Trial for Autonomous Multi-Agent Squads.',
        url: 'https://www.aevum.ai.vn/pricing'
      },
      docs: {
        title: isVi
          ? 'Tài liệu Kỹ thuật & Hướng dẫn sử dụng — Aevum OS'
          : 'Technical Documentation & Guides — Aevum OS',
        description: isVi
          ? 'Khám phá bộ tài liệu kỹ thuật đầy đủ của Aevum OS: Hướng dẫn cài đặt MCP daemon, nghi thức bắt tay, công cụ bộ nhớ DDD, điều phối biệt đội agent và mạng lưới PiperNet.'
          : 'Explore complete Aevum OS technical documentation: MCP daemon setup, handshake ritual, DDD memory tools, autonomous squad orchestration, and PiperNet mesh.',
        url: 'https://www.aevum.ai.vn/docs'
      },
      explore: {
        title: isVi
          ? 'Khám phá Kỉ nguyên AI — Học viện Tri thức & Tác nhân Tự chủ | Aevum OS'
          : 'Explore AI Era — Autonomous Agent Academy & Knowledge Hub | Aevum OS',
        description: isVi
          ? 'Khám phá kỉ nguyên Agentic AI: Giáo trình mở miễn phí về kiến trúc hệ điều hành agent, tối ưu ngữ cảnh MCP, trí nhớ nhận thức kép và đồ thị tri thức sống.'
          : 'Explore the Agentic AI era: Free open academy on agent operating systems, MCP context engineering, dual-memory architectures, and living memory graphs.',
        url: 'https://www.aevum.ai.vn/explore'
      },
      about: {
        title: isVi
          ? 'Giới thiệu & Câu chuyện Sản phẩm — Aevum OS'
          : 'About & Product Story — Aevum OS',
        description: isVi
          ? 'Hành trình khai sinh Aevum OS từ I2FLabs Việt Nam: Tách rời trí tuệ AI agent khỏi IDE, xây dựng bộ não ngoại vi độc lập giúp khắc phục hội chứng mất trí nhớ ngắn hạn của AI.'
          : 'The story behind Aevum OS by I2FLabs Viet Nam: Decoupling AI agent intelligence from IDEs, building a standalone external brain to conquer AI short-term context amnesia.',
        url: 'https://www.aevum.ai.vn/about'
      },
      changelog: {
        title: isVi
          ? 'Nhật ký Cập nhật & Các bản phát hành — Aevum OS'
          : 'Changelog & Product Releases — Aevum OS',
        description: isVi
          ? 'Xem lịch sử cập nhật của Aevum OS: Các tính năng mới, cải tiến hiệu năng và bản sửa lỗi của biệt đội AI agent từ I2FLabs.'
          : 'View the changelog and update history of Aevum OS: New features, performance enhancements, and bug fixes from the I2FLabs team.',
        url: 'https://www.aevum.ai.vn/changelog'
      },
      privacy: {
        title: isVi ? 'Chính sách Bảo mật — Aevum OS' : 'Privacy Policy — Aevum OS',
        description: isVi
          ? 'Chính sách Bảo mật của I2FLabs và Aevum OS: Cách chúng tôi thu thập, sử dụng và bảo vệ dữ liệu cá nhân của bạn.'
          : 'Privacy Policy of I2FLabs and Aevum OS: How we collect, use, and protect your personal data.',
        url: 'https://www.aevum.ai.vn/privacy'
      },
      terms: {
        title: isVi ? 'Điều khoản Dịch vụ — Aevum OS' : 'Terms of Service — Aevum OS',
        description: isVi
          ? 'Điều khoản Dịch vụ của I2FLabs và Aevum OS: Quyền, nghĩa vụ và chính sách sử dụng dịch vụ.'
          : 'Terms of Service of I2FLabs and Aevum OS: Rights, obligations, and service usage policies.',
        url: 'https://www.aevum.ai.vn/terms'
      }
    };

    const currentSeo = seoConfig[currentPage] || seoConfig.landing;

    // 1. Update Document Title
    document.title = currentSeo.title;

    // 2. Update Meta Description
    let metaDesc = document.querySelector("meta[name='description']");
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.name = 'description';
      document.head.appendChild(metaDesc);
    }
    metaDesc.content = currentSeo.description;

    // 3. Update OpenGraph (OG) Title
    let ogTitle = document.querySelector("meta[property='og:title']");
    if (ogTitle) ogTitle.content = currentSeo.title;

    // 4. Update OpenGraph (OG) Description
    let ogDesc = document.querySelector("meta[property='og:description']");
    if (ogDesc) ogDesc.content = currentSeo.description;

    // 5. Update OpenGraph (OG) URL
    let ogUrl = document.querySelector("meta[property='og:url']");
    if (ogUrl) ogUrl.content = currentSeo.url;

    // 6. Update Twitter Title & Description
    let twTitle = document.querySelector("meta[name='twitter:title']");
    if (twTitle) twTitle.content = currentSeo.title;

    let twDesc = document.querySelector("meta[name='twitter:description']");
    if (twDesc) twDesc.content = currentSeo.description;

    // 7. Update HTML lang attribute
    document.documentElement.lang = activeLang;

  }, [currentPage, activeLang]);

  return (
    <>
      <div className={`min-h-screen bg-[#0A0B0F] [html[data-theme='light']_&]:bg-white text-slate-100 [html[data-theme='light']_&]:text-slate-900 selection:bg-white/20 selection:text-white [html[data-theme='light']_&]:selection:bg-slate-900 [html[data-theme='light']_&]:selection:text-white w-full relative flex flex-col ${isMobileMenuOpen ? 'mobile-menu-active' : ''}`}>

        {/* Top Navbar Row */}
        <Navbar
          currentPage={currentPage}
          onNavigate={handleNavigate}
          activeLang={activeLang}
          onChangeLang={handleLanguageChange}
          onOpenSearch={() => setIsSearchOpen(true)}
          isMobileMenuOpen={isMobileMenuOpen}
          onToggleMobileMenu={() => setIsMobileMenuOpen(prev => !prev)}
          user={user}
          userProfile={userProfile}
          onOpenAuthModal={() => setIsAuthModalOpen(true)}
          theme={theme}
          onToggleTheme={handleToggleTheme}
        />

        <main id="main-content" role="main" className="w-full flex-1">
          {currentPage === 'landing' && (
            <>
              {/* 1. Hero 2-Column: Định danh sản phẩm & Sandbox Motion */}
              <Hero
                onNavigate={handleNavigate}
                onOpenTrialModal={handleOpenTrialModal}
                activeLang={activeLang}
              />

              {/* 2. Strategic Partners & Allies: Dải băng đối tác uy tín ngay dưới Hero */}
              <PartnersInfiniteSection activeLang={activeLang} />

              {/* 3. Core Mission: Làm rõ mục tiêu của AevumOS & V-Formation Pixel Agent Motion */}
              <CoreMissionSection activeLang={activeLang} />

              {/* 4. Value Props: Nêu trúng nỗi đau phân mảnh & 3 trụ cột giá trị */}
              <ValuePropsSection activeLang={activeLang} />

              {/* 4. Co-Evolution & Interdisciplinary Swarm: Trực quan 7 cộng sự phối hợp */}
              <CoEvolutionSection activeLang={activeLang} onNavigate={handleNavigate} />

              {/* 5. 3-Step Incremental Workflow: Bắt đầu nhẹ nhàng từ 3 bước không đổi thói quen */}
              <WorkflowStepsSection
                onNavigate={handleNavigate}
                onOpenTrialModal={handleOpenTrialModal}
                activeLang={activeLang}
              />

              {/* 6. Proof & Metrics: 6 Lợi ích cốt lõi chuẩn Swiss Typography Masonry Grid */}
              <ProofMetricsSection
                onNavigate={handleNavigate}
                activeLang={activeLang}
              />

              {/* 7. R&D Frontier & IoA Roadmap: Con hào công nghệ & Lộ trình tương lai */}
              <IoARoadmapSection
                onNavigate={handleNavigate}
                onOpenTrialModal={handleOpenTrialModal}
                activeLang={activeLang}
              />

              {/* 8. Practical FAQs: Giải đáp thắc mắc thực tế */}
              <FaqSection activeLang={activeLang} />

              {/* 9. CoralOS Bottom Elevated CTA Card: Kêu gọi hành động & Chuyển đổi */}
              <CoralCtaSection
                onNavigate={handleNavigate}
                onOpenTrialModal={handleOpenTrialModal}
                activeLang={activeLang}
              />
            </>
          )}

                <Suspense fallback={<div className="min-h-[40vh] flex items-center justify-center font-mono text-xs text-slate-400">Loading...</div>}>
                  {currentPage === 'pricing' && (
                    <PricingView
                      activeLang={activeLang}
                      onOpenTrialModal={handleOpenTrialModal}
                      onOpenPaymentModal={handleOpenPaymentModal}
                      onOpenAuthModal={() => setIsAuthModalOpen(true)}
                      showDetails={true}
                      onNavigate={handleNavigate}
                    />
                  )}

                  {currentPage === 'docs' && (
                    <DocsComponent
                      activeLang={activeLang}
                      onNavigate={handleNavigate}
                      initialDocId={initialDocId}
                    />
                  )}

                  {currentPage === 'explore' && (
                    <ExploreComponent
                      activeLang={activeLang}
                      onNavigate={handleNavigate}
                      initialLessonId={initialLessonId}
                    />
                  )}

                  {currentPage === 'about' && (
                    <AboutView activeLang={activeLang} onNavigate={handleNavigate} />
                  )}

                  {currentPage === 'changelog' && (
                    <ChangelogView activeLang={activeLang} onNavigate={handleNavigate} userProfile={userProfile} user={user} onOpenAuthModal={() => setIsAuthModalOpen(true)} />
                  )}

                  {currentPage === 'discussions' && (
                    user ? (
                      <Discussions
                        activeLang={activeLang}
                        user={user}
                        userProfile={userProfile}
                        onOpenAuthModal={() => setIsAuthModalOpen(true)}
                      />
                    ) : (
                      <AuthLockGateView
                        activeLang={activeLang}
                        onOpenAuthModal={() => setIsAuthModalOpen(true)}
                        onNavigate={handleNavigate}
                        pageName={activeLang === 'vi' ? 'Kênh Thảo luận (Discussions)' : 'Discussions'}
                      />
                    )
                  )}

                  {currentPage === 'privacy' && (
                    <PrivacyView activeLang={activeLang} />
                  )}

                  {currentPage === 'terms' && (
                    <TermsView activeLang={activeLang} />
                  )}

                  {currentPage === 'profile' && (
                    <Profile
                      activeLang={activeLang}
                      user={user}
                      userProfile={userProfile}
                      onNavigate={handleNavigate}
                      onOpenTrialModal={handleOpenTrialModal}
                      onOpenPaymentModal={handleOpenPaymentModal}
                    />
                  )}
                </Suspense>
              </main>

              {/* Footer */}
              <Suspense fallback={null}>
                <FooterView onNavigate={handleNavigate} activeLang={activeLang} />
              </Suspense>
            </div>

      {/* Click-to-close overlay on content */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden cursor-pointer bg-transparent"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* 3D Slide-in Mobile Drawer (Fixed to Viewport 100vh) */}
      <div className={`mobile-drawer lg:hidden bg-[#07080c] [html[data-theme='light']_&]:bg-white ${isMobileMenuOpen ? 'open' : ''}`}>
        {/* Fixed Top Header for Logo & Search Bar */}
        <div className="shrink-0 bg-[#07080c] [html[data-theme='light']_&]:bg-white pt-4 pb-3 px-4 space-y-3 z-10 border-b border-white/[0.06] [html[data-theme='light']_&]:border-slate-200/80">
          {/* Top Row: Logo Aevum OS */}
          <div className="flex items-center justify-end min-h-[44px]">
            {/* Logo Aevum OS */}
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); setIsMobileMenuOpen(false); handleNavigate('landing'); }}
              className="flex items-center gap-2 text-decoration-none group shrink-0 min-h-[44px]"
            >
              <img
                src={logoImg}
                alt="Aevum OS Logo"
                className="w-6 h-6 object-contain [html[data-theme='light']_&]:brightness-0"
              />
              <span className="font-extrabold text-sm text-white [html[data-theme='light']_&]:text-slate-900 tracking-wider font-display whitespace-nowrap">
                AEVUM OS
              </span>
            </a>
          </div>

          {/* Search Bar */}
          <button
            type="button"
            onClick={() => { setIsMobileMenuOpen(false); setIsSearchOpen(true); }}
            className="w-full flex items-center bg-white/[0.04] [html[data-theme='light']_&]:bg-slate-100 rounded-lg px-3.5 py-2.5 min-h-[44px] text-xs text-slate-300 [html[data-theme='light']_&]:text-slate-700 font-mono gap-2 hover:bg-white/[0.07] [html[data-theme='light']_&]:hover:bg-slate-200/80 border border-white/[0.08] [html[data-theme='light']_&]:border-slate-200 transition-colors cursor-pointer"
          >
            <Search size={14} className="text-slate-400 [html[data-theme='light']_&]:text-slate-500 shrink-0" />
            <span className="flex-1 text-left text-slate-400 [html[data-theme='light']_&]:text-slate-600 truncate">{t.navbar.searchPlaceholder}</span>
          </button>
        </div>

        {/* Scrollable Drawer Navigation Content */}
        <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-5 pb-[max(1.5rem,env(safe-area-inset-bottom))]" data-lenis-prevent>
          {/* Navigation Links */}
          <div className="flex flex-col space-y-1.5 drawer-nav-list">
            <a
              href="#mission"
              onClick={(e) => handleNavLink(e, 'mission')}
              className="w-full min-h-[44px] flex items-center justify-end px-2.5 rounded-lg text-right text-base font-bold text-slate-200 hover:text-white hover:bg-white/[0.04] active:bg-white/[0.08] [html[data-theme='light']_&]:text-slate-800 [html[data-theme='light']_&]:hover:text-black [html[data-theme='light']_&]:hover:bg-slate-100 transition-colors uppercase tracking-wide"
            >
              {t.navbar.mission}
            </a>
            <a
              href="#value-props"
              onClick={(e) => handleNavLink(e, 'value-props')}
              className="w-full min-h-[44px] flex items-center justify-end px-2.5 rounded-lg text-right text-base font-bold text-slate-200 hover:text-white hover:bg-white/[0.04] active:bg-white/[0.08] [html[data-theme='light']_&]:text-slate-800 [html[data-theme='light']_&]:hover:text-black [html[data-theme='light']_&]:hover:bg-slate-100 transition-colors uppercase tracking-wide"
            >
              {t.navbar.valueProps}
            </a>
            <a
              href="#co-evolution"
              onClick={(e) => handleNavLink(e, 'co-evolution')}
              className="w-full min-h-[44px] flex items-center justify-end px-2.5 rounded-lg text-right text-base font-bold text-slate-200 hover:text-white hover:bg-white/[0.04] active:bg-white/[0.08] [html[data-theme='light']_&]:text-slate-800 [html[data-theme='light']_&]:hover:text-black [html[data-theme='light']_&]:hover:bg-slate-100 transition-colors uppercase tracking-wide"
            >
              {t.navbar.coEvolution}
            </a>
            <a
              href="#workflow"
              onClick={(e) => handleNavLink(e, 'workflow')}
              className="w-full min-h-[44px] flex items-center justify-end px-2.5 rounded-lg text-right text-base font-bold text-slate-200 hover:text-white hover:bg-white/[0.04] active:bg-white/[0.08] [html[data-theme='light']_&]:text-slate-800 [html[data-theme='light']_&]:hover:text-black [html[data-theme='light']_&]:hover:bg-slate-100 transition-colors uppercase tracking-wide"
            >
              {t.navbar.workflow}
            </a>
            <a
              href="#metrics"
              onClick={(e) => handleNavLink(e, 'metrics')}
              className="w-full min-h-[44px] flex items-center justify-end px-2.5 rounded-lg text-right text-base font-bold text-slate-200 hover:text-white hover:bg-white/[0.04] active:bg-white/[0.08] [html[data-theme='light']_&]:text-slate-800 [html[data-theme='light']_&]:hover:text-black [html[data-theme='light']_&]:hover:bg-slate-100 transition-colors uppercase tracking-wide"
            >
              {t.navbar.metrics}
            </a>
            <a
              href="#ioa-roadmap"
              onClick={(e) => handleNavLink(e, 'ioa-roadmap')}
              className="w-full min-h-[44px] flex items-center justify-end px-2.5 rounded-lg text-right text-base font-bold text-slate-200 hover:text-white hover:bg-white/[0.04] active:bg-white/[0.08] [html[data-theme='light']_&]:text-slate-800 [html[data-theme='light']_&]:hover:text-black [html[data-theme='light']_&]:hover:bg-slate-100 transition-colors uppercase tracking-wide"
            >
              {t.navbar.roadmap}
            </a>
            <a
              href="#faq"
              onClick={(e) => handleNavLink(e, 'faq')}
              className="w-full min-h-[44px] flex items-center justify-end px-2.5 rounded-lg text-right text-base font-bold text-slate-200 hover:text-white hover:bg-white/[0.04] active:bg-white/[0.08] [html[data-theme='light']_&]:text-slate-800 [html[data-theme='light']_&]:hover:text-black [html[data-theme='light']_&]:hover:bg-slate-100 transition-colors uppercase tracking-wide"
            >
              {t.navbar.faq}
            </a>

            {/* Standalone Pages UI Block (PRICING, DOCUMENTATION, ABOUT, CHANGELOG, DISCUSSIONS) */}
            <div className="flex flex-col space-y-1.5 mt-3 pt-3 border-t border-white/[0.06] [html[data-theme='light']_&]:border-slate-200/80">
              <button
                onClick={() => { setIsMobileMenuOpen(false); handleNavigate('pricing'); }}
                className={`w-full min-h-[44px] flex items-center justify-end px-2.5 rounded-lg text-right text-base font-bold transition-colors uppercase tracking-wide hover:bg-white/[0.04] [html[data-theme='light']_&]:hover:bg-slate-100 ${currentPage === 'pricing' ? 'text-white [html[data-theme="light"]_&]:text-slate-900 underline underline-offset-4' : 'text-slate-300 hover:text-white [html[data-theme="light"]_&]:text-slate-700 [html[data-theme="light"]_&]:hover:text-black'
                  }`}
              >
                {t.navbar.pricing}
              </button>
              <button
                onClick={() => { setIsMobileMenuOpen(false); handleNavigate('docs'); }}
                className={`w-full min-h-[44px] flex items-center justify-end px-2.5 rounded-lg text-right text-base font-bold transition-colors uppercase tracking-wide hover:bg-white/[0.04] [html[data-theme='light']_&]:hover:bg-slate-100 ${currentPage === 'docs' ? 'text-white [html[data-theme="light"]_&]:text-slate-900 underline underline-offset-4' : 'text-slate-300 hover:text-white [html[data-theme="light"]_&]:text-slate-700 [html[data-theme="light"]_&]:hover:text-black'
                  }`}
              >
                {t.navbar.docs}
              </button>
              <button
                onClick={() => { setIsMobileMenuOpen(false); handleNavigate('about'); }}
                className={`w-full min-h-[44px] flex items-center justify-end px-2.5 rounded-lg text-right text-base font-bold transition-colors uppercase tracking-wide hover:bg-white/[0.04] [html[data-theme='light']_&]:hover:bg-slate-100 ${currentPage === 'about' ? 'text-white [html[data-theme="light"]_&]:text-slate-900 underline underline-offset-4' : 'text-slate-300 hover:text-white [html[data-theme="light"]_&]:text-slate-700 [html[data-theme="light"]_&]:hover:text-black'
                  }`}
              >
                {t.navbar.about}
              </button>
              <button
                onClick={() => { setIsMobileMenuOpen(false); handleNavigate('changelog'); }}
                className={`w-full min-h-[44px] flex items-center justify-end px-2.5 rounded-lg text-right text-base font-bold transition-colors uppercase tracking-wide hover:bg-white/[0.04] [html[data-theme='light']_&]:hover:bg-slate-100 ${currentPage === 'changelog' ? 'text-white [html[data-theme="light"]_&]:text-slate-900 underline underline-offset-4' : 'text-slate-300 hover:text-white [html[data-theme="light"]_&]:text-slate-700 [html[data-theme="light"]_&]:hover:text-black'
                  }`}
              >
                {activeLang === 'vi' ? 'Nhật ký cập nhật' : 'Changelog'}
              </button>
              <button
                onClick={() => { setIsMobileMenuOpen(false); handleNavigate('discussions'); }}
                className={`w-full min-h-[44px] flex items-center justify-end px-2.5 rounded-lg text-right text-base font-bold transition-colors uppercase tracking-wide hover:bg-white/[0.04] [html[data-theme='light']_&]:hover:bg-slate-100 ${currentPage === 'discussions' ? 'text-white [html[data-theme="light"]_&]:text-slate-900 underline underline-offset-4' : 'text-slate-300 hover:text-white [html[data-theme="light"]_&]:text-slate-700 [html[data-theme="light"]_&]:hover:text-black'
                  }`}
              >
                {activeLang === 'vi' ? 'Thảo luận' : 'Discussions'}
              </button>

              <div className="my-1.5 border-t border-white/[0.06] [html[data-theme='light']_&]:border-slate-200/80"></div>

              {user ? (
                <button
                  onClick={() => { setIsMobileMenuOpen(false); setIsAuthModalOpen(true); }}
                  className="w-full min-h-[44px] flex items-center justify-end gap-2 px-2.5 rounded-lg text-right text-base font-bold text-white hover:text-slate-200 hover:bg-white/[0.04] [html[data-theme='light']_&]:text-slate-900 [html[data-theme='light']_&]:hover:bg-slate-100 transition-colors uppercase tracking-wide"
                >
                  <User size={16} className="text-white [html[data-theme='light']_&]:text-slate-900" />
                  <span className="max-w-[140px] truncate">{user.email.split('@')[0]}</span>
                </button>
              ) : (
                <button
                  onClick={() => { setIsMobileMenuOpen(false); setIsAuthModalOpen(true); }}
                  className="w-full min-h-[44px] flex items-center justify-end gap-2 px-2.5 rounded-lg text-right text-base font-bold text-slate-300 hover:text-white hover:bg-white/[0.04] [html[data-theme='light']_&]:text-slate-700 [html[data-theme='light']_&]:hover:text-black [html[data-theme='light']_&]:hover:bg-slate-100 transition-colors uppercase tracking-wide"
                >
                  <User size={16} className="text-slate-400 [html[data-theme='light']_&]:text-slate-600" />
                  <span>{activeLang === 'vi' ? 'Đăng nhập' : 'Sign In'}</span>
                </button>
              )}
            </div>

            {/* Bottom Controls Row: Close Button, Theme Switcher & Language Switcher */}
            <div className="flex justify-between items-center text-xs font-mono pt-4 mt-2 border-t border-white/[0.06] [html[data-theme='light']_&]:border-slate-200/80">
              {/* Close Button at the end */}
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label={activeLang === 'vi' ? 'Đóng bảng điều hướng' : 'Close navigation menu'}
                className="flex items-center gap-1.5 min-h-[44px] text-slate-400 hover:text-white [html[data-theme='light']_&]:text-slate-600 [html[data-theme='light']_&]:hover:text-slate-900 transition-colors font-bold uppercase px-3 rounded-lg hover:bg-white/5 [html[data-theme='light']_&]:hover:bg-slate-100 text-xs cursor-pointer"
              >
                <X size={14} className="shrink-0" />
                <span>{activeLang === 'vi' ? 'Đóng' : 'Close'}</span>
              </button>

              <div className="flex items-center gap-2">
                {/* Theme Mode Toggle Button (Icon-Only GPU-Accelerated Smooth Transition) */}
                <button
                  onClick={(e) => handleToggleTheme(e)}
                  className="theme-toggle-btn min-w-[44px] min-h-[44px] flex items-center justify-center"
                  title={theme === 'dark' ? "Light Mode" : "Dark Mode"}
                  aria-label="Toggle Theme Mode"
                >
                  <div className="theme-icon-wrapper">
                    <Sun size={18} className="theme-icon theme-icon-sun" />
                    <Atom size={18} className="theme-icon theme-icon-electron" />
                  </div>
                </button>

                {/* Language Switcher */}
                <div className="flex items-center gap-1 border-l border-white/10 [html[data-theme='light']_&]:border-slate-200 pl-2">
                  <button
                    onClick={() => { setActiveLang('vi'); setIsMobileMenuOpen(false); }}
                    className={`transition-colors font-bold min-h-[44px] min-w-[38px] rounded-md cursor-pointer ${activeLang === 'vi' ? 'text-white [html[data-theme="light"]_&]:text-slate-900 underline underline-offset-4' : 'text-slate-400 hover:text-white [html[data-theme="light"]_&]:text-slate-600 [html[data-theme="light"]_&]:hover:text-black'}`}
                  >
                    VI
                  </button>
                  <span className="text-white/10 [html[data-theme='light']_&]:text-slate-300 text-xs">/</span>
                  <button
                    onClick={() => { setActiveLang('en'); setIsMobileMenuOpen(false); }}
                    className={`transition-colors font-bold min-h-[44px] min-w-[38px] rounded-md cursor-pointer ${activeLang === 'en' ? 'text-white [html[data-theme="light"]_&]:text-slate-900 underline underline-offset-4' : 'text-slate-400 hover:text-white [html[data-theme="light"]_&]:text-slate-600 [html[data-theme="light"]_&]:hover:text-black'}`}
                  >
                    EN
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lazy-loaded Interactive Modals */}
      <Suspense fallback={null}>
        {isPaymentModalOpen && (
          <PaymentModal
            isOpen={isPaymentModalOpen}
            onClose={() => setIsPaymentModalOpen(false)}
            activeLang={activeLang}
            user={user}
            accessToken={authSession?.access_token}
            initialCycle={paymentCycle}
            initialTier={paymentTier}
            onSuccess={() => {
              window.location.reload();
            }}
          />
        )}

        {isTrialModalOpen && (
          <TrialModal
            isOpen={isTrialModalOpen}
            onClose={() => setIsTrialModalOpen(false)}
            activeLang={activeLang}
            user={user}
          />
        )}

        {desktopAuthConnected && (
          <DesktopAuthSuccessModal
            isOpen={desktopAuthConnected}
            onClose={() => setDesktopAuthConnected(false)}
            activeLang={activeLang}
            user={user}
            userProfile={userProfile}
          />
        )}

        {pipernetAuthConnected && (
          <PiperNetAuthSuccessModal
            isOpen={pipernetAuthConnected}
            onClose={() => setPipernetAuthConnected(false)}
            activeLang={activeLang}
            user={user}
            userProfile={userProfile}
            userSession={authSession}
            returnUrl={authReturnUrl}
          />
        )}

        {isAuthModalOpen && (
          <AuthModal
            isOpen={isAuthModalOpen}
            onClose={() => setIsAuthModalOpen(false)}
            activeLang={activeLang}
            user={user}
            userProfile={userProfile}
          />
        )}

        {isSearchOpen && (
          <SearchModal
            isOpen={isSearchOpen}
            onClose={() => setIsSearchOpen(false)}
            onNavigate={handleNavigate}
            activeLang={activeLang}
          />
        )}

        {currentPage === 'landing' && (
          <SquarePopupBanner
            onNavigate={handleNavigate}
            activeLang={activeLang}
          />
        )}
      </Suspense>

      {/* Floating Fixed Scroll To Top Button */}
      <ScrollToTop />

      {/* Futuristic Glowing Custom Cursor & Follower Ring */}
      <CustomCursor />

      {/* Eye Care Mode Screen Overlay (Warm light filter) */}
      <div className={`eye-care-overlay ${isEyeCare ? 'active' : ''}`} />

    </>
  );
}

export default App;
