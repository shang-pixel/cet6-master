import React, { useMemo } from 'react';
import {
  Flame,
  ArrowRight,
  BookOpen,
  Languages,
  FileText,
  Bookmark,
  Sparkles,
  CheckCircle2,
  CalendarDays,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { VOCAB_LIST } from '../data/vocab';
import { TRANSLATION_PHRASES, TRANSLATION_SENTENCES } from '../data/translations';
import { PREDICTED_ESSAYS, ESSAY_TEMPLATES } from '../data/essays';
import {
  buildStudyQueue,
  calculateStreak,
  daysUntilDate,
  getLast7DaysActivity,
  getTodayKey,
} from '../utils/storage';
import { SpeakButton } from './SpeakButton';
import type { TabId } from '../types';

interface HomeViewProps {
  onNavigate: (tab: TabId, subHint?: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ onNavigate }) => {
  const { store } = useApp();
  const todayKey = getTodayKey();
  const todayStats = store.dailyLog[todayKey] ?? {
    wordsReviewed: 0,
    translationsPracticed: 0,
    essaysStudied: 0,
  };

  const streak = useMemo(() => calculateStreak(store.dailyLog), [store.dailyLog]);
  const last7Days = useMemo(() => getLast7DaysActivity(store.dailyLog), [store.dailyLog]);
  const daysLeft = useMemo(
    () => daysUntilDate(store.settings.examDate),
    [store.settings.examDate]
  );

  const vocabStats = useMemo(() => {
    let mastered = 0;
    let learning = 0;
    let starred = 0;
    for (const w of VOCAB_LIST) {
      const p = store.vocab[w.id];
      if (!p) continue;
      if (p.status === 'mastered') mastered += 1;
      if (p.status === 'learning') learning += 1;
      if (p.starred) starred += 1;
    }
    const queue = buildStudyQueue(VOCAB_LIST, store.vocab, 'smart');
    const dueCount = queue.filter((w) => {
      const p = store.vocab[w.id];
      return p && (p.status === 'learning' || p.nextReviewAt <= Date.now());
    }).length;
    return { mastered, learning, starred, dueCount };
  }, [store.vocab]);

  // Daily rotating spotlight items (deterministic by date)
  const daySeed = useMemo(() => {
    const parts = todayKey.split('-').map(Number);
    return (parts[0] ?? 2026) * 37 + (parts[1] ?? 1) * 13 + (parts[2] ?? 1);
  }, [todayKey]);

  const dailyPhrase = TRANSLATION_PHRASES[daySeed % TRANSLATION_PHRASES.length];
  const dailyEssay = PREDICTED_ESSAYS[daySeed % PREDICTED_ESSAYS.length];
  const dailyTemplate = ESSAY_TEMPLATES[daySeed % ESSAY_TEMPLATES.length];

  const goalRatio = Math.min(100, Math.round((todayStats.wordsReviewed / store.settings.dailyWordGoal) * 100));
  const maxBar = Math.max(10, ...last7Days.map((d) => d.total));

  return (
    <div className="space-y-4 pb-6 animate-fade-in">
      {/* Hero Banner Card */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#1E3A5F] via-[#274B84] to-[#3B5BDB] p-5 text-white shadow-lg shadow-indigo-950/15">
        <div className="pointer-events-none absolute -right-8 -top-8 h-36 w-36 rounded-full bg-white/10 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-10 left-10 h-28 w-28 rounded-full bg-amber-300/15 blur-2xl" />

        <div className="relative flex items-start justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-medium backdrop-blur-sm">
              <CalendarDays className="h-3.5 w-3.5 text-amber-300" />
              <span>距 CET-6 目标日</span>
              <strong className="font-bold text-amber-200">{daysLeft} 天</strong>
            </div>
            <h2 className="mt-3 text-xl font-bold tracking-tight">
              今日已刷 {todayStats.wordsReviewed} / {store.settings.dailyWordGoal} 词
            </h2>
            <p className="mt-1 text-xs text-indigo-100/90">
              {vocabStats.dueCount > 0
                ? `艾宾浩斯队列中有 ${vocabStats.dueCount} 个词待及时巩固`
                : '节奏很稳！每天坚持 15 分钟，六级高分水到渠成'}
            </p>
          </div>

          <div className="flex flex-col items-center rounded-2xl bg-white/15 px-3 py-2 backdrop-blur-sm shrink-0">
            <Flame className="h-5 w-5 text-amber-300 fill-amber-300" />
            <span className="mt-0.5 text-base font-extrabold leading-none">{streak}</span>
            <span className="mt-0.5 text-[10px] text-indigo-100">连续天</span>
          </div>
        </div>

        {/* Daily Progress Bar */}
        <div className="relative mt-4">
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/20">
            <div
              className="h-full rounded-full bg-gradient-to-r from-amber-300 to-emerald-300 transition-all duration-500"
              style={{ width: `${goalRatio}%` }}
            />
          </div>
          <div className="mt-3 flex items-center justify-between gap-2">
            <span className="text-[11px] text-indigo-100/85">
              今日完成度 {goalRatio}% · 100% 离线题库可用
            </span>
            <button
              type="button"
              onClick={() => onNavigate('vocab', 'flashcard')}
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-indigo-900 shadow-sm transition-transform active:scale-95"
            >
              <span>开始背词</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* 3 Core Stats */}
      <div className="grid grid-cols-3 gap-2.5">
        <button
          type="button"
          onClick={() => onNavigate('vocab', 'list')}
          className="rounded-2xl bg-white dark:bg-slate-900/90 border border-stone-200/80 dark:border-slate-800 p-3.5 text-left transition-transform active:scale-[0.98]"
        >
          <div className="flex items-center justify-between">
            <BookOpen className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
            <span className="text-[10px] font-medium text-slate-400">/{VOCAB_LIST.length}</span>
          </div>
          <p className="mt-2 text-xl font-extrabold tracking-tight">{vocabStats.mastered}</p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">已掌握高频词</p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('translation', 'sentences')}
          className="rounded-2xl bg-white dark:bg-slate-900/90 border border-stone-200/80 dark:border-slate-800 p-3.5 text-left transition-transform active:scale-[0.98]"
        >
          <div className="flex items-center justify-between">
            <Languages className="h-4 w-4 text-amber-600 dark:text-amber-400" />
            <span className="text-[10px] font-medium text-slate-400">/{TRANSLATION_SENTENCES.length}</span>
          </div>
          <p className="mt-2 text-xl font-extrabold tracking-tight">{store.masteredSentences.length}</p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">已攻克翻译句</p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('essay', 'essays')}
          className="rounded-2xl bg-white dark:bg-slate-900/90 border border-stone-200/80 dark:border-slate-800 p-3.5 text-left transition-transform active:scale-[0.98]"
        >
          <div className="flex items-center justify-between">
            <FileText className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            <span className="text-[10px] font-medium text-slate-400">/{PREDICTED_ESSAYS.length}</span>
          </div>
          <p className="mt-2 text-xl font-extrabold tracking-tight">{store.practicedEssays.length}</p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">已精读押题文</p>
        </button>
      </div>

      {/* Quick Action Cards */}
      <div className="grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={() => onNavigate('vocab', 'starred')}
          className="flex items-center gap-3 rounded-2xl bg-white dark:bg-slate-900/90 border border-stone-200/80 dark:border-slate-800 p-3.5 text-left active:scale-[0.98]"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400">
            <Bookmark className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-bold truncate">生词本速刷</p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {vocabStats.starred} 收藏 · {vocabStats.learning} 巩固
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('vocab', 'quiz')}
          className="flex items-center gap-3 rounded-2xl bg-white dark:bg-slate-900/90 border border-stone-200/80 dark:border-slate-800 p-3.5 text-left active:scale-[0.98]"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-bold truncate">极速10词自测</p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">检验六级词义反应</p>
          </div>
        </button>
      </div>

      {/* Today's Hot Translation Spotlight */}
      <section className="rounded-2xl bg-white dark:bg-slate-900/90 border border-stone-200/80 dark:border-slate-800 p-4 space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs font-bold text-amber-700 dark:text-amber-400">
            <Sparkles className="h-3.5 w-3.5" />
            <span>今日常考翻译热词</span>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('translation', 'phrases')}
            className="text-xs font-semibold text-indigo-600 dark:text-indigo-400"
          >
            全部 {TRANSLATION_PHRASES.length} 条 →
          </button>
        </div>
        <div className="flex items-center justify-between gap-3 rounded-2xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/60 dark:border-amber-900/40 p-3.5">
          <div className="min-w-0">
            <span className="inline-block rounded-md bg-amber-200/70 dark:bg-amber-900/60 px-1.5 py-0.5 text-[10px] font-semibold text-amber-900 dark:text-amber-200">
              {dailyPhrase.topic}
            </span>
            <p className="mt-1 text-base font-bold text-slate-900 dark:text-white">{dailyPhrase.zh}</p>
            <p className="mt-0.5 text-sm font-semibold text-indigo-700 dark:text-indigo-300">
              {dailyPhrase.en}
            </p>
          </div>
          <SpeakButton id={`home-phrase-${dailyPhrase.id}`} text={dailyPhrase.en} />
        </div>
      </section>

      {/* Daily Essay & Golden Sentence Spotlight */}
      <section className="rounded-2xl bg-white dark:bg-slate-900/90 border border-stone-200/80 dark:border-slate-800 p-4 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-indigo-700 dark:text-indigo-400">今日必背写作金句</span>
          <SpeakButton id={`home-tpl-${dailyTemplate.id}`} text={dailyTemplate.en.replace(/\[|\]/g, '')} label="跟读" />
        </div>
        <p className="font-editorial text-[14px] leading-relaxed text-slate-800 dark:text-slate-100">
          “{dailyTemplate.en}”
        </p>
        <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{dailyTemplate.zh}</p>

        <div className="pt-2 border-t border-stone-100 dark:border-slate-800 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
              押题推荐 · {dailyEssay.genre}
            </span>
            <p className="text-sm font-bold truncate">{dailyEssay.titleCn}</p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('essay', dailyEssay.id)}
            className="shrink-0 rounded-xl bg-indigo-50 dark:bg-indigo-950/70 px-3 py-1.5 text-xs font-bold text-indigo-700 dark:text-indigo-300"
          >
            精读背诵
          </button>
        </div>
      </section>

      {/* 7-Day Activity Bar Chart */}
      <section className="rounded-2xl bg-white dark:bg-slate-900/90 border border-stone-200/80 dark:border-slate-800 p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs font-bold text-slate-700 dark:text-slate-200">近 7 天学习活跃度</h3>
          <span className="text-[11px] text-slate-400">背词 + 翻译 + 作文综合分</span>
        </div>
        <div className="grid grid-cols-7 gap-2 items-end h-24 pt-2">
          {last7Days.map((day) => {
            const pct = day.total === 0 ? 8 : Math.max(16, Math.round((day.total / maxBar) * 100));
            const isToday = day.label === '今日';
            return (
              <div key={day.dateKey} className="flex flex-col items-center gap-1.5 h-full justify-end">
                <span className="text-[10px] font-semibold text-slate-400">
                  {day.words > 0 ? day.words : ''}
                </span>
                <div className="w-full max-w-[26px] flex-1 flex items-end">
                  <div
                    className={`w-full rounded-t-lg transition-all duration-300 ${
                      day.total === 0
                        ? 'bg-stone-200/80 dark:bg-slate-800'
                        : isToday
                        ? 'bg-indigo-600 dark:bg-indigo-500'
                        : 'bg-indigo-300 dark:bg-indigo-800'
                    }`}
                    style={{ height: `${pct}%` }}
                  />
                </div>
                <span
                  className={`text-[10px] ${
                    isToday
                      ? 'font-bold text-indigo-600 dark:text-indigo-400'
                      : 'text-slate-400 dark:text-slate-500'
                  }`}
                >
                  {day.label}
                </span>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
