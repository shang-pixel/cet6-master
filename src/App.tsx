import React, { useEffect, useState } from 'react';
import { Settings, Moon, Sun } from 'lucide-react';
import { AppProvider, useApp } from './context/AppContext';
import { HomeView } from './components/HomeView';
import { VocabView } from './components/VocabView';
import { ListeningView } from './components/ListeningView';
import { TranslationView } from './components/TranslationView';
import { EssayView } from './components/EssayView';
import { SettingsModal } from './components/SettingsModal';
import { LiquidGlassDock } from './components/LiquidGlassDock';
import type { TabId } from './types';

const TAB_META: Record<TabId, { title: string; subtitle: string }> = {
  home: { title: '六级通', subtitle: 'CET-6 离线备考 · Liquid Glass' },
  vocab: { title: '高频词库', subtitle: '520+ 真题词 · 3D 液态玻璃闪卡' },
  listening: { title: '精听跟读', subtitle: '60 高频短语 · 10 篇听写演练' },
  translation: { title: '翻译模拟', subtitle: '100 热词 · 24 单句 · 8 篇计时考场' },
  essay: { title: '押题写作', subtitle: '12 篇范文挖空 · 30 条万能模板' },
};

const MainShell: React.FC = () => {
  const { store, updateSettings, stopSpeak } = useApp();
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [navHint, setNavHint] = useState<string | undefined>(undefined);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavigate = (tab: TabId, subHint?: string) => {
    stopSpeak();
    setActiveTab(tab);
    setNavHint(subHint);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const meta = TAB_META[activeTab];

  return (
    <div className="min-h-screen bg-[#DCE3F0] dark:bg-[#03050A] flex justify-center">
      {/* Mobile-first Apple Liquid Glass Container */}
      <div className="relative flex min-h-screen w-full max-w-[460px] flex-col lg-canvas text-[#1C1C1E] dark:text-[#F2F2F7] shadow-2xl shadow-slate-900/15 dark:shadow-black/60 overflow-x-clip">
        {/* Ambient refractive light orbs behind all glass surfaces */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-y-0 left-1/2 z-0 w-full max-w-[460px] -translate-x-1/2 overflow-hidden"
        >
          <div className="absolute -top-16 -left-16 h-64 w-64 rounded-full bg-[#38BDF8]/24 dark:bg-[#0A84FF]/24 blur-3xl" />
          <div className="absolute top-52 -right-20 h-72 w-72 rounded-full bg-[#818CF8]/22 dark:bg-[#5E5CE6]/22 blur-3xl" />
          <div className="absolute bottom-24 -left-16 h-64 w-64 rounded-full bg-[#34C759]/16 dark:bg-[#30D158]/14 blur-3xl" />
          <div className="absolute bottom-8 right-4 h-52 w-52 rounded-full bg-[#FF9500]/16 dark:bg-[#FF9F0A]/14 blur-3xl" />
        </div>

        {/* Apple Frosted Translucent Collapsing Header */}
        <header
          className={`sticky top-0 z-30 safe-top apple-glass px-4 transition-all duration-200 ${
            scrolled
              ? 'pb-2.5 border-b border-black/[0.06] dark:border-white/[0.09]'
              : 'pb-2 border-b border-transparent'
          }`}
        >
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <h1
                className={`font-extrabold tracking-[-0.025em] transition-all duration-200 truncate ${
                  scrolled ? 'text-[17px] leading-tight' : 'text-[26px] leading-tight'
                }`}
              >
                {meta.title}
              </h1>
              {!scrolled && (
                <p className="mt-0.5 text-[11.5px] font-medium text-slate-500 dark:text-slate-400 truncate">
                  {meta.subtitle}
                </p>
              )}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => updateSettings({ darkMode: !store.settings.darkMode })}
                aria-label="切换深浅外观"
                className="lg-pill flex h-9 w-9 items-center justify-center rounded-full text-slate-700 dark:text-slate-200 outline-none focus-visible:ring-2 focus-visible:ring-[#007AFF]/40 active:scale-95"
              >
                {store.settings.darkMode ? (
                  <Sun className="h-4 w-4 text-[#FF9F0A]" />
                ) : (
                  <Moon className="h-4 w-4" />
                )}
              </button>
              <button
                type="button"
                onClick={() => setSettingsOpen(true)}
                aria-label="打开偏好设置"
                className="lg-pill flex h-9 w-9 items-center justify-center rounded-full text-slate-700 dark:text-slate-200 outline-none focus-visible:ring-2 focus-visible:ring-[#007AFF]/40 active:scale-95"
              >
                <Settings className="h-4 w-4" />
              </button>
            </div>
          </div>
        </header>

        {/* Scrollable Content Body */}
        <main className="relative z-10 flex-1 px-4 pt-3 pb-32">
          {activeTab === 'home' && <HomeView onNavigate={handleNavigate} />}
          {activeTab === 'vocab' && <VocabView initialSubTab={navHint} />}
          {activeTab === 'listening' && <ListeningView />}
          {activeTab === 'translation' && <TranslationView initialSubTab={navHint} />}
          {activeTab === 'essay' && <EssayView initialSubTab={navHint} />}
        </main>

        {/* Real SVG-Refracting Liquid Glass Floating 5-Tab Pill Dock */}
        <LiquidGlassDock activeTab={activeTab} onSelect={handleNavigate} />

        <SettingsModal open={settingsOpen} onClose={() => setSettingsOpen(false)} />
      </div>
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <MainShell />
    </AppProvider>
  );
}

export default App;
