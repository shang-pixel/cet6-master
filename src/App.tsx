import React, { useState } from 'react';
import {
  Home,
  BookOpen,
  Languages,
  FileText,
  Settings,
  Moon,
  Sun,
  GraduationCap,
} from 'lucide-react';
import { AppProvider, useApp } from './context/AppContext';
import { HomeView } from './components/HomeView';
import { VocabView } from './components/VocabView';
import { TranslationView } from './components/TranslationView';
import { EssayView } from './components/EssayView';
import { SettingsModal } from './components/SettingsModal';
import type { TabId } from './types';

const TAB_TITLES: Record<TabId, { title: string; subtitle: string }> = {
  home: { title: '六级通 CET-6', subtitle: '离线备考 · 每日精进' },
  vocab: { title: '高频考试词库', subtitle: '120 真题核心词 · 艾宾浩斯记忆' },
  translation: { title: '常考翻译短句', subtitle: '政策科技文化 · 自测解析' },
  essay: { title: '热点押题作文', subtitle: '10 篇高分范文 · 30 条万能模板' },
};

const MainShell: React.FC = () => {
  const { store, updateSettings, stopSpeak } = useApp();
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [navHint, setNavHint] = useState<string | undefined>(undefined);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const handleNavigate = (tab: TabId, subHint?: string) => {
    stopSpeak();
    setActiveTab(tab);
    setNavHint(subHint);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const headerInfo = TAB_TITLES[activeTab];

  return (
    <div className="min-h-screen bg-[#ECE9E1] dark:bg-[#090D16] flex justify-center">
      {/* Mobile-first App Container (full width on phone, sleek Android frame on desktop) */}
      <div className="relative flex min-h-screen w-full max-w-[460px] flex-col bg-[#F7F5F0] dark:bg-[#0F1726] text-slate-900 dark:text-slate-100 shadow-2xl shadow-slate-950/15">
        {/* Top App Bar */}
        <header className="sticky top-0 z-30 safe-top bg-[#F7F5F0]/90 dark:bg-[#0F1726]/90 backdrop-blur-md border-b border-stone-200/70 dark:border-slate-800/80 px-4 pb-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#1E3A5F] to-[#3B5BDB] text-white shadow-sm">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <h1 className="text-[16px] font-extrabold leading-tight tracking-tight truncate">
                  {headerInfo.title}
                </h1>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                  {headerInfo.subtitle}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => updateSettings({ darkMode: !store.settings.darkMode })}
                aria-label="切换夜间模式"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-white dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800 text-slate-600 dark:text-slate-300 active:scale-95"
              >
                {store.settings.darkMode ? (
                  <Sun className="h-4 w-4 text-amber-400" />
                ) : (
                  <Moon className="h-4 w-4" />
                )}
              </button>
              <button
                type="button"
                onClick={() => setSettingsOpen(true)}
                aria-label="打开设置"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-white dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800 text-slate-600 dark:text-slate-300 active:scale-95"
              >
                <Settings className="h-4 w-4" />
              </button>
            </div>
          </div>
        </header>

        {/* Scrollable Content Body */}
        <main className="flex-1 px-4 pt-4 pb-24">
          {activeTab === 'home' && <HomeView onNavigate={handleNavigate} />}
          {activeTab === 'vocab' && <VocabView initialSubTab={navHint} />}
          {activeTab === 'translation' && <TranslationView initialSubTab={navHint} />}
          {activeTab === 'essay' && <EssayView initialSubTab={navHint} />}
        </main>

        {/* Bottom Android Navigation Bar */}
        <nav
          aria-label="主导航"
          className="fixed bottom-0 z-30 w-full max-w-[460px] safe-bottom bg-white/95 dark:bg-[#111A2C]/95 backdrop-blur-md border-t border-stone-200/80 dark:border-slate-800 px-2 pt-2"
        >
          <div className="grid grid-cols-4 gap-1">
            {(
              [
                { id: 'home', label: '今日', Icon: Home },
                { id: 'vocab', label: '单词', Icon: BookOpen },
                { id: 'translation', label: '翻译', Icon: Languages },
                { id: 'essay', label: '作文', Icon: FileText },
              ] as const
            ).map(({ id, label, Icon }) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleNavigate(id)}
                  className={`flex flex-col items-center justify-center gap-0.5 rounded-2xl py-1.5 transition-all active:scale-95 ${
                    active
                      ? 'text-indigo-700 dark:text-indigo-400'
                      : 'text-slate-400 dark:text-slate-500'
                  }`}
                >
                  <div
                    className={`flex h-7 w-12 items-center justify-center rounded-full transition-colors ${
                      active ? 'bg-indigo-100/90 dark:bg-indigo-950/80' : ''
                    }`}
                  >
                    <Icon className="h-[19px] w-[19px]" strokeWidth={active ? 2.4 : 2} />
                  </div>
                  <span className={`text-[11px] ${active ? 'font-bold' : 'font-medium'}`}>
                    {label}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>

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
