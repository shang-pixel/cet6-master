import React, { useMemo } from 'react';
import {
  Flame,
  ArrowRight,
  BookOpen,
  Headphones,
  Languages,
  FileText,
  Bookmark,
  Timer,
  Plus,
  CalendarDays,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { TRANSLATION_PHRASES, TRANSLATION_SENTENCES } from '../data/translations';
import { PARAGRAPH_TRANSLATIONS } from '../data/paragraphTranslations';
import { LISTENING_PASSAGES, LISTENING_PHRASES } from '../data/listening';
import { PREDICTED_ESSAYS, ESSAY_TEMPLATES } from '../data/essays';
import {
  buildStudyQueue,
  calculateStreak,
  daysUntilDate,
  getLast7DaysActivity,
  getTodayKey,
} from '../utils/storage';
import { SpeakButton } from './SpeakButton';
import { LiquidGlassCard } from './LiquidGlassCard';
import type { TabId } from '../types';

interface HomeViewProps {
  onNavigate: (tab: TabId, subHint?: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ onNavigate }) => {
  const { store, allVocab } = useApp();
  const todayKey = getTodayKey();
  const todayStats = store.dailyLog[todayKey] ?? {
    wordsReviewed: 0,
    translationsPracticed: 0,
    essaysStudied: 0,
    listeningPracticed: 0,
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
    for (const w of allVocab) {
      const p = store.vocab[w.id];
      if (!p) continue;
      if (p.status === 'mastered') mastered += 1;
      if (p.status === 'learning') learning += 1;
      if (p.starred) starred += 1;
    }
    const queue = buildStudyQueue(allVocab, store.vocab, 'smart');
    const dueCount = queue.filter((w) => {
      const p = store.vocab[w.id];
      return p && (p.status === 'learning' || p.nextReviewAt <= Date.now());
    }).length;
    return { mastered, learning, starred, dueCount };
  }, [allVocab, store.vocab]);

  const daySeed = useMemo(() => {
    const parts = todayKey.split('-').map(Number);
    return (parts[0] ?? 2026) * 37 + (parts[1] ?? 1) * 13 + (parts[2] ?? 1);
  }, [todayKey]);

  const dailyPhrase = TRANSLATION_PHRASES[daySeed % TRANSLATION_PHRASES.length];
  const dailyListening = LISTENING_PHRASES[daySeed % LISTENING_PHRASES.length];
  const dailyEssay = PREDICTED_ESSAYS[daySeed % PREDICTED_ESSAYS.length];
  const dailyTemplate = ESSAY_TEMPLATES[daySeed % ESSAY_TEMPLATES.length];

  const goalRatio = Math.min(
    100,
    Math.round((todayStats.wordsReviewed / store.settings.dailyWordGoal) * 100)
  );
  const ringRadius = 36;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - goalRatio / 100);

  const totalTransUnits = TRANSLATION_SENTENCES.length + PARAGRAPH_TRANSLATIONS.length;
  const completedTransUnits =
    store.masteredSentences.length + Object.keys(store.paragraphRecords).length;
  const maxBar = Math.max(10, ...last7Days.map((d) => d.total));

  return (
    <div className="space-y-4 pb-6 animate-fade-in">
      {/* Apple Fitness / Health Inspired Liquid Glass 3D Activity Hero Card */}
      <LiquidGlassCard
        refract
        variant="elevated"
        maxTilt={7}
        glassOptions={{ scale: -76, chroma: 5, blur: 8, border: 0.08 }}
        className="rounded-[28px] p-5"
      >
        <div className="flex items-center justify-between gap-4">
          <div className="min-w-0 flex-1 space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#007AFF]/10 px-2.5 py-1 text-[11px] font-bold text-[#007AFF] dark:text-[#64B5FF]">
                <CalendarDays className="h-3 w-3" />
                <span>距 CET-6 还有 {daysLeft} 天</span>
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#FF9500]/12 px-2.5 py-1 text-[11px] font-bold text-[#C66F00] dark:text-[#FF9F0A] tabular-nums">
                <Flame className="h-3 w-3 fill-current" />
                <span>连续 {streak} 天</span>
              </span>
            </div>

            <div>
              <h2 className="text-[22px] font-extrabold tracking-tight tabular-nums">
                {todayStats.wordsReviewed}
                <span className="text-sm font-semibold text-slate-400">
                  {' '}
                  / {store.settings.dailyWordGoal} 词
                </span>
              </h2>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                {vocabStats.dueCount > 0
                  ? `${vocabStats.dueCount} 个词已到艾宾浩斯最佳巩固节点`
                  : '纯离线 520+ 真题词库 · 每日 15 分钟稳过六级'}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('vocab', 'flashcard')}
              className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-[#007AFF] dark:bg-[#0A84FF] px-4 py-2 text-xs font-bold text-white shadow-xs transition-transform active:scale-95"
            >
              <span>开始今日背词</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Apple Activity Ring */}
          <div className="relative flex h-[92px] w-[92px] shrink-0 items-center justify-center">
            <svg className="h-full w-full -rotate-90" viewBox="0 0 88 88">
              <defs>
                <linearGradient id="cet6Ring" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#007AFF" />
                  <stop offset="100%" stopColor="#34C759" />
                </linearGradient>
              </defs>
              <circle
                cx="44"
                cy="44"
                r={ringRadius}
                fill="none"
                stroke="currentColor"
                className="text-black/[0.06] dark:text-white/[0.1]"
                strokeWidth="8"
              />
              <circle
                cx="44"
                cy="44"
                r={ringRadius}
                fill="none"
                stroke="url(#cet6Ring)"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={ringCircumference}
                strokeDashoffset={ringOffset}
                style={{ transition: 'stroke-dashoffset 0.6s cubic-bezier(0.22,1,0.36,1)' }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-[17px] font-extrabold tabular-nums leading-none">
                {goalRatio}%
              </span>
              <span className="mt-0.5 text-[9.5px] font-semibold text-slate-400">今日目标</span>
            </div>
          </div>
        </div>
      </LiquidGlassCard>

      {/* Apple Health 2x2 Liquid Glass Bento Summary Grid */}
      <div className="grid grid-cols-2 gap-2.5">
        <LiquidGlassCard
          maxTilt={9}
          role="button"
          tabIndex={0}
          onClick={() => onNavigate('vocab', 'list')}
          className="rounded-[22px] p-3.5 text-left cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#007AFF]/12 text-[#007AFF] dark:text-[#64B5FF]">
              <BookOpen className="h-4 w-4" />
            </div>
            <span className="text-[11px] font-semibold tabular-nums text-slate-400">
              /{allVocab.length}
            </span>
          </div>
          <p className="mt-2.5 text-[22px] font-extrabold tracking-tight tabular-nums">
            {vocabStats.mastered}
          </p>
          <p className="text-[11.5px] font-medium text-slate-500 dark:text-slate-400">已掌握高频词</p>
        </LiquidGlassCard>

        <LiquidGlassCard
          maxTilt={9}
          role="button"
          tabIndex={0}
          onClick={() => onNavigate('listening')}
          className="rounded-[22px] p-3.5 text-left cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#5856D6]/12 text-[#5856D6] dark:text-[#8E8DFF]">
              <Headphones className="h-4 w-4" />
            </div>
            <span className="text-[11px] font-semibold tabular-nums text-slate-400">
              /{LISTENING_PASSAGES.length} 篇
            </span>
          </div>
          <p className="mt-2.5 text-[22px] font-extrabold tracking-tight tabular-nums">
            {store.completedListeningIds.length}
          </p>
          <p className="text-[11.5px] font-medium text-slate-500 dark:text-slate-400">精听跟读打卡</p>
        </LiquidGlassCard>

        <LiquidGlassCard
          maxTilt={9}
          role="button"
          tabIndex={0}
          onClick={() => onNavigate('translation', 'paragraphs')}
          className="rounded-[22px] p-3.5 text-left cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FF9500]/12 text-[#FF9500]">
              <Languages className="h-4 w-4" />
            </div>
            <span className="text-[11px] font-semibold tabular-nums text-slate-400">
              /{totalTransUnits} 项
            </span>
          </div>
          <p className="mt-2.5 text-[22px] font-extrabold tracking-tight tabular-nums">
            {completedTransUnits}
          </p>
          <p className="text-[11.5px] font-medium text-slate-500 dark:text-slate-400">翻译精练与模拟</p>
        </LiquidGlassCard>

        <LiquidGlassCard
          maxTilt={9}
          role="button"
          tabIndex={0}
          onClick={() => onNavigate('essay', 'essays')}
          className="rounded-[22px] p-3.5 text-left cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#34C759]/12 text-[#34C759]">
              <FileText className="h-4 w-4" />
            </div>
            <span className="text-[11px] font-semibold tabular-nums text-slate-400">
              /{PREDICTED_ESSAYS.length} 篇
            </span>
          </div>
          <p className="mt-2.5 text-[22px] font-extrabold tracking-tight tabular-nums">
            {store.practicedEssays.length}
          </p>
          <p className="text-[11.5px] font-medium text-slate-500 dark:text-slate-400">已精读押题文</p>
        </LiquidGlassCard>
      </div>

      {/* Quick Shortcuts Strip */}
      <div>
        <p className="px-2 mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          高频冲刺入口
        </p>
        <div className="grid grid-cols-2 gap-2.5">
          <LiquidGlassCard
            maxTilt={8}
            role="button"
            tabIndex={0}
            onClick={() => onNavigate('translation', 'paragraphs')}
            className="rounded-[20px] p-3 text-left cursor-pointer"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FF9500]/12 text-[#FF9500]">
                <Timer className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold truncate">30分钟段落模拟</p>
                <p className="text-[10.5px] text-slate-400 truncate">8 篇真题级自评</p>
              </div>
            </div>
          </LiquidGlassCard>

          <LiquidGlassCard
            maxTilt={8}
            role="button"
            tabIndex={0}
            onClick={() => onNavigate('vocab', 'import')}
            className="rounded-[20px] p-3 text-left cursor-pointer"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#5856D6]/12 text-[#5856D6] dark:text-[#8E8DFF]">
                <Plus className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold truncate">导入个人词表</p>
                <p className="text-[10.5px] text-slate-400 truncate">
                  已导入 {store.customVocab.length} 词
                </p>
              </div>
            </div>
          </LiquidGlassCard>

          <LiquidGlassCard
            maxTilt={8}
            role="button"
            tabIndex={0}
            onClick={() => onNavigate('vocab', 'starred')}
            className="rounded-[20px] p-3 text-left cursor-pointer"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#007AFF]/12 text-[#007AFF] dark:text-[#64B5FF]">
                <Bookmark className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold truncate">生词本速刷</p>
                <p className="text-[10.5px] text-slate-400 truncate">
                  {vocabStats.starred} 收藏 · {vocabStats.learning} 巩固
                </p>
              </div>
            </div>
          </LiquidGlassCard>

          <LiquidGlassCard
            maxTilt={8}
            role="button"
            tabIndex={0}
            onClick={() => onNavigate('listening')}
            className="rounded-[20px] p-3 text-left cursor-pointer"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#34C759]/12 text-[#34C759]">
                <Headphones className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold truncate">听力精听跟读</p>
                <p className="text-[10.5px] text-slate-400 truncate">盲听 + 听写挖空</p>
              </div>
            </div>
          </LiquidGlassCard>
        </div>
      </div>

      {/* Daily Curated Spotlights (Liquid Glass Grouped Card) */}
      <div>
        <p className="px-2 mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          今日精选速记
        </p>
        <LiquidGlassCard maxTilt={4.5} className="rounded-[24px]">
          <div className="divide-y divide-black/[0.06] dark:divide-white/[0.07]">
          {/* Translation phrase */}
          <div className="p-4 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#FF9500]">
                <Sparkles className="h-3 w-3" />
                <span>翻译热词 · {dailyPhrase.topic}</span>
              </div>
              <p className="mt-1 text-[15px] font-bold">{dailyPhrase.zh}</p>
              <p className="text-xs font-semibold text-[#007AFF] dark:text-[#64B5FF]">
                {dailyPhrase.en}
              </p>
            </div>
            <SpeakButton id={`home-phrase-${dailyPhrase.id}`} text={dailyPhrase.en} />
          </div>

          {/* Listening phrase */}
          <div className="p-4 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#5856D6] dark:text-[#8E8DFF]">
                <Headphones className="h-3 w-3" />
                <span>听力高频 · {dailyListening.scenario}</span>
              </div>
              <p className="mt-1 text-[14.5px] font-bold text-[#007AFF] dark:text-[#64B5FF]">
                {dailyListening.en}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{dailyListening.zh}</p>
            </div>
            <SpeakButton id={`home-lp-${dailyListening.id}`} text={dailyListening.en} />
          </div>

          {/* Golden writing sentence + recommended essay */}
          <div className="p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-[#34C759]">必背写作金句</span>
              <SpeakButton
                id={`home-tpl-${dailyTemplate.id}`}
                text={dailyTemplate.en.replace(/\[[^\]]+\]/g, 'something')}
                label="跟读"
              />
            </div>
            <p className="font-editorial text-[14px] leading-relaxed">“{dailyTemplate.en}”</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">{dailyTemplate.zh}</p>
            <div className="pt-2 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <span className="text-[10.5px] font-semibold text-slate-400">
                  押题推荐 · {dailyEssay.genre}
                </span>
                <p className="text-xs font-bold truncate">{dailyEssay.titleCn}</p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('essay', dailyEssay.id)}
                className="shrink-0 rounded-full bg-[#007AFF]/10 px-3 py-1.5 text-xs font-bold text-[#007AFF] dark:text-[#64B5FF]"
              >
                去精读
              </button>
            </div>
          </div>
          </div>
        </LiquidGlassCard>
      </div>

      {/* 7-Day Activity Bar Chart */}
      <LiquidGlassCard maxTilt={4.5} className="rounded-[24px] p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs font-bold">近 7 天学习活跃度</h3>
          <span className="text-[11px] text-slate-400">词汇 · 听力 · 翻译 · 写作</span>
        </div>
        <div className="grid grid-cols-7 gap-2 items-end h-24 pt-2">
          {last7Days.map((day) => {
            const pct = day.total === 0 ? 10 : Math.max(18, Math.round((day.total / maxBar) * 100));
            const isToday = day.label === '今日';
            return (
              <div key={day.dateKey} className="flex flex-col items-center gap-1.5 h-full justify-end">
                <span className="text-[10px] font-semibold tabular-nums text-slate-400">
                  {day.words > 0 ? day.words : ''}
                </span>
                <div className="w-full max-w-[22px] flex-1 flex items-end">
                  <div
                    className={`w-full rounded-full transition-all duration-300 ${
                      day.total === 0
                        ? 'bg-black/[0.06] dark:bg-white/[0.08]'
                        : isToday
                        ? 'bg-[#007AFF] dark:bg-[#0A84FF]'
                        : 'bg-[#007AFF]/40 dark:bg-[#0A84FF]/45'
                    }`}
                    style={{ height: `${pct}%` }}
                  />
                </div>
                <span
                  className={`text-[10px] ${
                    isToday
                      ? 'font-bold text-[#007AFF] dark:text-[#64B5FF]'
                      : 'text-slate-400'
                  }`}
                >
                  {day.label}
                </span>
              </div>
            );
          })}
        </div>
      </LiquidGlassCard>
    </div>
  );
};
