import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Search,
  X,
  Terminal,
  Cpu,
  BookOpen,
  Layers,
  ArrowRight,
  ShieldCheck,
  Zap,
  Sparkles,
  Command,
  Compass
} from 'lucide-react';
import { docsData } from '../data/docsData';
import { curriculumModules } from '../data/learningCurriculum';
import { translations } from '../data/translations';

export const SearchModal = ({ isOpen, onClose, onNavigate, activeLang }) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);
  const t = translations[activeLang] || translations.en;
  const isVi = activeLang === 'vi';

  // Build comprehensive searchable dataset indexing pages, architecture, and all 15 Docs + H2 headings
  const searchItems = useMemo(() => {
    const items = [
      // Pages
      {
        id: 'page-home',
        title: isVi ? 'Trang chủ Aevum OS' : 'Aevum OS Home',
        category: isVi ? 'Trang' : 'Pages',
        icon: Layers,
        action: () => { onNavigate('landing'); onClose(); }
      },
      {
        id: 'page-docs',
        title: isVi ? 'Tài liệu Kỹ thuật (Docs)' : 'Technical Documentation',
        category: isVi ? 'Trang' : 'Pages',
        icon: BookOpen,
        action: () => { onNavigate('docs', 'gioi-thieu'); onClose(); }
      },
      {
        id: 'page-pricing',
        title: isVi ? 'Bảng Giá & Gói Thành Viên' : 'Pricing & Plans',
        category: isVi ? 'Trang' : 'Pages',
        icon: Sparkles,
        action: () => { onNavigate('pricing'); onClose(); }
      },
      {
        id: 'page-about',
        title: isVi ? 'Giới thiệu & Câu chuyện Sản phẩm' : 'About & Product Story',
        category: isVi ? 'Trang' : 'Pages',
        icon: Cpu,
        action: () => { onNavigate('about'); onClose(); }
      },
      {
        id: 'page-changelog',
        title: isVi ? 'Nhật ký Cập nhật (Changelog)' : 'Product Changelog',
        category: isVi ? 'Trang' : 'Pages',
        icon: Layers,
        action: () => { onNavigate('changelog'); onClose(); }
      },
      {
        id: 'page-discussions',
        title: isVi ? 'Cộng đồng Thảo luận (Discussions)' : 'Community Discussions',
        category: isVi ? 'Trang' : 'Pages',
        icon: BookOpen,
        action: () => { onNavigate('discussions'); onClose(); }
      },
      {
        id: 'page-explore',
        title: isVi ? 'Khám phá Kỉ nguyên AI (Học viện Tri thức)' : 'Explore AI Era (Academy)',
        category: isVi ? 'Trang' : 'Pages',
        icon: Compass,
        action: () => { onNavigate('explore'); onClose(); }
      },

      // Subsystems & Architecture Anchors
      {
        id: 'sub-kernel',
        title: isVi ? 'Nhân OS Độc lập & Daemon Server' : 'Standalone OS Kernel & Daemon Process',
        category: isVi ? 'Kiến trúc' : 'Architecture',
        icon: Terminal,
        action: () => { jumpToAnchor('breakthroughs'); }
      },
      {
        id: 'sub-handshake',
        title: isVi ? 'Nghi thức Bắt tay (Handshake Ritual & Soul Sync)' : 'Handshake Ritual & Soul Sync Protocol',
        category: isVi ? 'Kiến trúc' : 'Architecture',
        icon: ShieldCheck,
        action: () => { onNavigate('docs', 'handshake-ritual'); onClose(); }
      },
      {
        id: 'sub-ddd',
        title: isVi ? 'Bộ não Ngoại vi hướng Tên miền (DDD Brain)' : 'Domain-Driven External Brain (DDD)',
        category: isVi ? 'Kiến trúc' : 'Architecture',
        icon: Layers,
        action: () => { jumpToAnchor('breakthroughs'); }
      },
      {
        id: 'sub-squad',
        title: isVi ? 'Điều phối Biệt đội Agent Tự trị (Squad OS)' : 'Autonomous Multi-Agent Squad Orchestration',
        category: isVi ? 'Kiến trúc' : 'Architecture',
        icon: Zap,
        action: () => { onNavigate('docs', 'persona-system'); onClose(); }
      },
      {
        id: 'sub-pipernet',
        title: isVi ? 'Mạng lưới Trí tuệ Tập thể P2P (PiperNet IoA)' : 'Decentralized Collective Wisdom Mesh (PiperNet)',
        category: isVi ? 'Kiến trúc' : 'Architecture',
        icon: Cpu,
        action: () => { onNavigate('docs', 'pipernet-mesh'); onClose(); }
      },

      // CLI Commands Reference
      {
        id: 'cli-help',
        title: 'aevum --help / aevum -h — Hướng dẫn lệnh CLI',
        category: 'CLI Commands',
        icon: Terminal,
        action: () => { onNavigate('docs', 'cli-terminal', '1-aevum---help--aevum--h--huong-dan-su-dung'); onClose(); }
      },
      {
        id: 'cli-init',
        title: 'aevum init [dir] — Khởi tạo Không gian Làm việc Aevum',
        category: 'CLI Commands',
        icon: Terminal,
        action: () => { onNavigate('docs', 'cli-terminal', '4-aevum-init-dir--khoi-tao-khong-gian-lam-viec-moi'); onClose(); }
      },
      {
        id: 'cli-status',
        title: 'aevum status — Giám sát Tiến trình Fastify Daemon',
        category: 'CLI Commands',
        icon: Terminal,
        action: () => { onNavigate('docs', 'cli-terminal', '3-aevum-status--giam-sat-tien-trinh-daemon'); onClose(); }
      },
      {
        id: 'cli-gui',
        title: 'aevum gui — Khởi chạy Desktop Control Center',
        category: 'CLI Commands',
        icon: Terminal,
        action: () => { onNavigate('docs', 'cli-terminal', '5-aevum-gui--khoi-chay-giao-dien-do-hoa-desktop'); onClose(); }
      },
      {
        id: 'cli-daemon',
        title: 'aevum -t sse -p 3344 — Khởi chạy Máy chủ MCP Daemon',
        category: 'CLI Commands',
        icon: Terminal,
        action: () => { onNavigate('docs', 'cli-terminal', '6-khoi-chay-daemon-may-chu-mcp-daemon-mode'); onClose(); }
      },

      // Core MCP Tools
      {
        id: 'mcp-ack',
        title: 'aevum_submit_ack — Handshake Token Verification',
        category: 'MCP Tools',
        icon: Terminal,
        action: () => { onNavigate('docs', 'handshake-ritual', '2-bat-tay-xac-thuc-the-acknowledgment'); onClose(); }
      },
      {
        id: 'mcp-memory',
        title: 'aevum_manage_memory — STM/LTM, Spiking Recall & Neurotransmitters',
        category: 'MCP Tools',
        icon: Terminal,
        action: () => { onNavigate('docs', 'cognitive-dual-memory'); onClose(); }
      },
      {
        id: 'mcp-domain',
        title: 'aevum_create_domain — Create DDD Architectural Domain',
        category: 'MCP Tools',
        icon: Terminal,
        action: () => { onNavigate('docs', 'mcp-tools-reference'); onClose(); }
      },
      {
        id: 'mcp-plan',
        title: 'aevum_create_plan — Generate Domain Execution Plan',
        category: 'MCP Tools',
        icon: Terminal,
        action: () => { onNavigate('docs', 'plan-lifecycle'); onClose(); }
      },
      {
        id: 'mcp-handoff',
        title: 'aevum_squad_handoff — Transfer Task Between Personas',
        category: 'MCP Tools',
        icon: Terminal,
        action: () => { onNavigate('docs', 'persona-system', '3-chuyen-giao-ke-hoach-biet-doi-squad-handoff'); onClose(); }
      },
      {
        id: 'mcp-distill',
        title: 'aevum_distill_skill — Distill Execution SOP into Skill',
        category: 'MCP Tools',
        icon: Terminal,
        action: () => { onNavigate('docs', 'skill-system', '2-tu-dong-chung-cat-ky-nang-skill-distillation'); onClose(); }
      },
      {
        id: 'mcp-research',
        title: 'aevum_deep_research — Autonomous Research Engine (1-5 depth)',
        category: 'MCP Tools',
        icon: Terminal,
        action: () => { onNavigate('docs', 'deep-research-engine'); onClose(); }
      }
    ];

    // Dynamically index all 15 Docs + H2 subheadings from docsData
    docsData.forEach((doc) => {
      // Add root doc entry
      items.push({
        id: `doc-${doc.id}`,
        title: doc.title,
        category: `${isVi ? 'Tài liệu' : 'Docs'} • ${doc.category}`,
        icon: BookOpen,
        docId: doc.id,
        contentSnippet: doc.content.substring(0, 140),
        action: () => {
          onNavigate('docs', doc.id);
          onClose();
        }
      });

      // Add H2 subheadings in this doc
      const lines = doc.content.split('\n');
      lines.forEach((line) => {
        if (line.startsWith('## ')) {
          const headingText = line.substring(3).trim();
          const headingId = headingText
            .toLowerCase()
            .replace(/[^\w\u00C0-\u1EF9\s-]/g, '')
            .replace(/\s+/g, '-');

          items.push({
            id: `doc-${doc.id}-${headingId}`,
            title: `${headingText} — ${doc.title}`,
            category: `${doc.category} • ${doc.title}`,
            icon: Terminal,
            docId: doc.id,
            headingId: headingId,
            action: () => {
              onNavigate('docs', doc.id, headingId);
              onClose();
            }
          });
        }
      });
    });

    // Dynamically index all lessons from curriculumModules
    curriculumModules.forEach((mod) => {
      mod.lessons.forEach((lesson) => {
        items.push({
          id: `lesson-${lesson.id}`,
          title: lesson.title,
          category: isVi ? `Học viện • ${mod.categoryName || mod.title}` : `Academy • ${mod.title}`,
          icon: Compass,
          contentSnippet: lesson.summary,
          action: () => {
            onNavigate('explore', lesson.id);
            onClose();
          }
        });
      });
    });

    return items;
  }, [isVi, onNavigate, onClose]);

  const jumpToAnchor = (targetId) => {
    onNavigate('landing');
    onClose();
    setTimeout(() => {
      const el = document.getElementById(targetId);
      if (el) {
        if (window.lenis) {
          window.lenis.scrollTo(el, { offset: -80, duration: 1.2 });
        } else {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }, 150);
  };

  // Filter items based on user query
  const filteredItems = useMemo(() => {
    if (!query.trim()) return searchItems.slice(0, 12);
    const qLower = query.toLowerCase();
    return searchItems.filter(
      (item) =>
        item.title.toLowerCase().includes(qLower) ||
        item.category.toLowerCase().includes(qLower) ||
        (item.contentSnippet && item.contentSnippet.toLowerCase().includes(qLower))
    );
  }, [searchItems, query]);

  // Auto focus input when modal opens
  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  // Keyboard navigation listener (Arrow Up/Down, Enter, Esc)
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev < filteredItems.length - 1 ? prev + 1 : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev > 0 ? prev - 1 : filteredItems.length - 1));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredItems[selectedIndex]) {
          filteredItems[selectedIndex].action();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filteredItems, selectedIndex]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/75 backdrop-blur-md animate-fadeIn">
      {/* Backdrop overlay click to close */}
      <div className="fixed inset-0" onClick={onClose} />

      {/* Main Command Palette Dialog (Monochrome Obsidian Surface) */}
      <div className="relative w-full max-w-2xl bg-[#07090D]/95 [html[data-theme='light']_&]:bg-white border border-white/15 [html[data-theme='light']_&]:border-slate-200 rounded-2xl overflow-hidden z-10 font-sans shadow-2xl">
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-white/10 [html[data-theme='light']_&]:border-slate-200 bg-white/[0.02] [html[data-theme='light']_&]:bg-slate-50/70">
          <Search size={18} className="text-white [html[data-theme='light']_&]:text-slate-900 shrink-0 mr-3" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder={
              isVi
                ? 'Tìm kiếm tài liệu, câu lệnh CLI (aevum status, init...), công cụ MCP...'
                : 'Search docs, CLI commands (aevum init, status...), MCP tools...'
            }
            className="w-full bg-transparent text-white [html[data-theme='light']_&]:text-slate-900 placeholder-slate-400 text-sm sm:text-base font-medium focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-slate-400 hover:text-white [html[data-theme='light']_&]:hover:text-slate-900 mr-1.5 min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg cursor-pointer"
              aria-label="Xóa nội dung tìm kiếm"
            >
              <X size={16} />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="sm:hidden min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg text-slate-400 hover:text-white [html[data-theme='light']_&]:text-slate-600 [html[data-theme='light']_&]:hover:text-slate-900 cursor-pointer shrink-0"
            aria-label={isVi ? 'Đóng tìm kiếm' : 'Close search'}
          >
            <X size={18} />
          </button>
          <kbd className="hidden sm:inline-block text-xs font-mono bg-white/5 [html[data-theme='light']_&]:bg-slate-200/70 px-2 py-1 rounded text-slate-300 [html[data-theme='light']_&]:text-slate-700 border border-white/10 [html[data-theme='light']_&]:border-slate-300">
            ESC
          </kbd>
        </div>

        {/* Results List */}
        <div className="max-h-[65dvh] sm:max-h-96 overflow-y-auto overscroll-contain p-2 space-y-1 scrollbar-thin">
          {filteredItems.length > 0 ? (
            filteredItems.map((item, idx) => {
              const isSelected = idx === selectedIndex;
              const IconComp = item.icon || Terminal;

              return (
                <div
                  key={item.id}
                  onClick={() => item.action()}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`flex items-center justify-between px-3.5 py-3 min-h-[44px] rounded-xl text-sm cursor-pointer border transition-colors duration-150 ${
                    isSelected
                      ? 'bg-white/[0.08] text-white border-white/25 [html[data-theme="light"]_&]:bg-slate-100 [html[data-theme="light"]_&]:text-slate-950 [html[data-theme="light"]_&]:border-slate-300'
                      : 'text-slate-300 [html[data-theme="light"]_&]:text-slate-700 border-transparent hover:bg-white/[0.03] [html[data-theme="light"]_&]:hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <IconComp
                      size={15}
                      className={isSelected ? 'text-white [html[data-theme="light"]_&]:text-slate-900 shrink-0' : 'text-slate-400 shrink-0'}
                    />
                    <span className="font-medium truncate">{item.title}</span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0 ml-3">
                    <span className="text-[11px] sm:text-xs font-mono px-2 sm:px-2.5 py-0.5 rounded-full bg-white/[0.04] [html[data-theme='light']_&]:bg-slate-200/70 text-slate-300 [html[data-theme='light']_&]:text-slate-700 border border-white/10 [html[data-theme='light']_&]:border-slate-300 max-w-[115px] sm:max-w-none truncate">
                      {item.category}
                    </span>
                    {isSelected && <ArrowRight size={14} className="hidden sm:inline text-white [html[data-theme='light']_&]:text-slate-900" />}
                  </div>
                </div>
              );
            })
          ) : (
            <div className="p-8 text-center text-slate-400 text-sm font-mono">
              {isVi ? 'Không tìm thấy kết quả phù hợp' : 'No matching results found'}
            </div>
          )}
        </div>

        {/* Command Palette Footer Hints */}
        <div className="px-4 py-2.5 bg-white/[0.015] [html[data-theme='light']_&]:bg-slate-50 border-t border-white/5 [html[data-theme='light']_&]:border-slate-200 flex items-center justify-between text-xs font-mono text-slate-400 [html[data-theme='light']_&]:text-slate-600">
          <div className="flex items-center gap-3">
            <span>
              <kbd className="bg-white/5 [html[data-theme='light']_&]:bg-slate-200 px-1.5 py-0.5 rounded border border-white/10 [html[data-theme='light']_&]:border-slate-300">↑↓</kbd>{' '}
              {isVi ? 'chọn' : 'navigate'}
            </span>
            <span>
              <kbd className="bg-white/5 [html[data-theme='light']_&]:bg-slate-200 px-1.5 py-0.5 rounded border border-white/10 [html[data-theme='light']_&]:border-slate-300">↵</kbd>{' '}
              {isVi ? 'mở' : 'select'}
            </span>
          </div>
          <span className="text-xs text-slate-400 [html[data-theme='light']_&]:text-slate-500">Aevum OS Search</span>
        </div>
      </div>
    </div>
  );
};

export default SearchModal;
