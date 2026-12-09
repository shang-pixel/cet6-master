import React, { useEffect, useRef } from 'react';
import { Home, BookOpen, Headphones, Languages, FileText } from 'lucide-react';
import { attachLiquidGlass } from '../utils/liquidGlass';
import type { TabId } from '../types';

interface LiquidGlassDockProps {
  activeTab: TabId;
  onSelect: (tab: TabId) => void;
}

const NAV_ITEMS = [
  { id: 'home' as const, label: '今日', Icon: Home },
  { id: 'vocab' as const, label: '词库', Icon: BookOpen },
  { id: 'listening' as const, label: '听力', Icon: Headphones },
  { id: 'translation' as const, label: '翻译', Icon: Languages },
  { id: 'essay' as const, label: '写作', Icon: FileText },
];

export const LiquidGlassDock: React.FC<LiquidGlassDockProps> = ({ activeTab, onSelect }) => {
  const dockRef = useRef<HTMLElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!dockRef.current) return;
    // Real Chromium SVG rim refraction + faint prism fringe right on the floating iOS 26 pill dock
    const glass = attachLiquidGlass(dockRef.current, {
      scale: -94,
      chroma: 6,
      border: 0.14,
      mapBlur: 10,
      blur: 7,
      saturate: 1.9,
      radius: 28,
      fallbackBlur: 22,
    });
    return () => {
      glass?.destroy();
    };
  }, []);

  const handleMove = (clientX: number, clientY: number) => {
    if (!dockRef.current || !sheenRef.current) return;
    const rect = dockRef.current.getBoundingClientRect();
    const gx = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    const gy = Math.max(0, Math.min(100, ((clientY - rect.top) / rect.height) * 100));
    sheenRef.current.style.setProperty('--gx', `${gx.toFixed(1)}%`);
    sheenRef.current.style.setProperty('--gy', `${gy.toFixed(1)}%`);
    sheenRef.current.style.opacity = '0.9';
  };

  const handleLeave = () => {
    if (sheenRef.current) sheenRef.current.style.opacity = '0';
  };

  const activeIdx = Math.max(
    0,
    NAV_ITEMS.findIndex((item) => item.id === activeTab)
  );

  return (
    <div className="pointer-events-none fixed bottom-0 z-30 w-full max-w-[460px] safe-bottom px-3 pb-2.5">
      <nav
        ref={dockRef}
        aria-label="主导航"
        onPointerMove={(e) => handleMove(e.clientX, e.clientY)}
        onPointerLeave={handleLeave}
        onTouchMove={(e) => {
          const t = e.touches[0];
          if (t) handleMove(t.clientX, t.clientY);
        }}
        onTouchEnd={handleLeave}
        className="pointer-events-auto lg-dock relative overflow-hidden rounded-[28px] px-1.5 py-1.5"
      >
        {/* Subtle touch-following glass glint on the dock */}
        <div
          ref={sheenRef}
          aria-hidden="true"
          className="lg-radial-sheen pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300"
        />

        {/* Animated sliding glass pill behind the active tab */}
        <div className="relative grid grid-cols-5 gap-0.5">
          <div
            aria-hidden="true"
            style={{
              width: '20%',
              transform: `translateX(${activeIdx * 100}%)`,
              transition: 'transform 0.36s cubic-bezier(0.22, 1.22, 0.36, 1)',
            }}
            className="pointer-events-none absolute inset-y-0 left-0 rounded-[21px] bg-[#007AFF]/14 dark:bg-[#0A84FF]/26 shadow-[inset_0_1px_1px_rgba(255,255,255,0.65),0_2px_10px_rgba(0,122,255,0.14)] dark:shadow-[inset_0_1px_1px_rgba(255,255,255,0.22),0_2px_12px_rgba(10,132,255,0.26)]"
          />

          {NAV_ITEMS.map(({ id, label, Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onSelect(id)}
                className={`relative z-10 flex flex-col items-center justify-center gap-0.5 rounded-[21px] py-1.5 transition-transform duration-150 active:scale-92 ${
                  active
                    ? 'text-[#007AFF] dark:text-[#78C2FF]'
                    : 'text-slate-600/90 dark:text-slate-300/80'
                }`}
              >
                <Icon className="h-[19px] w-[19px]" strokeWidth={active ? 2.35 : 1.9} />
                <span
                  className={`text-[10.5px] leading-none ${active ? 'font-bold' : 'font-medium'}`}
                >
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};
