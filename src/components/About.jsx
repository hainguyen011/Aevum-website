import { useState, useEffect, useMemo } from 'react';
import {
  Terminal,
  ArrowUpRight,
  ArrowRight,
  ArrowLeft,
  BookOpen
} from 'lucide-react';
import i2fLabsLogoDark from '../../assets/i2flabs-vietnam-logo-dark.webp';
import i2fLabsLogoLight from '../../assets/i2flabs-vietnam-logo-light.webp';
import { getAboutContent } from '../data/aboutData';

export const About = ({ activeLang = 'vi', onNavigate }) => {
  const isVi = activeLang === 'vi';
  const [viewMode, setViewMode] = useState('editorial'); // 'editorial' | 'terminal'

  const {
    architecturePillars,
    timelineMilestones,
    teamGoals
  } = useMemo(() => getAboutContent(isVi), [isVi]);

  const anchorMilestone = useMemo(
    () => timelineMilestones.find((item) => item.isAnchor) || timelineMilestones[0],
    [timelineMilestones]
  );

  const [selectedMilestoneId, setSelectedMilestoneId] = useState(anchorMilestone.id);

  const selectedMilestoneIndex = useMemo(() => {
    const idx = timelineMilestones.findIndex((item) => item.id === selectedMilestoneId);
    return idx >= 0 ? idx : 0;
  }, [timelineMilestones, selectedMilestoneId]);

  const selectedMilestone = timelineMilestones[selectedMilestoneIndex] || anchorMilestone;
  const prevMilestone = selectedMilestoneIndex > 0 ? timelineMilestones[selectedMilestoneIndex - 1] : null;
  const nextMilestone = selectedMilestoneIndex < timelineMilestones.length - 1 ? timelineMilestones[selectedMilestoneIndex + 1] : null;

  // Classic TUI Data (Optional progressive-disclosure tab for terminal enthusiasts)
  const navigationData = useMemo(() => ({
    title: 'ROOT',
    items: [
      {
        id: 'overview',
        type: 'cmd',
        code: '01/',
        cmd: 'aevum-os overview --mission',
        label: isVi ? '01/ Aevum OS là gì?' : '01/ What is Aevum OS?',
        desc: isVi ? 'Bộ não ngoại vi chạy cục bộ trên máy bạn' : 'Local-first decoupled external brain',
        content: isVi
          ? `[AEVUM OS]\n\n• Lưu trí nhớ sống cục bộ ngay trong thư mục .aevum/ của dự án.\n• Mở cổng MCP (Port 3344) để Cursor, Claude, VS Code và CLI dùng chung một bối cảnh.\n• Thử nghiệm trong RAM cô lập trước khi ghi xuống ổ cứng.`
          : `[AEVUM OS]\n\n• Persists living workspace memory inside your local .aevum/ directory.\n• Exposes open MCP endpoints (Port 3344) across Cursor, Claude, VS Code, and CLI.\n• Verifies edits in volatile RAM before touching disk.`
      },
      {
        id: 'roadmap',
        type: 'cmd',
        code: '02/',
        cmd: 'aevum-os history --timeline',
        label: isVi ? '02/ Lịch sử & Mục tiêu IoA' : '02/ History & IoA Goal',
        desc: isVi ? 'Từ cuối 2025 đến kỷ nguyên Internet thông minh mới' : 'From late 2025 to the Intelligent Internet era',
        content: isVi
          ? `[DÒNG THỜI GIAN MỤC TIÊU]\n\n• Cuối 2025: Khai sinh Aevum OS tại I2FLabs Việt Nam.\n• Giữa 2026: AI tự nhớ bối cảnh và đúc kết kinh nghiệm.\n• 12/2026: Vận hành an toàn, trải nghiệm mượt và đồng hành mỗi ngày.\n• 2027: Mở rộng sang mọi ngành nghề, không cần kiến thức lập trình.\n• 2028+ (IoA): Hướng tới Internet of Agents và kỷ nguyên Internet thông minh mới.`
          : `[GOAL TIMELINE]\n\n• Late 2025: Birth of Aevum OS at I2FLabs Vietnam.\n• Mid 2026: Persistent workspace memory and skill learning.\n• 12/2026: Safe core, smooth daily collaboration, and steady rhythm.\n• 2027: Zero-barrier AI workspaces across every profession.\n• 2028+ (IoA): Toward the Internet of Agents and a new Intelligent Internet era.`
      },
      {
        id: 'i2flabs',
        type: 'cmd',
        code: '03/',
        cmd: 'aevum-os team --vision',
        label: isVi ? '03/ Tầm nhìn I2FLabs' : '03/ I2FLabs Vision',
        desc: isVi ? 'Kỹ sư Việt xây hạ tầng AI chủ quyền' : 'Vietnamese systems lab for sovereign AI',
        content: isVi
          ? `[I2FLABS VIETNAM]\n\n• Tầm nhìn: Biến AI thành hạ tầng trí nhớ chủ quyền trên mọi thiết bị cá nhân.\n• Mục tiêu: Dễ dùng trong 3 phút, bảo mật tại máy, kiểm chứng thực tế.\n• Liên hệ: dev@aevum.ai.vn`
          : `[I2FLABS VIETNAM]\n\n• Vision: Sovereign, lifelong workspace memory owned on your personal machine.\n• Goals: 3-minute onboarding, local data ownership, measurable rigor.\n• Contact: dev@aevum.ai.vn`
      }
    ]
  }), [isVi]);

  const [activeCommandId, setActiveCommandId] = useState('overview');
  const activeCommand = navigationData.items.find((i) => i.id === activeCommandId) || navigationData.items[0];

  useEffect(() => {
    if (viewMode !== 'terminal') return;
    const handleKeyDown = (e) => {
      const idx = navigationData.items.findIndex((i) => i.id === activeCommandId);
      if (e.key === 'ArrowDown' || e.key === 'j') {
        e.preventDefault();
        setActiveCommandId(navigationData.items[(idx + 1) % navigationData.items.length].id);
      } else if (e.key === 'ArrowUp' || e.key === 'k') {
        e.preventDefault();
        setActiveCommandId(navigationData.items[(idx - 1 + navigationData.items.length) % navigationData.items.length].id);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [viewMode, activeCommandId, navigationData.items]);

  return (
    <div id="about" className="w-full bg-[#07090D] [html[data-theme='light']_&]:bg-[#F8FAFC] text-slate-100 [html[data-theme='light']_&]:text-slate-900 min-h-[calc(100vh-73px)] font-sans transition-colors">

      {/* ── 1. EDITORIAL HEADER HERO ── */}
      <section className="w-full border-b border-white/[0.08] [html[data-theme='light']_&]:border-slate-200 bg-[#0A0B0F] [html[data-theme='light']_&]:bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <span className="text-xs font-mono font-semibold tracking-widest text-slate-300 [html[data-theme='light']_&]:text-slate-600 uppercase">
              {isVi ? 'I2FLABS VIETNAM • GIỚI THIỆU' : 'I2FLABS VIETNAM • ABOUT'}
            </span>

            {/* Progressive View Toggle */}
            <div className="inline-flex items-center p-1.5 rounded-full border border-white/10 [html[data-theme='light']_&]:border-slate-200 bg-white/[0.02] [html[data-theme='light']_&]:bg-slate-100 text-sm font-sans">
              <button
                type="button"
                onClick={() => setViewMode('editorial')}
                className={`px-4 py-2 min-h-[44px] rounded-full transition-colors cursor-pointer ${viewMode === 'editorial'
                  ? 'bg-white text-slate-950 font-medium [html[data-theme="light"]_&]:bg-slate-900 [html[data-theme="light"]_&]:text-white'
                  : 'text-slate-300 hover:text-white [html[data-theme="light"]_&]:text-slate-600 [html[data-theme="light"]_&]:hover:text-slate-900'
                  }`}
              >
                {isVi ? 'Câu chuyện & Lộ trình' : 'Story & Timeline'}
              </button>
              <button
                type="button"
                onClick={() => setViewMode('terminal')}
                className={`px-4 py-2 min-h-[44px] rounded-full transition-colors cursor-pointer inline-flex items-center gap-1.5 ${viewMode === 'terminal'
                  ? 'bg-white text-slate-950 font-medium [html[data-theme="light"]_&]:bg-slate-900 [html[data-theme="light"]_&]:text-white'
                  : 'text-slate-300 hover:text-white [html[data-theme="light"]_&]:text-slate-600 [html[data-theme="light"]_&]:hover:text-slate-900'
                  }`}
              >
                <Terminal size={14} />
                <span>{isVi ? 'Terminal cổ điển' : 'CLI Mode'}</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5 text-left">
              <h1 className="text-3xl sm:text-5xl font-normal tracking-[-0.03em] text-white [html[data-theme='light']_&]:text-slate-900 leading-[1.12] font-sans">
                {isVi ? (
                  <>
                    Để AI thật sự nhớ việc,<br />
                    <span className="text-slate-300 [html[data-theme='light']_&]:text-slate-700">
                      và làm việc cùng bạn lâu dài.
                    </span>
                  </>
                ) : (
                  <>
                    Built so your AI remembers,<br />
                    <span className="text-slate-300 [html[data-theme='light']_&]:text-slate-700">
                      and grows alongside your craft.
                    </span>
                  </>
                )}
              </h1>

              <p className="text-base sm:text-lg text-slate-300 [html[data-theme='light']_&]:text-slate-700 leading-[1.7] font-sans font-normal max-w-2xl">
                {isVi
                  ? 'Aevum OS khởi nguồn tại I2FLabs Việt Nam từ một câu hỏi đơn giản: vì sao mỗi lần mở tab mới hay đổi trình soạn thảo, bạn lại phải giải thích dự án cho AI nghe lại từ đầu? Chúng tôi xây dựng một bộ não độc lập ngay trên máy cá nhân để cộng sự AI luôn nhớ mạch việc và đồng hành dài lâu.'
                  : 'Aevum OS began at I2FLabs Vietnam with a simple question: why re-explain your project every time you open a fresh tab or switch editors? We built a local external brain on your personal machine so AI companions retain context for the long run.'}
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  data-magnetic="true"
                  onClick={() => onNavigate?.('docs')}
                  className="inline-flex items-center gap-2 px-5 py-3 min-h-[48px] rounded-full bg-[#ECEEFE] hover:bg-white text-[#0A0B0F] [html[data-theme='light']_&]:bg-slate-900 [html[data-theme='light']_&]:hover:bg-black [html[data-theme='light']_&]:text-white text-sm font-semibold transition-[background-color,transform] duration-150 active:scale-[0.97] cursor-pointer"
                >
                  <BookOpen size={15} />
                  <span>{isVi ? 'Bắt đầu trong 3 phút' : '3-Minute Quickstart'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate?.('changelog')}
                  className="inline-flex items-center gap-2 px-5 py-3 min-h-[48px] rounded-full border border-white/15 [html[data-theme='light']_&]:border-slate-300 text-white [html[data-theme='light']_&]:text-slate-900 hover:bg-white/5 [html[data-theme='light']_&]:hover:bg-slate-100 text-sm font-medium transition-colors cursor-pointer"
                >
                  <span>{isVi ? 'Nhật ký phát hành' : 'Changelog'}</span>
                </button>

                <a
                  href="mailto:dev@aevum.ai.vn"
                  className="inline-flex items-center gap-1.5 px-3 py-3 min-h-[48px] text-slate-300 hover:text-white [html[data-theme='light']_&]:text-slate-700 [html[data-theme='light']_&]:hover:text-slate-950 text-sm font-medium transition-colors"
                >
                  <span>{isVi ? 'Kết nối I2FLabs' : 'Contact I2FLabs'}</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>

            {/* Atmospheric Linear Gradient + Grain Visual Card */}
            <div className="lg:col-span-5 relative flex items-center justify-center">
              <div className="relative w-full max-w-md aspect-[16/10] rounded-3xl overflow-hidden border border-white/[0.1] [html[data-theme='light']_&]:border-slate-200 shadow-xl select-none">
                {/* Dark Theme Linear Gradient Base */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 [html[data-theme='light']_&]:hidden"
                  style={{
                    background:
                      'linear-gradient(155deg, #1B202C 0%, #0E1118 46%, #07090D 100%)'
                  }}
                />
                {/* Light Theme Linear Gradient Base */}
                <div
                  aria-hidden="true"
                  className="hidden [html[data-theme='light']_&]:block absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(155deg, #FFFFFF 0%, #F1F5F9 52%, #E2E8F0 100%)'
                  }}
                />

                {/* Soft Top Horizon Wash */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-16 left-1/2 -translate-x-1/2 w-[135%] h-44 opacity-80"
                  style={{
                    background:
                      'radial-gradient(ellipse 75% 65% at 50% 0%, rgba(255, 255, 255, 0.16) 0%, rgba(148, 163, 184, 0.08) 50%, transparent 100%)',
                    filter: 'blur(28px)'
                  }}
                />

                {/* Top Specular Hairline */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 [html[data-theme='light']_&]:via-slate-400/50 to-transparent"
                />

                {/* Authentic Atmospheric Fractal Noise Grain Layer */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-[0.28] [html[data-theme='light']_&]:opacity-[0.14] mix-blend-overlay"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilterAboutHero'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilterAboutHero)'/%3E%3C/svg%3E")`,
                    backgroundRepeat: 'repeat',
                    backgroundSize: '150px 150px',
                    WebkitMaskImage:
                      'linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.85) 60%, rgba(0,0,0,0.35) 100%)',
                    maskImage:
                      'linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.85) 60%, rgba(0,0,0,0.35) 100%)'
                  }}
                />

                {/* Minimalist Editorial Centerpiece */}
                <div className="relative z-10 h-full w-full p-6 flex flex-col justify-between">
                  <div className="flex items-center justify-between text-[11px] font-mono tracking-widest text-slate-300 [html[data-theme='light']_&]:text-slate-600 uppercase">
                    <span>AEVUM OS</span>
                    <span>LOCAL FIRST</span>
                  </div>

                  <div className="my-auto text-left space-y-1.5">
                    <div className="text-2xl sm:text-3xl font-normal tracking-[-0.02em] text-white [html[data-theme='light']_&]:text-slate-900 font-sans">
                      {isVi ? 'Trí nhớ bền bỉ.' : 'Persistent memory.'}
                    </div>
                    <div className="text-sm font-mono text-slate-300 [html[data-theme='light']_&]:text-slate-600">
                      {isVi ? 'Chủ quyền trên máy cá nhân.' : 'Sovereign on your own device.'}
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs font-mono text-slate-300 [html[data-theme='light']_&]:text-slate-700 pt-3 border-t border-white/[0.08] [html[data-theme='light']_&]:border-slate-900/10">
                    <span>AEVUM KERNEL</span>
                    <span>I2FLABS VIETNAM</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {viewMode === 'terminal' ? (
        /* ── OPTIONAL CLASSIC TERMINAL VIEW ── */
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="rounded-2xl border border-white/10 [html[data-theme='light']_&]:border-slate-300 bg-[#07090D] overflow-hidden font-mono text-left">
            <div className="px-6 py-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
              <span className="text-white font-semibold">AEVUM TTY EXPLORER</span>
              <span>{isVi ? 'Dùng phím [↑/↓] hoặc bấm chọn mục bên trái' : 'Use [↑/↓] keys or click entries'}</span>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-white/10 p-6 space-y-2.5">
                {navigationData.items.map((item) => {
                  const active = item.id === activeCommandId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveCommandId(item.id)}
                      className={`w-full text-left p-3.5 min-h-[48px] rounded-xl transition-colors cursor-pointer ${active
                        ? 'bg-white/[0.08] text-white border border-white/25'
                        : 'text-slate-300 hover:bg-white/[0.03] border border-transparent'
                        }`}
                    >
                      <div className="text-sm font-semibold flex items-center gap-2">
                        <span className="text-white">{active ? '>' : ' '}</span>
                        <span>{item.label}</span>
                      </div>
                      <div className="text-xs text-slate-400 pl-4 mt-1">{item.desc}</div>
                    </button>
                  );
                })}
              </div>
              <div className="lg:col-span-7 p-6 sm:p-8 space-y-4">
                <div className="text-sm text-white">$ {activeCommand.cmd}</div>
                <pre className="whitespace-pre-wrap text-sm sm:text-base text-slate-200 leading-relaxed font-mono">
                  {activeCommand.content}
                </pre>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <>
          {/* ── 2. ABOUT AEVUM OS (COMPACT 3-CARD OVERVIEW) ── */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14 border-b border-white/[0.06] [html[data-theme='light']_&]:border-slate-200">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 text-left">
              <div className="space-y-2 max-w-2xl">
                <div className="text-xs font-mono tracking-widest text-slate-300 [html[data-theme='light']_&]:text-slate-600 uppercase">
                  <span>{isVi ? 'AEVUM OS LÀ GÌ' : 'WHAT IS AEVUM OS'}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-normal tracking-[-0.025em] text-white [html[data-theme='light']_&]:text-slate-900 font-sans leading-[1.2]">
                  {isVi
                    ? 'Hệ điều hành trí nhớ đứng sau mọi công cụ AI bạn dùng.'
                    : 'A dedicated memory layer behind every AI tool you use.'}
                </h2>
              </div>
              <p className="text-base text-slate-300 [html[data-theme='light']_&]:text-slate-700 max-w-md leading-[1.65] m-0">
                {isVi
                  ? 'Giữ nguyên thói quen làm việc hiện tại, chỉ bổ sung một bộ nhớ dài hạn và an toàn ngay trên máy bạn.'
                  : 'Keep your favorite workflow while adding durable, local-first memory on your machine.'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-left">
              {architecturePillars.map((layer) => (
                <article
                  key={layer.code}
                  className="rounded-2xl bg-[#0C0E14] [html[data-theme='light']_&]:bg-white border border-white/[0.08] [html[data-theme='light']_&]:border-slate-200 p-6 space-y-2.5"
                >
                  <div className="text-xs font-mono tracking-widest text-slate-400 [html[data-theme='light']_&]:text-slate-500">
                    {layer.code}
                  </div>
                  <h3 className="text-lg font-medium text-white [html[data-theme='light']_&]:text-slate-900 font-sans">
                    {layer.title}
                  </h3>
                  <p className="text-base text-slate-300 [html[data-theme='light']_&]:text-slate-700 leading-[1.65] m-0">
                    {layer.summary}
                  </p>
                </article>
              ))}
            </div>
          </section>

          {/* ── 3. INTERACTIVE YEAR-ANCHORED TIMELINE (PAST → 2026 PRESENT → FUTURE) ── */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 border-b border-white/[0.06] [html[data-theme='light']_&]:border-slate-200">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8 text-left">
              <div className="space-y-2 max-w-2xl">
                <div className="text-xs font-mono tracking-widest text-slate-300 [html[data-theme='light']_&]:text-slate-600 uppercase">
                  <span>{isVi ? 'LỊCH SỬ PHÁT TRIỂN • NEO NĂM 2026' : 'TIMELINE • ANCHORED IN 2026'}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-normal tracking-[-0.025em] text-white [html[data-theme='light']_&]:text-slate-900 font-sans leading-[1.2]">
                  {isVi
                    ? 'Từ khởi nguồn cuối 2025 hướng tới kỷ nguyên IoA.'
                    : 'From late 2025 roots toward the IoA era.'}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs font-mono text-slate-400 [html[data-theme='light']_&]:text-slate-600">
                  {isVi ? 'Bấm từng mốc để xem chi tiết' : 'Click any milestone for details'}
                </span>
                {selectedMilestone.id !== anchorMilestone.id && (
                  <button
                    type="button"
                    onClick={() => setSelectedMilestoneId(anchorMilestone.id)}
                    className="px-4 py-2 min-h-[44px] rounded-full border border-white/20 [html[data-theme='light']_&]:border-slate-300 text-xs font-mono text-white [html[data-theme='light']_&]:text-slate-900 hover:bg-white/[0.06] [html[data-theme='light']_&]:hover:bg-slate-100 transition-colors cursor-pointer"
                  >
                    {isVi ? 'Về mốc hiện tại (2026)' : 'Back to Present (2026)'}
                  </button>
                )}
              </div>
            </div>

            {/* Interactive Horizontal Timeline Rail */}
            <div className="relative mb-5 overflow-x-auto snap-x snap-mandatory overscroll-x-contain no-scrollbar pb-2">
              <div className="relative min-w-[820px] lg:min-w-0">
                <div
                  role="tablist"
                  aria-label={isVi ? 'Dòng thời gian phát triển Aevum OS' : 'Aevum OS development timeline'}
                  className="grid grid-cols-6 gap-0 text-left relative"
                >
                  {timelineMilestones.map((item, idx) => {
                    const isSelected = item.id === selectedMilestone.id;
                    const isAnchor = Boolean(item.isAnchor);
                    const isFuture = item.era === 'future';

                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setSelectedMilestoneId(item.id)}
                        className="group snap-start flex flex-col items-stretch text-left cursor-pointer focus:outline-none"
                      >
                        {/* Dedicated Centered Track Row: edge-to-edge line with zero gap */}
                        <div className="relative h-8 flex items-center justify-center w-full">
                          {idx > 0 && (
                            <span
                              aria-hidden="true"
                              className="absolute left-0 right-1/2 top-1/2 -translate-y-1/2 h-px bg-white/15 [html[data-theme='light']_&]:bg-slate-300"
                            />
                          )}
                          {idx < timelineMilestones.length - 1 && (
                            <span
                              aria-hidden="true"
                              className="absolute left-1/2 right-0 top-1/2 -translate-y-1/2 h-px bg-white/15 [html[data-theme='light']_&]:bg-slate-300"
                            />
                          )}
                          <span
                            className={`relative z-10 w-3.5 h-3.5 rounded-full transition-colors ${isSelected
                              ? 'bg-white [html[data-theme="light"]_&]:bg-slate-900 ring-4 ring-white/15 [html[data-theme="light"]_&]:ring-slate-900/15'
                              : isAnchor
                                ? 'bg-slate-300 [html[data-theme="light"]_&]:bg-slate-700 ring-2 ring-white/15 [html[data-theme="light"]_&]:ring-slate-900/15'
                                : isFuture
                                  ? 'bg-[#07090D] [html[data-theme="light"]_&]:bg-[#F8FAFC] border border-dashed border-slate-400 [html[data-theme="light"]_&]:border-slate-500'
                                  : 'bg-slate-500 [html[data-theme="light"]_&]:bg-slate-400 group-hover:bg-white [html[data-theme="light"]_&]:group-hover:bg-slate-900'
                              }`}
                          />
                        </div>

                        {/* Clickable Milestone Card */}
                        <div className="px-1.5 mt-1.5 flex-1 flex flex-col">
                          <div
                            className={`flex-1 p-3.5 rounded-2xl border transition-colors flex flex-col justify-between gap-2 ${isSelected
                              ? 'bg-[#0C0E14] [html[data-theme="light"]_&]:bg-white border-white/40 [html[data-theme="light"]_&]:border-slate-900'
                              : 'bg-transparent border-transparent group-hover:bg-white/[0.03] [html[data-theme="light"]_&]:group-hover:bg-slate-100/80 group-hover:border-white/10 [html[data-theme="light"]_&]:group-hover:border-slate-200'
                              }`}
                          >
                            <div className="space-y-1">
                              <div className="flex items-center justify-between gap-1.5 min-h-[20px]">
                                <span className={`text-xs font-mono whitespace-nowrap ${isSelected ? 'text-white [html[data-theme="light"]_&]:text-slate-900 font-semibold' : 'text-slate-400 [html[data-theme="light"]_&]:text-slate-600'}`}>
                                  {item.period}
                                </span>
                                {isAnchor && (
                                  <span className="px-2 py-0.5 rounded-full bg-white text-slate-950 [html[data-theme='light']_&]:bg-slate-900 [html[data-theme='light']_&]:text-white text-[10px] font-mono font-semibold tracking-wider whitespace-nowrap shrink-0">
                                    {isVi ? 'HIỆN TẠI' : 'NOW'}
                                  </span>
                                )}
                              </div>
                              <div className={`text-sm font-medium leading-snug ${isSelected ? 'text-white [html[data-theme="light"]_&]:text-slate-900' : 'text-slate-300 [html[data-theme="light"]_&]:text-slate-700'}`}>
                                {item.shortTitle}
                              </div>
                            </div>
                            <div className="text-[11px] font-mono text-slate-400 [html[data-theme='light']_&]:text-slate-500">
                              {item.phaseTag}
                            </div>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Selected Milestone Detail Card */}
            <article
              role="tabpanel"
              aria-live="polite"
              className="rounded-2xl bg-[#0C0E14] [html[data-theme='light']_&]:bg-white border border-white/[0.1] [html[data-theme='light']_&]:border-slate-200 p-6 sm:p-7 text-left"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-6 space-y-3">
                  <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono">
                    <span className="text-slate-200 [html[data-theme='light']_&]:text-slate-800 uppercase tracking-wider">
                      {selectedMilestone.statusLabel}
                    </span>
                    <span className="text-slate-500">·</span>
                    <span className="text-slate-400 [html[data-theme='light']_&]:text-slate-600">
                      {selectedMilestone.period}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-normal tracking-tight text-white [html[data-theme='light']_&]:text-slate-900 font-sans leading-snug">
                    {selectedMilestone.title}
                  </h3>

                  <p className="text-base text-slate-300 [html[data-theme='light']_&]:text-slate-700 leading-[1.65] m-0">
                    {selectedMilestone.desc}
                  </p>

                  <p className="pt-2 border-t border-white/[0.08] [html[data-theme='light']_&]:border-slate-200 text-sm text-white [html[data-theme='light']_&]:text-slate-900 leading-[1.6] m-0">
                    <span className="font-mono text-xs text-slate-400 [html[data-theme='light']_&]:text-slate-500 uppercase mr-2">
                      {isVi ? 'Kết quả:' : 'Impact:'}
                    </span>
                    {selectedMilestone.impact}
                  </p>
                </div>

                <div className="lg:col-span-6 space-y-2.5">
                  <div className="text-xs font-mono tracking-widest text-slate-400 [html[data-theme='light']_&]:text-slate-500 uppercase">
                    {isVi ? 'Điểm chính' : 'Key Details'}
                  </div>
                  <ul className="space-y-2.5 m-0 p-0 list-none">
                    {selectedMilestone.details.map((detail, index) => (
                      <li
                        key={detail}
                        className="flex items-start gap-3 rounded-xl bg-[#07090D] [html[data-theme='light']_&]:bg-slate-50 border border-white/[0.06] [html[data-theme='light']_&]:border-slate-200 px-4 py-3"
                      >
                        <span className="text-xs font-mono text-slate-400 [html[data-theme='light']_&]:text-slate-500 pt-0.5 shrink-0">
                          0{index + 1}
                        </span>
                        <span className="text-sm sm:text-base text-slate-200 [html[data-theme='light']_&]:text-slate-800 leading-[1.55]">
                          {detail}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-white/[0.08] [html[data-theme='light']_&]:border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  disabled={!prevMilestone}
                  onClick={() => prevMilestone && setSelectedMilestoneId(prevMilestone.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 min-h-[44px] rounded-full border text-sm transition-colors ${prevMilestone
                    ? 'border-white/15 [html[data-theme="light"]_&]:border-slate-300 text-white [html[data-theme="light"]_&]:text-slate-900 hover:bg-white/[0.05] [html[data-theme="light"]_&]:hover:bg-slate-100 cursor-pointer'
                    : 'border-white/[0.06] [html[data-theme="light"]_&]:border-slate-200 text-slate-600 [html[data-theme="light"]_&]:text-slate-400 cursor-not-allowed'
                    }`}
                >
                  <ArrowLeft size={14} />
                  <span>{prevMilestone ? prevMilestone.shortTitle : (isVi ? 'Mốc đầu tiên' : 'First milestone')}</span>
                </button>

                <span className="text-xs font-mono text-slate-400 [html[data-theme='light']_&]:text-slate-500">
                  {selectedMilestoneIndex + 1} / {timelineMilestones.length}
                </span>

                <button
                  type="button"
                  disabled={!nextMilestone}
                  onClick={() => nextMilestone && setSelectedMilestoneId(nextMilestone.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 min-h-[44px] rounded-full border text-sm transition-colors ${nextMilestone
                    ? 'border-white/15 [html[data-theme="light"]_&]:border-slate-300 text-white [html[data-theme="light"]_&]:text-slate-900 hover:bg-white/[0.05] [html[data-theme="light"]_&]:hover:bg-slate-100 cursor-pointer'
                    : 'border-white/[0.06] [html[data-theme="light"]_&]:border-slate-200 text-slate-600 [html[data-theme="light"]_&]:text-slate-400 cursor-not-allowed'
                    }`}
                >
                  <span>{nextMilestone ? nextMilestone.shortTitle : (isVi ? 'Mốc xa nhất' : 'Furthest milestone')}</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </article>
          </section>

          {/* ── 4. TEAM VISION & GOALS (CONCISE) ── */}
          <section className="w-full bg-[#0A0B0F] [html[data-theme='light']_&]:bg-[#FFFFFF]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
              <div className="space-y-2 max-w-2xl mb-8 text-left">
                <div className="text-xs font-mono tracking-widest text-slate-300 [html[data-theme='light']_&]:text-slate-600 uppercase">
                  <span>{isVi ? 'TẦM NHÌN & MỤC TIÊU ĐỘI NGŨ' : 'TEAM VISION & GOALS'}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-normal tracking-[-0.025em] text-white [html[data-theme='light']_&]:text-slate-900 font-sans leading-[1.2]">
                  {isVi
                    ? 'Trí nhớ AI thuộc về bạn, bền vững theo năm tháng.'
                    : 'AI memory owned by you, built to last.'}
                </h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-5 text-left">
                <div className="lg:col-span-7 rounded-2xl bg-[#0C0E14] [html[data-theme='light']_&]:bg-slate-50 border border-white/[0.08] [html[data-theme='light']_&]:border-slate-200 p-6 sm:p-7 flex flex-col justify-between gap-4">
                  <div className="text-xs font-mono tracking-widest text-slate-400 [html[data-theme='light']_&]:text-slate-500 uppercase">
                    {isVi ? 'TẦM NHÌN' : 'VISION'}
                  </div>
                  <p className="text-lg sm:text-xl font-normal text-white [html[data-theme='light']_&]:text-slate-900 leading-[1.55] m-0">
                    {isVi
                      ? 'Biến AI từ công cụ hỏi đáp rời rạc thành hạ tầng trí nhớ chủ quyền trên mọi thiết bị cá nhân, tiến tới mạng lưới IoA và kỷ nguyên Internet thông minh mới nơi tri thức thuộc về bạn.'
                      : 'Turn AI from disposable chatboxes into sovereign workspace memory on every personal machine, evolving toward the IoA and a new Intelligent Internet era owned by you.'}
                  </p>
                  <p className="text-sm text-slate-300 [html[data-theme='light']_&]:text-slate-700 leading-[1.65] m-0">
                    {isVi
                      ? 'Khi mô hình AI thay đổi theo từng quý, quy ước và kỹ năng làm việc của bạn vẫn giữ nguyên vẹn và không bị khóa vào một nhà cung cấp.'
                      : 'As AI models evolve every quarter, your workspace rules and learned habits stay intact with zero vendor lock-in.'}
                  </p>
                </div>

                <div className="lg:col-span-5 rounded-2xl bg-[#0C0E14] [html[data-theme='light']_&]:bg-slate-50 border border-white/[0.08] [html[data-theme='light']_&]:border-slate-200 p-6 sm:p-7 flex flex-col justify-between gap-5">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-4">
                      <img
                        src={i2fLabsLogoDark}
                        alt="I2FLABS Vietnam"
                        className="h-11 sm:h-12 w-auto object-contain [html[data-theme='light']_&]:hidden"
                      />
                      <img
                        src={i2fLabsLogoLight}
                        alt="I2FLABS Vietnam"
                        className="h-11 sm:h-12 w-auto object-contain hidden [html[data-theme='light']_&]:block"
                      />
                      <span className="text-[11px] font-mono text-slate-400 [html[data-theme='light']_&]:text-slate-600 tracking-wider">
                        VIETNAM R&amp;D
                      </span>
                    </div>
                    <p className="text-sm sm:text-base text-slate-300 [html[data-theme='light']_&]:text-slate-700 leading-[1.65] m-0">
                      {isVi
                        ? 'Chúng tôi là một đội ngũ lập trình viên và nhà nghiên cứu trẻ đầy nhiệt huyết tại Việt Nam, tận tâm khám phá những giới hạn mới của công nghệ và trí tuệ nhân tạo. Tại I2FLABS Vietnam, chúng tôi tin vào sức mạnh của sự tò mò và đổi mới sáng tạo.'
                        : 'We are a passionate team of young developers and researchers based in Vietnam, dedicated to exploring the frontiers of technology and artificial intelligence. At I2FLABS Vietnam, we believe in the power of curiosity and innovation.'}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onNavigate?.('explore')}
                      className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-full bg-white text-slate-950 hover:bg-slate-200 [html[data-theme='light']_&]:bg-slate-900 [html[data-theme='light']_&]:text-white [html[data-theme='light']_&]:hover:bg-black text-sm font-medium transition-colors cursor-pointer"
                    >
                      <span>{isVi ? 'Học viện AI' : 'AI Academy'}</span>
                      <ArrowRight size={14} />
                    </button>
                    <a
                      href="mailto:dev@aevum.ai.vn"
                      className="inline-flex items-center gap-1.5 px-2 py-2.5 min-h-[44px] text-sm font-mono text-slate-300 hover:text-white [html[data-theme='light']_&]:text-slate-700 [html[data-theme='light']_&]:hover:text-slate-950 transition-colors"
                    >
                      <span>dev@aevum.ai.vn</span>
                      <ArrowUpRight size={14} />
                    </a>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
                {teamGoals.map((goal) => (
                  <article
                    key={goal.index}
                    className="rounded-2xl bg-[#07090D] [html[data-theme='light']_&]:bg-white border border-white/[0.08] [html[data-theme='light']_&]:border-slate-200 p-5 space-y-2"
                  >
                    <div className="text-xs font-mono tracking-widest text-slate-400 [html[data-theme='light']_&]:text-slate-500">
                      {isVi ? `MỤC TIÊU ${goal.index}` : `GOAL ${goal.index}`}
                    </div>
                    <h3 className="text-lg font-medium text-white [html[data-theme='light']_&]:text-slate-900 font-sans">
                      {goal.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-300 [html[data-theme='light']_&]:text-slate-700 leading-[1.6] m-0">
                      {goal.desc}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

    </div>
  );
};

export default About;
