import React, { useEffect, useState } from 'react';
import {
  Home,
  BookOpen,
  Headphones,
  Languages,
  FileText,
  Settings,
  Moon,
  Sun,
} from 'lucide-react';
import { AppProvider, useApp } from './context/AppContext';
import { HomeView } from './components/HomeView';
import { VocabView } from './components/VocabView';
import { ListeningView } from './components/ListeningView';
import { TranslationView } from './components/TranslationView';
import { EssayView } from './components/EssayView';
import { SettingsModal } from './components/SettingsModal';
import type { TabId } from './types';

const TAB_META: Record<TabId, { title: string; subtitle: string }> = {
  home: { title: '六级通', subtitle: 'CET-6 离线备考助手' },
  vocab: { title: '高频词库', subtitle: '520+ 真题词 · 支持自定义导入' },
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
    <div className="min-h-screen bg-[#E5E5EA] dark:bg-[#000000] flex justify-center">
      {/* Mobile-first Apple System Container */}
      <div className="relative flex min-h-screen w-full max-w-[460px] flex-col bg-[#F2F2F7] dark:bg-[#000000] text-[#1C1C1E] dark:text-[#F2F2F7] shadow-2xl shadow-black/15">
        {/* Apple Frosted Translucent Collapsing Header */}
        <header
          className={`sticky top-0 z-30 safe-top apple-glass px-4 transition-all duration-200 ${
            scrolled
              ? 'pb-2.5 border-b border-black/[0.07] dark:border-white/[0.09]'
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
                className="apple-card flex h-9 w-9 items-center justify-center rounded-full text-slate-600 dark:text-slate-300 outline-none focus-visible:ring-2 focus-visible:ring-[#007AFF]/40 active:scale-95"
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
                className="apple-card flex h-9 w-9 items-center justify-center rounded-full text-slate-600 dark:text-slate-300 active:scale-95"
              >
                <Settings className="h-4 w-4" />
              </button>
            </div>
          </div>
        </header>

        {/* Scrollable Content Body */}
        <main className="flex-1 px-4 pt-3 pb-32">
          {activeTab === 'home' && <HomeView onNavigate={handleNavigate} />}
          {activeTab === 'vocab' && <VocabView initialSubTab={navHint} />}
          {activeTab === 'listening' && <ListeningView />}
          {activeTab === 'translation' && <TranslationView initialSubTab={navHint} />}
          {activeTab === 'essay' && <EssayView initialSubTab={navHint} />}
        </main>

        {/* Apple-style Floating Frosted Liquid-Glass Bottom Pill Dock */}
        <div className="pointer-events-none fixed bottom-0 z-30 w-full max-w-[460px] safe-bottom px-3 pb-2.5">
          <nav
            aria-label="主导航"
            className="pointer-events-auto apple-dock rounded-[26px] border border-black/[0.06] dark:border-white/[0.11] px-1.5 py-1.5"
          >
            <div className="grid grid-cols-5 gap-0.5">
              {(
                [
                  { id: 'home', label: '今日', Icon: Home },
                  { id: 'vocab', label: '词库', Icon: BookOpen },
                  { id: 'listening', label: '听力', Icon: Headphones },
                  { id: 'translation', label: '翻译', Icon: Languages },
                  { id: 'essay', label: '写作', Icon: FileText },
                ] as const
              ).map(({ id, label, Icon }) => {
                const active = activeTab === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => handleNavigate(id)}
                    className={`flex flex-col items-center justify-center gap-0.5 rounded-[20px] py-1.5 transition-all duration-150 active:scale-95 ${
                      active
                        ? 'bg-[#007AFF]/12 dark:bg-[#0A84FF]/22 text-[#007AFF] dark:text-[#64B5FF]'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    <Icon className="h-[19px] w-[19px]" strokeWidth={active ? 2.3 : 1.9} />
                    <span className={`text-[10.5px] leading-none ${active ? 'font-bold' : 'font-medium'}`}>
                      {label}
                    </span>
                  </button>
                );
              })}
            </div>
          </nav>
        </div>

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
