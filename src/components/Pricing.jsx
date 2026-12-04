import React, { useState } from 'react';
import { Breadcrumb } from './ui/Breadcrumb';
import {
  Check,
  X,
  Sparkles,
  Zap,
  Crown,
  ShieldCheck,
  Cpu,
  Layers,
  Cloud,
  ArrowRight,
  Flame,
  Users,
  Laptop,
  Mail,
  ChevronDown
} from 'lucide-react';
import { Button } from './ui/Button';

export const Pricing = ({
  activeLang = 'vi',
  onOpenTrialModal,
  onOpenPaymentModal,
  onOpenAuthModal,
  showDetails = true,
  onNavigate
}) => {
  const [billingCycle, setBillingCycle] = useState('monthly'); // 'monthly' | 'yearly'
  const [openFaq, setOpenFaq] = useState(0); // 1st FAQ open by default
  const [showMatrix, setShowMatrix] = useState(false); // Meta System-Card Progressive Disclosure
  const [expandedMobileTiers, setExpandedMobileTiers] = useState({});
  const toggleMobileTierFeatures = (tierId) => {
    setExpandedMobileTiers((prev) => ({ ...prev, [tierId]: !prev[tierId] }));
  };
  const isVi = activeLang === 'vi';

  const faqs = [
    {
      q: isVi ? "Chương trình 30 ngày dùng thử Pro v2.0 miễn phí hoạt động như thế nào?" : "How does the 30-Day Pro v2.0 Free Trial work?",
      a: isVi
        ? "Mọi tài khoản mới khi tải và kích hoạt Aevum OS đều được tự động tặng 30 ngày trải nghiệm trọn vẹn sức mạnh của Hạng Aevum Pro v2.0 (Live Voice ↔ Coding Space, CoW Sandbox, Squad 6 Agent, CoResearch Cockpit). Hoàn toàn không yêu cầu thẻ tín dụng."
        : "Every new account on Aevum OS automatically receives a 30-day full Aevum Pro v2.0 trial (Symbiotic Live Voice, CoW Sandbox, 6-Agent Squad, CoResearch Cockpit). Zero credit card required."
    },
    {
      q: isVi ? "Điểm khác biệt cốt lõi giữa Aevum Pro và Aevum Pioneer (Ultra) là gì?" : "What is the key difference between Aevum Pro and Aevum Pioneer (Ultra)?",
      a: isVi
        ? "Aevum OS vận hành 100% BYOK — không bán hay cộng thêm phụ phí token AI. Aevum Pro (ưu đãi 199.000 VNĐ/tháng, giá gốc 249.000 VNĐ) mang đến trọn bộ công cụ v2.0: Live Voice ↔ Coding Space cộng sinh, CoW RAM Sandbox, Multi-CLI, Biệt đội 6 Agent, CoResearch 5 tầng và 5 máy trạm. Aevum Pioneer Ultra (ưu đãi 399.000 VNĐ/tháng, giá gốc 499.000 VNĐ) dành cho Kiến trúc sư trưởng & Tech Lead cần tự trị tối đa: Swarm Council 10 Agent, Blackboard Debate, RDD 10 tầng xuất IEEE/ACM Whitepaper, Tự động hóa 24/7 (Scheduler/Cron), Chưng cất Skill + PiperNet IoA, Phòng Lab Não Bộ 3D (Neural Lab), Local DPO Fine-Tuning và 10 máy trạm."
        : "Aevum OS is 100% BYOK with zero AI token markup. Aevum Pro (launch promo 199,000 VND/mo, list 249,000 VND) unlocks the full v2.0 builder toolkit: Symbiotic Live Voice ↔ Coding Space, CoW RAM Sandbox, Multi-CLI orchestration, 6-Agent Squad, 5-level CoResearch, and 5 workstations. Aevum Pioneer Ultra (launch promo 399,000 VND/mo, list 499,000 VND) is crafted for Principal Architects & Tech Leads: 10-Agent Swarm Council, Blackboard Debate, 10-level RDD with IEEE/ACM Whitepaper compiler, 24/7 Autonomous Scheduler/Cron, Skill Distillation + PiperNet IoA, 3D Neural Brain Lab, Local DPO Fine-Tuning, and 10 workstations."
    },
    {
      q: isVi ? "Hết 30 ngày dùng thử, mã nguồn và dữ liệu của tôi có bị mất không?" : "Will I lose my projects and memory after the trial ends?",
      a: isVi
        ? "Hoàn toàn KHÔNG! Aevum OS hoạt động ưu tiên trên máy của bạn (Local-First). Toàn bộ mã nguồn, ghi chú và bộ nhớ dự án trên máy tính của bạn vẫn giữ nguyên 100% và bạn tiếp tục sử dụng miễn phí vĩnh viễn trên gói Community."
        : "Never! Aevum OS is strictly Local-First. All your code, local memory, and project context remain 100% intact on your machine, transitioning seamlessly to the free lifetime Community tier."
    },
    {
      q: isVi ? "Tôi có thể kết nối những mô hình AI & CLI nào (Cơ chế BYOK & Multi-CLI)?" : "Which AI models and CLI engines can I connect (BYOK & Multi-CLI)?",
      a: isVi
        ? "Aevum OS hỗ trợ toàn diện BYOK cho Anthropic Claude, Google Gemini, OpenAI, DeepSeek, OpenRouter và Ollama / LM Studio chạy offline. Từ gói Pro v2.0 trở lên, bạn có thể điều phối đồng thời đa động cơ CLI (Antigravity, Claude Code, Codex, Cursor, Ollama) với nhiều tài khoản cô lập."
        : "Aevum OS supports full BYOK across Anthropic Claude, Google Gemini, OpenAI, DeepSeek, OpenRouter, and offline Ollama / LM Studio. Starting at Pro v2.0, you can orchestrate multiple CLI engines (Antigravity, Claude Code, Codex, Cursor, Ollama) across isolated accounts."
    },
    {
      q: isVi ? "Tôi có thể sử dụng Aevum OS trên bao nhiêu máy tính?" : "How many computers can I use Aevum OS on?",
      a: isVi
        ? "Gói Community hỗ trợ 1 máy tính cá nhân. Gói Pro hỗ trợ linh hoạt tối đa 5 máy tính. Gói Pioneer (Ultra) mở rộng tới 10 máy tính cùng lúc kèm ưu tiên Early Access Cloud Sync. Gói Enterprise hỗ trợ 20+ máy trạm tùy chỉnh theo quy mô đội ngũ."
        : "Community covers 1 personal computer. Pro covers up to 5 concurrent workstations. Pioneer (Ultra) expands to 10 concurrent machines with priority Early Access Cloud Sync. Enterprise scales to 20+ custom seats."
    },
    {
      q: isVi ? "Mã nguồn và dữ liệu dự án của tôi được bảo mật như thế nào?" : "How is my project source code and data kept secure?",
      a: isVi
        ? "Aevum OS tuân thủ triết lý Sovereign Security: Zero-Trust Capability Guard, màng lọc Rust/WASM PBCE ContextFence, chứng chỉ ngoại tuyến Ed25519 chống can thiệp, không gửi mã nguồn lên máy chủ bên thứ ba. Mọi thao tác tự trị đều chạy trong CoW RAM Sandbox có thể hoàn tác 0ms."
        : "Aevum OS enforces Sovereign Security: Zero-Trust Capability Guards, Rust/WASM PBCE ContextFence, tamper-proof Ed25519 offline licenses, zero third-party source exposure, and 0ms rollback CoW RAM Sandboxing."
    },
    {
      q: isVi ? "Tôi có thể hủy gói hoặc nâng cấp từ Pro lên Pioneer bất kỳ lúc nào không?" : "Can I cancel or upgrade from Pro to Pioneer anytime?",
      a: isVi
        ? "Có, bạn hoàn toàn chủ động quản lý gói dịch vụ. Khi nâng cấp lên Pioneer Ultra, thời hạn còn lại của bạn luôn được bảo toàn nguyên vẹn. Nếu hủy gia hạn, bạn vẫn dùng trọn chu kỳ đã thanh toán rồi tự động chuyển êm ái về gói Community miễn phí vĩnh viễn."
        : "Yes, you have complete self-serve control. Upgrading to Pioneer Ultra preserves your remaining period. If you cancel renewal, you retain full paid features until period end before reverting smoothly to lifetime-free Community."
    },
    {
      q: isVi ? "Gói Enterprise dành cho doanh nghiệp được triển khai ra sao?" : "How is the Enterprise tier deployed for organizations?",
      a: isVi
        ? "Đội ngũ kỹ sư I2FLabs đồng hành trực tiếp triển khai Private Cloud hoặc On-Premise cô lập 100% (Air-gapped), tích hợp SSO, phân quyền RBAC, nhật ký bảo mật và huấn luyện Cộng sự AI theo đúng quy chuẩn mã nguồn nội bộ."
        : "I2FLabs engineers partner directly with your organization to deploy isolated Private Cloud or 100% Air-Gapped On-Premise clusters with SSO, RBAC, audit logs, and custom AI Personas fine-tuned to internal standards."
    }
  ];

  return (
    <div id="pricing" className="pricing-section bg-[#0A0B0F] [html[data-theme='light']_&]:bg-[#F8FAFC] text-slate-100 [html[data-theme='light']_&]:text-slate-900 transition-colors">

      {/* ── 1. SECTION HEADER (UNIFIED max-w-6xl RAIL) ── */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-12 pb-5 sm:pb-8 flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6">

        {/* Left Side: Tag + Title + Subtitle */}
        <div className="text-left space-y-1.5 max-w-2xl">
          {showDetails && (
            <Breadcrumb
              items={[
                {
                  label: isVi ? 'Trang chủ' : 'Home',
                  href: '/',
                  isBack: true,
                  onClick: () => onNavigate && onNavigate('landing'),
                },
                {
                  label: isVi ? 'Bảng giá' : 'Pricing',
                  active: true,
                },
              ]}
              className="mb-3"
            />
          )}
          <span className="text-xs sm:text-[13px] font-sans text-white [html[data-theme='light']_&]:text-slate-900 font-semibold tracking-widest uppercase block">
            {isVi ? 'AEVUM OS v2.0 • ĐỒNG HÀNH CÙNG BUILDER' : 'AEVUM OS v2.0 • EMPOWERING BUILDERS'}
          </span>

          {showDetails ? (
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-medium sm:font-semibold text-white [html[data-theme='light']_&]:text-slate-900 tracking-[0.01em] font-display leading-tight">
              {isVi ? (
                <>Làm chủ công cụ. <span className="text-white [html[data-theme='light']_&]:text-slate-900">Hiện thực hóa ý tưởng.</span></>
              ) : (
                <>Master your craft. <span className="text-white [html[data-theme='light']_&]:text-slate-900">Bring ideas to life.</span></>
              )}
            </h1>
          ) : (
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-medium sm:font-semibold text-white [html[data-theme='light']_&]:text-slate-900 tracking-[0.01em] font-display leading-tight">
              {isVi ? (
                <>Làm chủ công cụ. <span className="text-white [html[data-theme='light']_&]:text-slate-900">Hiện thực hóa ý tưởng.</span></>
              ) : (
                <>Master your craft. <span className="text-white [html[data-theme='light']_&]:text-slate-900">Bring ideas to life.</span></>
              )}
            </h2>
          )}

          <p className="text-slate-300 [html[data-theme='light']_&]:text-slate-600 text-sm sm:text-base font-normal leading-relaxed pt-0.5">
            {isVi
              ? 'Miễn phí trọn đời khi chạy cục bộ. Nâng cấp Pro v2.0 để mở khóa Live Voice, CoW Sandbox hoặc tự trị cùng Pioneer Ultra.'
              : 'Free locally forever. Upgrade to Pro v2.0 for Symbiotic Live Voice & CoW Sandbox, or unlock full autonomy with Pioneer Ultra.'}
          </p>

          {!showDetails && (
            <div className="pt-2.5 sm:pt-3">
              <button
                onClick={() => {
                  if (onNavigate) {
                    onNavigate('pricing');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }}
                className="pricing-details-btn inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 min-h-[42px] sm:min-h-[44px] rounded-full border border-white/15 bg-white/[0.04] hover:bg-white/[0.08] [html[data-theme='light']_&]:bg-slate-100 [html[data-theme='light']_&]:border-slate-300 [html[data-theme='light']_&]:hover:bg-slate-200 text-white [html[data-theme='light']_&]:text-slate-900 font-mono text-[11px] sm:text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors"
              >
                <span>{isVi ? 'Xem so sánh chi tiết & FAQ' : 'Compare Detailed Features & FAQ'}</span>
                <ArrowRight size={14} className="stroke-[2.5]" />
              </button>
            </div>
          )}
        </div>

        {/* Right Side: Fixed-Width Zero-Jitter Segmented Switcher */}
        <div className="relative inline-grid grid-cols-2 w-full sm:w-[248px] p-1 rounded-lg border border-white/10 [html[data-theme='light']_&]:border-slate-300/80 bg-white/[0.03] [html[data-theme='light']_&]:bg-slate-200/70 shrink-0 self-start md:self-end select-none">
          {/* Sliding Pill Indicator */}
          <div
            className={`pricing-switch-pill absolute top-1 bottom-1 rounded-md transition-all duration-200 ease-out shadow-sm ${billingCycle === 'monthly'
              ? 'left-1 w-[calc(50%-4px)]'
              : 'left-[calc(50%+2px)] w-[calc(50%-4px)]'
              }`}
          />

          <button
            onClick={() => setBillingCycle('monthly')}
            className={`relative z-10 min-h-[40px] py-2 text-center text-xs font-mono font-bold transition-colors cursor-pointer ${billingCycle === 'monthly'
              ? 'pricing-switch-btn-active font-extrabold'
              : 'pricing-switch-btn-inactive'
              }`}
          >
            {isVi ? 'Hàng tháng' : 'Monthly'}
          </button>

          <button
            onClick={() => setBillingCycle('yearly')}
            className={`relative z-10 min-h-[40px] py-2 flex items-center justify-center gap-1.5 text-xs font-mono font-bold transition-colors cursor-pointer ${billingCycle === 'yearly'
              ? 'pricing-switch-btn-active font-extrabold'
              : 'pricing-switch-btn-inactive'
              }`}
          >
            <span>{isVi ? 'Hàng năm' : 'Yearly'}</span>
            <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono font-medium leading-none ${billingCycle === 'yearly'
              ? 'bg-white/25 text-white'
              : 'bg-white/10 text-white border border-white/20'
              }`}>
              -20%
            </span>
          </button>
        </div>
      </div>

      {/* ── 2. THREE-COLUMN SELF-SERVE GRID (COMMUNITY | PRO v2.0 | PIONEER ULTRA) ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-0 max-w-6xl mx-auto items-stretch pt-2 pb-5 px-4 sm:px-6">

        {/* COLUMN 1: COMMUNITY TIER */}
        <div className="pricing-card-subtle relative z-10 p-5 sm:p-7 space-y-4 flex flex-col justify-between overflow-hidden rounded-2xl sm:rounded-3xl border border-white/10 [html[data-theme='light']_&]:border-slate-200/90 [html[data-theme='light']_&]:bg-white [html[data-theme='light']_&]:shadow-lg lg:mr-[-14px] lg:my-2.5 lg:pr-9 bg-[#0A0B0F]">
          <div className="pointer-events-none absolute inset-0 overflow-hidden select-none z-0">
            <div className="pricing-card-gradient pricing-gradient-layer absolute inset-0" />
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/15 [html[data-theme='light']_&]:via-slate-200 to-transparent z-10" />
          </div>

          <div className="relative z-10">
            <div className="flex justify-between items-center gap-2 mb-1.5">
              <span className="text-[10.5px] sm:text-[11px] font-mono font-bold text-slate-400 [html[data-theme='light']_&]:text-slate-500 uppercase tracking-wider whitespace-nowrap truncate">
                {isVi ? 'CÁ NHÂN' : 'INDIVIDUAL'}
              </span>
              <span className="px-2 py-0.5 rounded-full border border-white/10 [html[data-theme='light']_&]:border-slate-300/80 bg-white/[0.04] [html[data-theme='light']_&]:bg-slate-100 text-[10px] sm:text-[11px] font-mono text-slate-300 [html[data-theme='light']_&]:text-slate-600 shrink-0 font-medium whitespace-nowrap">
                {isVi ? 'MIỄN PHÍ TRỌN ĐỜI' : 'FREE FOREVER'}
              </span>
            </div>

            <h3 className="text-lg sm:text-xl font-bold text-white [html[data-theme='light']_&]:text-slate-900 font-display mb-1">
              Aevum Community
            </h3>

            <p className="text-[13px] sm:text-sm text-slate-300 [html[data-theme='light']_&]:text-slate-600 sm:min-h-[40px] leading-snug">
              {isVi
                ? 'Chạy 100% cục bộ trên máy bạn, giữ kín tuyệt đối mọi dữ liệu.'
                : 'Runs 100% locally on your machine with full source privacy.'}
            </p>

            {/* Price */}
            <div className="my-3.5 sm:my-4 flex flex-col justify-start">
              <div className="flex items-baseline gap-1.5 flex-nowrap">
                <span className="text-2xl sm:text-[26px] font-black text-white [html[data-theme='light']_&]:text-slate-900 font-mono tracking-tight whitespace-nowrap">
                  0 VNĐ
                </span>
                <span className="text-xs text-slate-300 [html[data-theme='light']_&]:text-slate-500 font-mono whitespace-nowrap">
                  {isVi ? '/ Trọn đời' : '/ Lifetime'}
                </span>
              </div>
              <div className="pricing-sub-community pl-2 mt-1.5 py-0.5">
                <span className="text-[11px] font-mono block leading-snug font-normal text-slate-400 [html[data-theme='light']_&]:text-slate-500">
                  {isVi ? '1 máy trạm • Tự do gắn Key (BYOK)' : '1 PC • Bring Your Own Key'}
                </span>
              </div>
            </div>

            {/* Feature List */}
            <div className="space-y-2 mb-2 sm:mb-4">
              <div className="text-[10.5px] font-mono font-medium tracking-wider text-slate-400 [html[data-theme='light']_&]:text-slate-500 uppercase">
                {isVi ? 'TÍNH NĂNG CỐT LÕI' : 'CORE CAPABILITIES'}
              </div>
              <div className="space-y-1.5 text-[12.5px] sm:text-[13px] font-sans text-slate-300 [html[data-theme='light']_&]:text-slate-700 leading-snug">
                <p className="flex items-start gap-2">
                  <Check size={13} className="text-white/80 [html[data-theme='light']_&]:text-slate-700 shrink-0 stroke-[2] mt-0.5" />
                  <span>{isVi ? 'Chạy 100% Local-First (MCP), bảo mật code' : '100% Local-First runtime (MCP), zero leaks'}</span>
                </p>
                <p className="flex items-start gap-2">
                  <Check size={13} className="text-white/80 [html[data-theme='light']_&]:text-slate-700 shrink-0 stroke-[2] mt-0.5" />
                  <span>{isVi ? 'Bộ nhớ dự án & Quy hoạch kiến trúc O-DDD' : 'Project memory & O-DDD guardrails'}</span>
                </p>
                <p className="flex items-start gap-2">
                  <Check size={13} className="text-white/80 [html[data-theme='light']_&]:text-slate-700 shrink-0 stroke-[2] mt-0.5" />
                  <span>{isVi ? '1 Cộng sự AI đồng hành trực tiếp trong IDE' : '1-on-1 AI Companion in workspace'}</span>
                </p>
                <div className={expandedMobileTiers.community ? 'space-y-1.5' : 'hidden sm:block sm:space-y-1.5'}>
                  <p className="flex items-start gap-2">
                    <Check size={13} className="text-white/80 [html[data-theme='light']_&]:text-slate-700 shrink-0 stroke-[2] mt-0.5" />
                    <span>{isVi ? 'Không giới hạn API Key & chạy Ollama offline' : 'Unlimited API Keys & offline Ollama'}</span>
                  </p>
                  <p className="flex items-start gap-2 text-slate-400 [html[data-theme='light']_&]:text-slate-400 opacity-60">
                    <X size={13} className="text-slate-500 [html[data-theme='light']_&]:text-slate-400 shrink-0 mt-0.5" />
                    <span className="line-through [html[data-theme='light']_&]:text-slate-400">{isVi ? 'Live Voice & Hộp cát hoàn tác 0ms' : 'Live Voice & 0ms Rollback Sandbox'}</span>
                  </p>
                  <p className="flex items-start gap-2 text-slate-400 [html[data-theme='light']_&]:text-slate-400 opacity-60">
                    <X size={13} className="text-slate-500 [html[data-theme='light']_&]:text-slate-400 shrink-0 mt-0.5" />
                    <span className="line-through [html[data-theme='light']_&]:text-slate-400">{isVi ? 'Biệt đội nhiều AI & Đồng bộ Cloud' : 'Multi-Agent Squad & Cloud Sync'}</span>
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => toggleMobileTierFeatures('community')}
                className="sm:hidden inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-400 hover:text-white [html[data-theme='light']_&]:text-slate-600 [html[data-theme='light']_&]:hover:text-slate-900 pt-1 cursor-pointer"
              >
                <span>{expandedMobileTiers.community ? (isVi ? 'Thu gọn' : 'Show less') : (isVi ? 'Xem thêm 3 mục' : '+3 more')}</span>
                <ChevronDown size={12} className={`transition-transform duration-200 ${expandedMobileTiers.community ? 'rotate-180' : ''}`} />
              </button>
            </div>
          </div>

          <div className="relative z-10">
            <button
              onClick={onOpenTrialModal}
              className="pricing-btn-community w-full min-h-[44px] py-2.5 px-4 rounded-full font-mono text-[11px] sm:text-xs font-medium uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <span className="whitespace-nowrap">{isVi ? 'Tải Về & Dùng Ngay' : 'Download & Start'}</span>
              <ArrowRight size={13} className="text-slate-300 [html[data-theme='light']_&]:text-slate-800 shrink-0" />
            </button>
          </div>
        </div>

        {/* COLUMN 2: AEVUM PRO v2.0 (PROMINENT CENTER LAYER) */}
        <div className="pricing-pro-column relative z-20 p-5 sm:p-7 space-y-4 flex flex-col justify-between overflow-hidden lg:-my-1 rounded-2xl sm:rounded-3xl border border-white/25 [html[data-theme='light']_&]:border-slate-300 [html[data-theme='light']_&]:bg-white [html[data-theme='light']_&]:shadow-2xl [html[data-theme='light']_&]:shadow-slate-900/10 bg-[#0A0B0F]">
          <div className="pointer-events-none absolute inset-0 overflow-hidden select-none z-0">
            <div className="pricing-card-gradient pricing-gradient-layer absolute inset-0" />
            <div
              className="absolute -top-20 left-1/2 -translate-x-1/2 w-[110%] h-[180px]"
              style={{
                background: 'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(255, 255, 255, 0.09) 0%, transparent 100%)',
                filter: 'blur(28px)',
              }}
            />
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/35 [html[data-theme='light']_&]:via-slate-400/50 to-transparent z-10" />
          </div>

          <div className="relative z-10">
            <div className="flex justify-between items-center gap-2 mb-1.5">
              <span className="text-[10.5px] sm:text-[11px] font-mono font-bold text-slate-300 [html[data-theme='light']_&]:text-slate-700 uppercase tracking-wider whitespace-nowrap truncate">
                {isVi ? 'PRO BUILDER' : 'PRO BUILDERS'}
              </span>
              <span className="px-2 py-0.5 rounded-full border border-white/20 [html[data-theme='light']_&]:border-slate-300 bg-white/10 [html[data-theme='light']_&]:bg-slate-100 text-[10px] sm:text-[11px] font-mono text-white [html[data-theme='light']_&]:text-slate-900 font-bold shrink-0 whitespace-nowrap">
                {isVi ? 'PHỔ BIẾN NHẤT' : 'MOST POPULAR'}
              </span>
            </div>

            <h3 className="text-lg sm:text-xl font-bold text-white [html[data-theme='light']_&]:text-slate-900 font-display flex items-center gap-1.5 mb-1">
              <span>Aevum Pro</span>
              <Zap size={16} className="text-white [html[data-theme='light']_&]:text-slate-800 fill-white/20 [html[data-theme='light']_&]:fill-slate-200 shrink-0" />
            </h3>

            <p className="text-[13px] sm:text-sm text-slate-300 [html[data-theme='light']_&]:text-slate-600 sm:min-h-[40px] leading-snug">
              {isVi
                ? 'Code bằng giọng nói, hoàn tác 0ms & điều phối biệt đội 6 AI.'
                : 'Voice-driven coding, 0ms rollback sandbox & 6-Agent squad.'}
            </p>

            {/* Price (Launch Promo Discount Anchor) */}
            <div className="my-3.5 sm:my-4 flex flex-col justify-start">
              <div className="flex items-center gap-2 mb-0.5">
                <span className="text-xs font-mono text-slate-400 [html[data-theme='light']_&]:text-slate-500 line-through">
                  {billingCycle === 'monthly' ? '249.000 VNĐ' : '2.388.000 VNĐ'}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 [html[data-theme='light']_&]:bg-emerald-100 border border-emerald-400/30 text-[10px] font-mono font-bold text-emerald-300 [html[data-theme='light']_&]:text-emerald-700 uppercase">
                  {billingCycle === 'monthly' ? (isVi ? 'Ưu đãi -20%' : 'Promo -20%') : (isVi ? 'Tiết kiệm 21%' : 'Save 21%')}
                </span>
              </div>
              <div className="flex items-baseline gap-1.5 flex-nowrap">
                {billingCycle === 'monthly' ? (
                  <>
                    <span className="text-2xl sm:text-[26px] font-black text-white [html[data-theme='light']_&]:text-slate-900 font-mono tracking-tight whitespace-nowrap">
                      199.000 VNĐ
                    </span>
                    <span className="text-xs text-slate-300 [html[data-theme='light']_&]:text-slate-500 font-mono whitespace-nowrap">
                      {isVi ? '/ Tháng' : '/ Month'}
                    </span>
                  </>
                ) : (
                  <>
                    <span className="text-2xl sm:text-[26px] font-black text-white [html[data-theme='light']_&]:text-slate-900 font-mono tracking-tight whitespace-nowrap">
                      1.890.000 VNĐ
                    </span>
                    <span className="text-xs text-slate-300 [html[data-theme='light']_&]:text-slate-500 font-mono whitespace-nowrap">
                      {isVi ? '/ Năm' : '/ Year'}
                    </span>
                  </>
                )}
              </div>
              <div className="pricing-sub-pro pl-2 mt-1.5 py-0.5">
                <span className="text-[11px] font-mono font-medium text-slate-200 [html[data-theme='light']_&]:text-slate-700 block leading-snug">
                  {billingCycle === 'monthly'
                    ? (isVi ? '30 ngày dùng thử PRO • Không cần thẻ' : '30-day free PRO trial • No card required')
                    : (isVi ? '~157k/tháng • 5 máy • 0đ phụ phí token' : '~157k/mo • 5 PCs • Zero token markup')}
                </span>
              </div>
            </div>

            {/* Pro v2.0 Superpowers List */}
            <div className="space-y-2 mb-2 sm:mb-4">
              <div className="text-[10.5px] font-mono font-medium tracking-wider text-slate-300 [html[data-theme='light']_&]:text-slate-700 uppercase">
                {isVi ? 'ĐẶC QUYỀN PRO v2.0' : 'PRO v2.0 HIGHLIGHTS'}
              </div>
              <div className="space-y-1.5 text-[12.5px] sm:text-[13px] font-sans text-slate-200 [html[data-theme='light']_&]:text-slate-700 leading-snug">
                <p className="flex items-start gap-2">
                  <Check size={13} className="text-white [html[data-theme='light']_&]:text-slate-900 shrink-0 stroke-[2.5] mt-0.5" />
                  <span className="text-white [html[data-theme='light']_&]:text-slate-900 font-medium">
                    {isVi ? 'Live Voice ↔ Code & duyệt sửa an toàn' : 'Symbiotic Live Voice & safe edit review'}
                  </span>
                </p>
                <p className="flex items-start gap-2">
                  <Check size={13} className="text-white [html[data-theme='light']_&]:text-slate-900 shrink-0 stroke-[2.5] mt-0.5" />
                  <span className="text-white [html[data-theme='light']_&]:text-slate-900 font-medium">
                    {isVi ? 'Tự sửa code & Hộp cát hoàn tác 0ms (CoW)' : 'Autonomous edits & 0ms CoW rollback'}
                  </span>
                </p>
                <p className="flex items-start gap-2">
                  <Check size={13} className="text-white [html[data-theme='light']_&]:text-slate-900 shrink-0 stroke-[2.5] mt-0.5" />
                  <span>{isVi ? 'Đa công cụ AI (Claude, Codex, Cursor, CLI)' : 'Multi-CLI & isolated AI accounts'}</span>
                </p>
                <div className={expandedMobileTiers.pro ? 'space-y-1.5' : 'hidden sm:block sm:space-y-1.5'}>
                  <p className="flex items-start gap-2">
                    <Check size={13} className="text-white [html[data-theme='light']_&]:text-slate-900 shrink-0 stroke-[2.5] mt-0.5" />
                    <span>{isVi ? 'Biệt đội 6 AI song song & CoResearch 5 tầng' : '6-Agent Squad & 5-level CoResearch'}</span>
                  </p>
                  <p className="flex items-start gap-2">
                    <Check size={13} className="text-white [html[data-theme='light']_&]:text-slate-900 shrink-0 stroke-[2.5] mt-0.5" />
                    <span>{isVi ? 'Generative UI 120Hz, trình duyệt & Radar nợ code' : '120Hz UI, browser ops & debt radar'}</span>
                  </p>
                  <p className="flex items-start gap-2">
                    <Check size={13} className="text-white [html[data-theme='light']_&]:text-slate-900 shrink-0 stroke-[2.5] mt-0.5" />
                    <span>{isVi ? '5 máy trạm • 0đ phụ phí token & Cloud Sync' : 'Up to 5 PCs • 0% markup & Cloud Sync'}</span>
                  </p>
                  <p className="flex items-start gap-2 pt-0.5">
                    <Sparkles size={13} className="text-emerald-400 [html[data-theme='light']_&]:text-emerald-600 shrink-0 mt-0.5" />
                    <span className="text-emerald-300 [html[data-theme='light']_&]:text-emerald-700 font-medium">
                      {isVi ? 'Quà Beta: Não Bộ AI 3D & Huấn luyện DPO' : 'Beta Gift: 3D Neural Lab & Local DPO'}
                    </span>
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => toggleMobileTierFeatures('pro')}
                className="sm:hidden inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-300 hover:text-white [html[data-theme='light']_&]:text-slate-700 [html[data-theme='light']_&]:hover:text-slate-900 pt-1 cursor-pointer"
              >
                <span>{expandedMobileTiers.pro ? (isVi ? 'Thu gọn' : 'Show less') : (isVi ? 'Xem thêm 4 đặc quyền' : '+4 more')}</span>
                <ChevronDown size={12} className={`transition-transform duration-200 ${expandedMobileTiers.pro ? 'rotate-180' : ''}`} />
              </button>
            </div>
          </div>

          <div className="relative w-full pt-3 z-10">
            <div className="absolute -top-3 right-3 z-0 pointer-events-none">
              <span className="pricing-pro-tag inline-flex items-center px-2.5 pt-0.5 pb-4 rounded-t-[5px] text-[10px] sm:text-[11px] font-mono font-medium uppercase tracking-wider bg-white/10 [html[data-theme='light']_&]:bg-slate-100 border border-white/20 [html[data-theme='light']_&]:border-slate-300 text-white [html[data-theme='light']_&]:text-slate-800 whitespace-nowrap select-none">
                {isVi ? 'Khuyên dùng' : 'Recommended'}
              </span>
            </div>

            <button
              onClick={() => onOpenPaymentModal ? onOpenPaymentModal(billingCycle, 'pro') : onOpenTrialModal()}
              className="pricing-btn-pro relative z-10 w-full min-h-[44px] py-2.5 sm:py-3 px-4 rounded-full text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap shadow-none"
            >
              <span className="whitespace-nowrap">
                {isVi ? 'Nâng Cấp Pro (VietQR 24/7)' : 'Upgrade to Pro (VietQR)'}
              </span>
              <ArrowRight size={13} className="stroke-[2.5] shrink-0 text-black [html[data-theme='light']_&]:text-white" />
            </button>
          </div>
        </div>

        {/* COLUMN 3: AEVUM PIONEER (ULTRA) TIER */}
        <div className="pricing-card-enterprise relative z-10 p-5 sm:p-7 space-y-4 flex flex-col justify-between overflow-hidden rounded-2xl sm:rounded-3xl border border-amber-400/30 [html[data-theme='light']_&]:border-amber-500/40 [html[data-theme='light']_&]:bg-white [html[data-theme='light']_&]:shadow-lg lg:ml-[-14px] lg:my-2.5 lg:pl-9 bg-[#0A0B0F]">
          <div className="pointer-events-none absolute inset-0 overflow-hidden select-none z-0">
            <div className="pricing-card-gradient pricing-gradient-layer absolute inset-0" />
            <div
              className="absolute -top-20 left-1/2 -translate-x-1/2 w-[110%] h-[160px]"
              style={{
                background: 'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(245, 158, 11, 0.14) 0%, transparent 100%)',
                filter: 'blur(26px)',
              }}
            />
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-amber-400/50 to-transparent z-10" />
          </div>

          <div className="relative z-10">
            <div className="flex justify-between items-center gap-2 mb-1.5">
              <span className="text-[10.5px] sm:text-[11px] font-mono font-bold text-amber-300 [html[data-theme='light']_&]:text-amber-700 uppercase tracking-wider whitespace-nowrap truncate">
                {isVi ? 'ARCHITECT & LEAD' : 'ARCHITECTS'}
              </span>
              <span className="px-2 py-0.5 rounded-full border border-amber-400/35 [html[data-theme='light']_&]:border-amber-500/40 bg-amber-500/15 [html[data-theme='light']_&]:bg-amber-50 text-[10px] sm:text-[11px] font-mono text-amber-300 [html[data-theme='light']_&]:text-amber-800 font-bold tracking-wider shrink-0 uppercase whitespace-nowrap">
                ULTRA
              </span>
            </div>

            <h3 className="text-lg sm:text-xl font-bold text-white [html[data-theme='light']_&]:text-slate-900 font-display flex items-center gap-1.5 mb-1">
              <span>Aevum Pioneer</span>
              <Crown size={16} className="text-amber-400 [html[data-theme='light']_&]:text-amber-600 shrink-0" />
            </h3>

            <p className="text-[13px] sm:text-sm text-slate-300 [html[data-theme='light']_&]:text-slate-600 sm:min-h-[40px] leading-snug">
              {isVi
                ? 'Hội đồng 10 AI tự trị 24/7, tự học kỹ năng & xuất báo cáo.'
                : '10-Agent Swarm Council 24/7, skill learning & IEEE papers.'}
            </p>

            {/* Price (Launch Promo Discount Anchor) */}
            <div className="my-3.5 sm:my-4 flex flex-col justify-start">
              <div className="flex items-center gap-2 mb-0.5">
                <span className="text-xs font-mono text-slate-400 [html[data-theme='light']_&]:text-slate-500 line-through">
                  {billingCycle === 'monthly' ? '499.000 VNĐ' : '4.788.000 VNĐ'}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-amber-500/15 [html[data-theme='light']_&]:bg-amber-100 border border-amber-400/35 text-[10px] font-mono font-bold text-amber-300 [html[data-theme='light']_&]:text-amber-800 uppercase">
                  {billingCycle === 'monthly' ? (isVi ? 'Ưu đãi -20%' : 'Promo -20%') : (isVi ? 'Tiết kiệm ~1 triệu' : 'Save ~1M VND')}
                </span>
              </div>
              <div className="flex items-baseline gap-1.5 flex-nowrap">
                {billingCycle === 'monthly' ? (
                  <>
                    <span className="text-2xl sm:text-[26px] font-black text-white [html[data-theme='light']_&]:text-slate-900 font-mono tracking-tight whitespace-nowrap">
                      399.000 VNĐ
                    </span>
                    <span className="text-xs text-slate-300 [html[data-theme='light']_&]:text-slate-500 font-mono whitespace-nowrap">
                      {isVi ? '/ Tháng' : '/ Month'}
                    </span>
                  </>
                ) : (
                  <>
                    <span className="text-2xl sm:text-[26px] font-black text-white [html[data-theme='light']_&]:text-slate-900 font-mono tracking-tight whitespace-nowrap">
                      3.790.000 VNĐ
                    </span>
                    <span className="text-xs text-slate-300 [html[data-theme='light']_&]:text-slate-500 font-mono whitespace-nowrap">
                      {isVi ? '/ Năm' : '/ Year'}
                    </span>
                  </>
                )}
              </div>
              <div className="pricing-sub-enterprise pl-2 mt-1.5 py-0.5">
                <span className="text-[11px] font-mono font-medium text-amber-300/90 [html[data-theme='light']_&]:text-amber-700 block leading-snug">
                  {billingCycle === 'monthly'
                    ? (isVi ? '10 máy trạm • 10 Agent song song • BYOK' : '10 PCs • 10 Concurrent Agents • BYOK')
                    : (isVi ? '~315k/tháng • Huy hiệu Pioneer • 0đ phụ phí' : '~315k/mo • Pioneer Badge • Zero markup')}
                </span>
              </div>
            </div>

            {/* Pioneer Ultra Capabilities */}
            <div className="space-y-2 mb-2 sm:mb-4">
              <div className="text-[10.5px] font-mono font-medium tracking-wider text-amber-300/90 [html[data-theme='light']_&]:text-amber-700 uppercase">
                {isVi ? 'ĐẶC QUYỀN PIONEER ULTRA' : 'PIONEER EXCLUSIVES'}
              </div>
              <div className="space-y-1.5 text-[12.5px] sm:text-[13px] font-sans text-slate-200 [html[data-theme='light']_&]:text-slate-700 leading-snug">
                <p className="flex items-start gap-2">
                  <Check size={13} className="text-amber-400 [html[data-theme='light']_&]:text-amber-600 shrink-0 stroke-[2.5] mt-0.5" />
                  <span className="text-white [html[data-theme='light']_&]:text-slate-900 font-medium">{isVi ? 'Toàn bộ đặc quyền của Aevum Pro v2.0' : 'Everything included in Aevum Pro v2.0'}</span>
                </p>
                <p className="flex items-start gap-2">
                  <Check size={13} className="text-amber-400 [html[data-theme='light']_&]:text-amber-600 shrink-0 stroke-[2.5] mt-0.5" />
                  <span className="text-white [html[data-theme='light']_&]:text-slate-900 font-medium">{isVi ? 'Hội đồng 10 AI tự phản biện đa chiều' : '10-Agent Swarm Council & Debate'}</span>
                </p>
                <p className="flex items-start gap-2">
                  <Check size={13} className="text-amber-400 [html[data-theme='light']_&]:text-amber-600 shrink-0 stroke-[2.5] mt-0.5" />
                  <span>{isVi ? 'Nghiên cứu sâu 10 tầng & Xuất IEEE/ACM' : '10-Level RDD & IEEE Whitepapers'}</span>
                </p>
                <div className={expandedMobileTiers.pioneer ? 'space-y-1.5' : 'hidden sm:block sm:space-y-1.5'}>
                  <p className="flex items-start gap-2">
                    <Check size={13} className="text-amber-400 [html[data-theme='light']_&]:text-amber-600 shrink-0 stroke-[2.5] mt-0.5" />
                    <span>{isVi ? 'Tự động 24/7, đúc kết Skill & PiperNet' : '24/7 Cron, Skills & PiperNet IoA'}</span>
                  </p>
                  <p className="flex items-start gap-2">
                    <Check size={13} className="text-amber-400 [html[data-theme='light']_&]:text-amber-600 shrink-0 stroke-[2.5] mt-0.5" />
                    <span>{isVi ? 'Sở hữu vĩnh viễn Não Bộ 3D & Local DPO' : 'Permanent 3D Neural Lab & Local DPO'}</span>
                  </p>
                  <p className="flex items-start gap-2">
                    <Check size={13} className="text-amber-400 [html[data-theme='light']_&]:text-amber-600 shrink-0 stroke-[2.5] mt-0.5" />
                    <span>{isVi ? '10 máy trạm, Huy hiệu Pioneer & Cloud ưu tiên' : '10 PCs, Pioneer Badge & Priority Cloud'}</span>
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => toggleMobileTierFeatures('pioneer')}
                className="sm:hidden inline-flex items-center gap-1.5 text-[11px] font-mono text-amber-300/90 hover:text-amber-200 [html[data-theme='light']_&]:text-amber-700 [html[data-theme='light']_&]:hover:text-amber-900 pt-1 cursor-pointer"
              >
                <span>{expandedMobileTiers.pioneer ? (isVi ? 'Thu gọn' : 'Show less') : (isVi ? 'Xem thêm 3 đặc quyền' : '+3 more')}</span>
                <ChevronDown size={12} className={`transition-transform duration-200 ${expandedMobileTiers.pioneer ? 'rotate-180' : ''}`} />
              </button>
            </div>
          </div>

          <div className="relative z-10">
            <button
              onClick={() => onOpenPaymentModal ? onOpenPaymentModal(billingCycle, 'pioneer') : onOpenTrialModal()}
              className="w-full min-h-[44px] py-2.5 px-4 rounded-full font-mono text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap bg-amber-400 hover:bg-amber-300 text-black"
            >
              <span className="whitespace-nowrap">{isVi ? 'Mở Khóa Pioneer Ultra' : 'Unlock Pioneer Ultra'}</span>
              <ArrowRight size={13} className="shrink-0 stroke-[2.5]" />
            </button>
          </div>
        </div>
      </div>

      {/* ── 2.5. ENTERPRISE BESPOKE FULL-WIDTH STRIP (UNIFIED max-w-6xl) ── */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-5 sm:pb-6">
        <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-white/12 [html[data-theme='light']_&]:border-slate-200/90 bg-[#0C0E14] [html[data-theme='light']_&]:bg-white p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-6">
          <div className="space-y-1.5 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-mono font-bold text-slate-400 [html[data-theme='light']_&]:text-slate-500 uppercase tracking-widest">
                {isVi ? 'DOANH NGHIỆP & TỔ CHỨC' : 'ENTERPRISE & ORGANIZATIONS'}
              </span>
              <span className="px-2 py-0.5 rounded-full border border-white/15 [html[data-theme='light']_&]:border-slate-300 bg-white/[0.04] [html[data-theme='light']_&]:bg-slate-100 text-[10px] font-mono text-slate-300 [html[data-theme='light']_&]:text-slate-700 uppercase">
                {isVi ? 'AIR-GAPPED • PRIVATE VPC' : 'AIR-GAPPED • PRIVATE VPC'}
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white [html[data-theme='light']_&]:text-slate-900 font-display">
              Aevum Enterprise — {isVi ? 'Triển Khai Cô Lập Toàn Diện' : 'Sovereign Isolated Deployment'}
            </h3>
            <p className="text-[13px] sm:text-sm text-slate-300 [html[data-theme='light']_&]:text-slate-600 leading-snug sm:leading-relaxed">
              {isVi
                ? 'Toàn bộ đặc quyền Pioneer Ultra + On-Premise / Private VPC cô lập 100%, 20+ máy trạm, 32+ Agent song song, SSO/RBAC & SLA 99.99%.'
                : 'Everything in Pioneer Ultra + 100% Air-Gapped On-Premise / Private VPC, 20+ workstations, 32+ parallel agents, SSO/RBAC & 99.99% SLA.'}
            </p>
          </div>
          <div className="shrink-0">
            <a
              href="mailto:hainguyen011238@gmail.com?subject=Aevum%20OS%20Enterprise%20Deployment%20Inquiry"
              className="pricing-btn-enterprise min-h-[44px] py-2.5 sm:py-3 px-5 rounded-full font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <span>{isVi ? 'Liên Hệ Đội Ngũ Enterprise' : 'Contact Enterprise Team'}</span>
              <ArrowRight size={13} className="shrink-0" />
            </a>
          </div>
        </div>
      </div>

      {/* ── 3. FEATURE COMPARISON MATRIX TABLE (UNIFIED max-w-6xl) ── */}
      {showDetails ? (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-8 sm:pb-10 bg-[#0A0B0F] [html[data-theme='light']_&]:bg-[#F8FAFC]">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 rounded-2xl border border-white/10 [html[data-theme='light']_&]:border-slate-200 bg-[#0C0E14] [html[data-theme='light']_&]:bg-white p-5 sm:p-6">
              <div className="text-left">
                <span className="text-xs font-mono text-slate-300 [html[data-theme='light']_&]:text-slate-600 font-semibold tracking-widest uppercase">
                  {isVi ? 'MA TRẬN ĐỐI CHIẾU 4 HẠNG • SYSTEM CARD' : '4-TIER FEATURE MATRIX • SYSTEM CARD'}
                </span>
                <h2 className="text-lg sm:text-xl font-bold text-white [html[data-theme='light']_&]:text-slate-900 font-display mt-1">
                  {isVi ? 'So Sánh Chi Tiết Quyền Lợi Aevum OS v2.0' : 'Detailed Aevum OS v2.0 Entitlement Breakdown'}
                </h2>
              </div>

              <button
                type="button"
                aria-expanded={showMatrix}
                onClick={() => setShowMatrix((prev) => !prev)}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-full border border-white/15 [html[data-theme='light']_&]:border-slate-300 bg-white/[0.04] [html[data-theme='light']_&]:bg-slate-100 hover:bg-white/10 text-xs font-mono font-medium text-white [html[data-theme='light']_&]:text-slate-900 transition-colors cursor-pointer shrink-0"
              >
                <span>
                  {showMatrix
                    ? (isVi ? 'Thu gọn bảng so sánh' : 'Hide comparison table')
                    : (isVi ? 'Mở bảng so sánh 10 nhóm quyền lợi' : 'Expand 10-row feature matrix')}
                </span>
                <ChevronDown size={14} className={`transition-transform duration-200 ${showMatrix ? 'rotate-180 text-white [html[data-theme="light"]_&]:text-slate-900' : ''}`} />
              </button>
            </div>

            {showMatrix && (
              <div className="code-box mt-4 animate-in fade-in duration-200">
                <div className="code-header">
                  <span className="text-[11px] font-mono text-slate-400">AEVUM OS v2.0 ENTITLEMENTS</span>
                  <span className="text-[10px] text-slate-400 font-mono">ED25519 + MCP GUARD VERIFIED</span>
                </div>
                <div className="overflow-x-auto no-scrollbar">
                  <table className="w-full min-w-[640px] text-left text-xs font-mono text-slate-300">
                    <thead>
                      <tr className="border-b border-white/10 bg-white/[0.02] text-slate-400">
                        <th className="py-3 px-4">{isVi ? 'NĂNG LỰC HỆ THỐNG' : 'CAPABILITY'}</th>
                        <th className="py-3 px-4 text-center">COMMUNITY</th>
                        <th className="py-3 px-4 text-center text-white font-bold">PRO v2.0</th>
                        <th className="py-3 px-4 text-center text-amber-400 [html[data-theme='light']_&]:text-amber-700 font-bold">PIONEER ULTRA</th>
                        <th className="py-3 px-4 text-center text-white font-bold">ENTERPRISE</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      <tr>
                        <td className="py-3 px-4 font-sans font-medium text-white">{isVi ? 'Chi phí ưu đãi (Tháng / Năm)' : 'Launch Promo Pricing (Mo / Yr)'}</td>
                        <td className="py-3 px-4 text-center text-slate-400">{isVi ? '0 VNĐ / Trọn đời' : '0 VND / Forever'}</td>
                        <td className="py-3 px-4 text-center text-white font-medium">{isVi ? '199k / 1.890k (Gốc 249k)' : '199k / 1,890k (List 249k)'}</td>
                        <td className="py-3 px-4 text-center text-amber-300 [html[data-theme='light']_&]:text-amber-800 font-bold">{isVi ? '399k / 3.790k (Gốc 499k)' : '399k / 3,790k (List 499k)'}</td>
                        <td className="py-3 px-4 text-center text-slate-300">{isVi ? 'Tùy chỉnh' : 'Custom'}</td>
                      </tr>
                      <tr>
                        <td className="py-3 px-4 font-sans font-medium text-white">{isVi ? 'Số máy trạm (Ed25519 Roaming)' : 'Workstations (Ed25519)'}</td>
                        <td className="py-3 px-4 text-center">1 PC</td>
                        <td className="py-3 px-4 text-center text-white font-medium">5 PCs</td>
                        <td className="py-3 px-4 text-center text-amber-300 [html[data-theme='light']_&]:text-amber-800 font-bold">10 PCs</td>
                        <td className="py-3 px-4 text-center text-slate-300">20+ / Custom</td>
                      </tr>
                      <tr>
                        <td className="py-3 px-4 font-sans font-medium text-white">{isVi ? 'Biệt đội Đa Agent (Squad / Swarm)' : 'Concurrent AI Agents'}</td>
                        <td className="py-3 px-4 text-center text-slate-400">1 Agent</td>
                        <td className="py-3 px-4 text-center text-white font-medium">6 Agents</td>
                        <td className="py-3 px-4 text-center text-amber-300 [html[data-theme='light']_&]:text-amber-800 font-bold">10 Agents (Swarm Council)</td>
                        <td className="py-3 px-4 text-center text-white font-medium">32+ Parallel</td>
                      </tr>
                      <tr>
                        <td className="py-3 px-4 font-sans font-medium text-white">{isVi ? 'Live Voice ↔ Coding Space Cộng Sinh' : 'Symbiotic Live Voice ↔ Coding'}</td>
                        <td className="py-3 px-4 text-center text-slate-500">—</td>
                        <td className="py-3 px-4 text-center text-white font-medium">{isVi ? '✓ Talk+Paste, ASCP v1, HITL' : '✓ Talk+Paste, ASCP v1, HITL'}</td>
                        <td className="py-3 px-4 text-center text-amber-300 [html[data-theme='light']_&]:text-amber-800 font-bold">{isVi ? '✓ Toàn quyền ưu tiên' : '✓ Full Priority'}</td>
                        <td className="py-3 px-4 text-center text-white font-medium">✓ Custom Voice</td>
                      </tr>
                      <tr>
                        <td className="py-3 px-4 font-sans font-medium text-white">{isVi ? 'Super-Harness AST/LSP & CoW Sandbox' : 'Super-Harness & 0ms CoW Sandbox'}</td>
                        <td className="py-3 px-4 text-center text-slate-500">—</td>
                        <td className="py-3 px-4 text-center text-white font-medium">✓ 0ms Rollback</td>
                        <td className="py-3 px-4 text-center text-amber-300 [html[data-theme='light']_&]:text-amber-800 font-bold">✓ 0ms Rollback</td>
                        <td className="py-3 px-4 text-center text-white font-medium">✓ Isolated Enclave</td>
                      </tr>
                      <tr>
                        <td className="py-3 px-4 font-sans font-medium text-white">{isVi ? 'Đa động cơ CLI & BYOK (0đ phụ phí Token)' : 'Multi-CLI & Unlimited BYOK (0% Markup)'}</td>
                        <td className="py-3 px-4 text-center text-slate-400">BYOK Single</td>
                        <td className="py-3 px-4 text-center text-white font-medium">✓ Antigravity, Claude, Codex, Cursor</td>
                        <td className="py-3 px-4 text-center text-amber-300 [html[data-theme='light']_&]:text-amber-800 font-bold">{isVi ? '✓ Toàn hệ Multi-CLI • Tiết kiệm 85% Token' : '✓ Full Multi-CLI • Save 85% Tokens'}</td>
                        <td className="py-3 px-4 text-center text-white font-medium">✓ Private LLM VPC</td>
                      </tr>
                      <tr>
                        <td className="py-3 px-4 font-sans font-medium text-white">{isVi ? 'CoResearch Cockpit & Độ sâu RDD' : 'CoResearch & RDD Depth'}</td>
                        <td className="py-3 px-4 text-center text-slate-400">{isVi ? 'Cơ bản (1 tầng)' : 'Depth 1'}</td>
                        <td className="py-3 px-4 text-center text-white font-medium">{isVi ? '✓ 5 tầng + Promote Plan' : '✓ Depth 5 + Promote Plan'}</td>
                        <td className="py-3 px-4 text-center text-amber-300 [html[data-theme='light']_&]:text-amber-800 font-bold">{isVi ? '✓ 10 tầng + IEEE Whitepaper' : '✓ Depth 10 + IEEE Whitepaper'}</td>
                        <td className="py-3 px-4 text-center text-white font-medium">✓ Depth 25+</td>
                      </tr>
                      <tr>
                        <td className="py-3 px-4 font-sans font-medium text-white">{isVi ? 'Generative UI 120Hz & Browser Card' : '120Hz Generative UI & Browser Ops'}</td>
                        <td className="py-3 px-4 text-center text-slate-500">—</td>
                        <td className="py-3 px-4 text-center text-white font-medium">✓</td>
                        <td className="py-3 px-4 text-center text-amber-300 [html[data-theme='light']_&]:text-amber-800 font-bold">✓</td>
                        <td className="py-3 px-4 text-center text-white font-medium">✓</td>
                      </tr>
                      <tr>
                        <td className="py-3 px-4 font-sans font-medium text-white">{isVi ? 'Automation 24/7, Skill Distill & PiperNet' : '24/7 Cron, Skill Distill & PiperNet'}</td>
                        <td className="py-3 px-4 text-center text-slate-500">—</td>
                        <td className="py-3 px-4 text-center text-slate-500">—</td>
                        <td className="py-3 px-4 text-center text-amber-300 [html[data-theme='light']_&]:text-amber-800 font-bold">{isVi ? '✓ Toàn quyền tự trị' : '✓ Full Autonomy'}</td>
                        <td className="py-3 px-4 text-center text-white font-medium">✓ Private Mesh</td>
                      </tr>
                      <tr>
                        <td className="py-3 px-4 font-sans font-medium text-white">{isVi ? 'Phòng Lab Não Bộ 3D & Huấn luyện Agent (DPO)' : '3D Neural Brain Lab & Agent Training (DPO)'}</td>
                        <td className="py-3 px-4 text-center text-slate-500">—</td>
                        <td className="py-3 px-4 text-center text-emerald-300 [html[data-theme='light']_&]:text-emerald-700 font-medium">{isVi ? '✦ Beta Preview (Ưu đãi tạm thời)' : '✦ Beta Preview (Limited Perk)'}</td>
                        <td className="py-3 px-4 text-center text-amber-300 [html[data-theme='light']_&]:text-amber-800 font-bold">{isVi ? '✓ Sở hữu vĩnh viễn + Pioneer Badge' : '✓ Permanent + Pioneer Badge'}</td>
                        <td className="py-3 px-4 text-center text-white font-medium">✓ Dedicated Cluster</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="py-14 text-center bg-[#0A0B0F] [html[data-theme='light']_&]:bg-[#F8FAFC]">
          <Button
            onClick={() => {
              if (onNavigate) {
                onNavigate('pricing');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            variant="secondary"
            arrow
          >
            {isVi ? 'Xem So Sánh Tính Năng Chi Tiết & FAQ' : 'Compare Detailed Features & FAQs'}
          </Button>
        </div>
      )}

      {/* ── 4. FAQS ACCORDION DROPDOWN (UNIFIED max-w-6xl RAIL) ── */}
      {showDetails && (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-2 pb-12 sm:pb-16 bg-[#0A0B0F] [html[data-theme='light']_&]:bg-[#F8FAFC]">
          <div>
            <div className="text-left mb-5 sm:mb-6">
              <span className="text-[11px] sm:text-xs font-mono text-slate-300 [html[data-theme='light']_&]:text-slate-600 font-semibold tracking-widest uppercase block">
                {isVi ? 'HỎI ĐÁP & HỖ TRỢ' : 'FAQS & KNOWLEDGE'}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white [html[data-theme='light']_&]:text-slate-900 font-display mt-1">
                {isVi ? 'Câu Hỏi Thường Gặp' : 'Frequently Asked Questions'}
              </h3>
            </div>

            <div className="pricing-faq-container rounded-2xl border border-white/10 [html[data-theme='light']_&]:border-slate-200 bg-[#080812] [html[data-theme='light']_&]:bg-white divide-y divide-white/5 [html[data-theme='light']_&]:divide-slate-200 overflow-hidden">
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={idx} className="transition-colors">
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full min-h-[48px] p-4 sm:p-5 text-left flex items-center justify-between gap-3 sm:gap-4 transition-colors cursor-pointer hover:bg-white/[0.02] [html[data-theme='light']_&]:hover:bg-slate-50"
                    >
                      <div className="flex items-start sm:items-center gap-3 sm:gap-4">
                        <span className="text-[11px] sm:text-xs font-mono font-bold text-white [html[data-theme='light']_&]:text-slate-900 shrink-0 pt-0.5 sm:pt-0">
                          0{idx + 1}
                        </span>
                        <h4 className="text-sm sm:text-base font-semibold text-white [html[data-theme='light']_&]:text-slate-900 font-sans tracking-tight leading-snug">
                          {faq.q}
                        </h4>
                      </div>
                      <ChevronDown
                        size={16}
                        className={`text-slate-400 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-white [html[data-theme="light"]_&]:text-slate-900' : ''
                          }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-0.5 text-[13px] sm:text-sm text-slate-300 [html[data-theme='light']_&]:text-slate-600 leading-relaxed font-sans pl-10 sm:pl-12 animate-in fade-in duration-200">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Pricing;
