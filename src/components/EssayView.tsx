import React, { useEffect, useMemo, useState } from 'react';
import {
  Star,
  ArrowLeft,
  CheckCircle2,
  Highlighter,
  EyeOff,
  Languages,
  Copy,
  Check,
  ChevronDown,
  ChevronUp,
  RotateCcw,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  ESSAY_GENRES,
  ESSAY_TEMPLATES,
  PREDICTED_ESSAYS,
  TEMPLATE_CATEGORIES,
} from '../data/essays';
import { SpeakButton } from './SpeakButton';
import type { EssayGenre, PredictedEssay, TemplateCategory } from '../types';

type EssaySubTab = 'essays' | 'templates';

interface EssayViewProps {
  initialSubTab?: string;
}

function renderTemplateWithSlots(text: string) {
  const parts = text.split(/(\[[^\]]+\])/g);
  return parts.map((part, idx) => {
    if (part.startsWith('[') && part.endsWith(']')) {
      return (
        <span
          key={idx}
          className="mx-0.5 inline-block rounded-md bg-indigo-100 dark:bg-indigo-950/80 px-1.5 py-0.5 font-sans text-xs font-bold text-indigo-700 dark:text-indigo-300"
        >
          {part}
        </span>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export const EssayView: React.FC<EssayViewProps> = ({ initialSubTab }) => {
  const {
    store,
    toggleStarEssay,
    togglePracticedEssay,
    toggleStarTemplate,
    stopSpeak,
  } = useApp();

  const [subTab, setSubTab] = useState<EssaySubTab>('essays');
  const [genreFilter, setGenreFilter] = useState<'all' | 'starred' | EssayGenre>('all');
  const [selectedEssayId, setSelectedEssayId] = useState<string | null>(() => {
    if (initialSubTab && PREDICTED_ESSAYS.some((e) => e.id === initialSubTab)) {
      return initialSubTab;
    }
    return null;
  });

  // Essay reader controls
  const [showOutline, setShowOutline] = useState(true);
  const [showHighlights, setShowHighlights] = useState(true);
  const [clozeMode, setClozeMode] = useState(false);
  const [revealedBlanks, setRevealedBlanks] = useState<Record<string, boolean>>({});
  const [showTranslations, setShowTranslations] = useState(true);

  // Template controls
  const [tplCategory, setTplCategory] = useState<'all' | 'starred' | TemplateCategory>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (initialSubTab && PREDICTED_ESSAYS.some((e) => e.id === initialSubTab)) {
      setSubTab('essays');
      setSelectedEssayId(initialSubTab);
      setClozeMode(false);
      setRevealedBlanks({});
    } else if (initialSubTab === 'essays') {
      setSubTab('essays');
      setSelectedEssayId(null);
    }
  }, [initialSubTab]);

  const activeEssay: PredictedEssay | null = useMemo(
    () => PREDICTED_ESSAYS.find((e) => e.id === selectedEssayId) ?? null,
    [selectedEssayId]
  );

  const filteredEssays = useMemo(() => {
    return PREDICTED_ESSAYS.filter((e) => {
      if (genreFilter === 'starred') return store.starredEssays.includes(e.id);
      if (genreFilter === 'all') return true;
      return e.genre === genreFilter;
    });
  }, [genreFilter, store.starredEssays]);

  const filteredTemplates = useMemo(() => {
    return ESSAY_TEMPLATES.filter((t) => {
      if (tplCategory === 'starred') return store.starredTemplates.includes(t.id);
      if (tplCategory === 'all') return true;
      return t.category === tplCategory;
    });
  }, [tplCategory, store.starredTemplates]);

  const handleCopyTemplate = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId((cur) => (cur === id ? null : cur)), 1800);
    } catch {
      // clipboard fallback ignored
    }
  };

  const renderSentenceText = (
    text: string,
    highlightPhrases: string[] | undefined,
    clozeTargets: string[],
    sentenceKey: string
  ) => {
    if (clozeMode && clozeTargets.length > 0) {
      const sorted = [...clozeTargets].sort((a, b) => b.length - a.length);
      const regex = new RegExp(
        `(${sorted.map((s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`,
        'gi'
      );
      const parts = text.split(regex);
      return parts.map((part, idx) => {
        const hit = sorted.some((t) => t.toLowerCase() === part.toLowerCase());
        if (!hit) return <React.Fragment key={idx}>{part}</React.Fragment>;
        const blankKey = `${sentenceKey}-${idx}`;
        const isOpen = !!revealedBlanks[blankKey];
        return (
          <button
            key={idx}
            type="button"
            onClick={() =>
              setRevealedBlanks((prev) => ({ ...prev, [blankKey]: !prev[blankKey] }))
            }
            className={`mx-0.5 inline-block rounded-lg border px-2 py-0.5 font-sans text-xs font-bold transition-all align-baseline ${
              isOpen
                ? 'border-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-200'
                : 'border-dashed border-indigo-400 bg-indigo-50/80 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300'
            }`}
          >
            {isOpen ? part : '点击核对词伙'}
          </button>
        );
      });
    }

    if (showHighlights && highlightPhrases && highlightPhrases.length > 0) {
      const sorted = [...highlightPhrases].sort((a, b) => b.length - a.length);
      const regex = new RegExp(
        `(${sorted.map((s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`,
        'gi'
      );
      const parts = text.split(regex);
      return parts.map((part, idx) => {
        const hit = sorted.some((t) => t.toLowerCase() === part.toLowerCase());
        if (!hit) return <React.Fragment key={idx}>{part}</React.Fragment>;
        return (
          <mark
            key={idx}
            className="rounded bg-amber-200/70 dark:bg-amber-500/30 px-1 py-0.5 font-semibold text-amber-950 dark:text-amber-200"
          >
            {part}
          </mark>
        );
      });
    }

    return text;
  };

  // DETAIL READER VIEW FOR SELECTED ESSAY
  if (activeEssay) {
    const fullEnglishText = activeEssay.paragraphs
      .map((p) => p.sentences.map((s) => s.en).join(' '))
      .join(' ');
    const isPracticed = store.practicedEssays.includes(activeEssay.id);
    const isStarred = store.starredEssays.includes(activeEssay.id);

    return (
      <div className="space-y-4 pb-8 animate-fade-in">
        {/* Top bar */}
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              stopSpeak();
              setSelectedEssayId(null);
            }}
            className="inline-flex items-center gap-1 rounded-full bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 px-3 py-1.5 text-xs font-bold active:scale-95"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>返回押题列表</span>
          </button>

          <div className="flex items-center gap-1.5">
            <SpeakButton id={`essay-full-${activeEssay.id}`} text={fullEnglishText} label="朗读全文" />
            <button
              type="button"
              onClick={() => toggleStarEssay(activeEssay.id)}
              aria-label="收藏范文"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800"
            >
              <Star
                className={`h-4 w-4 ${isStarred ? 'fill-amber-400 text-amber-400' : 'text-slate-400'}`}
              />
            </button>
          </div>
        </div>

        {/* Title Card */}
        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800 p-4 space-y-2">
          <div className="flex items-center gap-2">
            <span className="rounded-lg bg-indigo-50 dark:bg-indigo-950/70 px-2 py-0.5 text-[11px] font-bold text-indigo-700 dark:text-indigo-300">
              {activeEssay.genre}
            </span>
            <span className="text-[11px] font-bold text-amber-600 dark:text-amber-400">
              押题指数 {'★'.repeat(activeEssay.hotness)}
            </span>
          </div>
          <h2 className="text-lg font-extrabold leading-snug">{activeEssay.titleCn}</h2>
          <p className="font-editorial text-sm italic text-slate-500 dark:text-slate-400">
            {activeEssay.title}
          </p>
        </div>

        {/* Collapsible Exam Directions & 3-Paragraph Outline */}
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800 overflow-hidden">
          <button
            type="button"
            onClick={() => setShowOutline((v) => !v)}
            className="flex w-full items-center justify-between px-4 py-3 text-xs font-bold text-slate-700 dark:text-slate-200"
          >
            <span>真题 Directions 审题与三段提纲</span>
            {showOutline ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>

          {showOutline && (
            <div className="border-t border-stone-100 dark:border-slate-800 px-4 pb-4 pt-3 space-y-3 text-xs">
              <p className="rounded-xl bg-stone-50 dark:bg-slate-800/60 p-3 font-editorial leading-relaxed text-slate-700 dark:text-slate-200">
                {activeEssay.examDirections}
              </p>
              <p className="leading-relaxed text-amber-900 dark:text-amber-200 bg-amber-50/70 dark:bg-amber-950/30 rounded-xl p-3">
                <strong>审题破题：</strong>
                {activeEssay.analysis}
              </p>
              <div className="space-y-1.5">
                {activeEssay.outline.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2 rounded-xl bg-indigo-50/50 dark:bg-indigo-950/30 px-3 py-2"
                  >
                    <span className="shrink-0 font-bold text-indigo-700 dark:text-indigo-300">
                      {item.part}：
                    </span>
                    <span className="text-slate-600 dark:text-slate-300">{item.point}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Interactive Study Mode Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setClozeMode(false);
              setShowHighlights((h) => !h);
            }}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition-colors ${
              showHighlights && !clozeMode
                ? 'bg-amber-500 text-white'
                : 'bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            <Highlighter className="h-3.5 w-3.5" />
            <span>高分高亮</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setClozeMode((c) => !c);
              setRevealedBlanks({});
            }}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition-colors ${
              clozeMode
                ? 'bg-indigo-600 text-white'
                : 'bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            <EyeOff className="h-3.5 w-3.5" />
            <span>{clozeMode ? '退出挖空背诵' : '挖空背诵模式'}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowTranslations((t) => !t)}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition-colors ${
              showTranslations
                ? 'bg-emerald-600 text-white'
                : 'bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            <Languages className="h-3.5 w-3.5" />
            <span>逐句译文</span>
          </button>

          {clozeMode && Object.keys(revealedBlanks).length > 0 && (
            <button
              type="button"
              onClick={() => setRevealedBlanks({})}
              className="inline-flex items-center gap-1 rounded-full bg-stone-200 dark:bg-slate-800 px-2.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200"
            >
              <RotateCcw className="h-3 w-3" />
              <span>重新遮盖</span>
            </button>
          )}
        </div>

        {/* Model Essay Paragraphs */}
        <div className="space-y-3">
          {activeEssay.paragraphs.map((para, pIdx) => {
            const paraText = para.sentences.map((s) => s.en).join(' ');
            return (
              <div
                key={pIdx}
                className="rounded-3xl bg-white dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800 p-4 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-indigo-700 dark:text-indigo-400">
                    {para.role}
                  </span>
                  <SpeakButton id={`para-${activeEssay.id}-${pIdx}`} text={paraText} label="本段" />
                </div>

                <div className="space-y-2.5">
                  {para.sentences.map((sent, sIdx) => (
                    <div key={sIdx} className="space-y-1">
                      <p className="font-editorial text-[15px] leading-[1.72] text-slate-800 dark:text-slate-100">
                        {renderSentenceText(
                          sent.en,
                          sent.highlightPhrases,
                          activeEssay.clozeTargets,
                          `${pIdx}-${sIdx}`
                        )}
                      </p>
                      {showTranslations && (
                        <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400 pl-2 border-l-2 border-stone-200 dark:border-slate-700">
                          {sent.zh}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Extracted High-Score Phrases */}
        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800 p-4 space-y-2.5">
          <h3 className="text-xs font-bold text-slate-700 dark:text-slate-200">
            本篇必背黄金词伙（点击朗读）
          </h3>
          <div className="grid grid-cols-1 gap-2">
            {activeEssay.vocabHighlights.map((vh, i) => (
              <div
                key={i}
                className="flex items-center justify-between gap-2 rounded-2xl bg-stone-50 dark:bg-slate-800/60 px-3 py-2.5"
              >
                <div className="min-w-0">
                  <p className="text-xs font-bold text-indigo-700 dark:text-indigo-300">{vh.phrase}</p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">{vh.meaning}</p>
                </div>
                <SpeakButton id={`vh-${activeEssay.id}-${i}`} text={vh.phrase} />
              </div>
            ))}
          </div>
        </div>

        {/* Mark Practiced Button */}
        <button
          type="button"
          onClick={() => togglePracticedEssay(activeEssay.id)}
          className={`flex w-full items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-bold transition-all active:scale-[0.99] ${
            isPracticed
              ? 'bg-emerald-600 text-white'
              : 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
          }`}
        >
          <CheckCircle2 className="h-4 w-4" />
          <span>{isPracticed ? '已完成本篇范文精读打卡' : '打卡标记：已精读本篇范文'}</span>
        </button>
      </div>
    );
  }

  // MAIN LIST VIEW (PREDICTED ESSAYS + TEMPLATES)
  return (
    <div className="space-y-4 pb-6 animate-fade-in">
      {/* Top Switcher */}
      <div className="grid grid-cols-2 rounded-2xl bg-stone-200/70 dark:bg-slate-800/80 p-1">
        <button
          type="button"
          onClick={() => setSubTab('essays')}
          className={`rounded-xl py-2 text-xs font-bold transition-all ${
            subTab === 'essays'
              ? 'bg-white dark:bg-slate-900 text-indigo-700 dark:text-indigo-300 shadow-sm'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          热点押题范文 ({PREDICTED_ESSAYS.length})
        </button>
        <button
          type="button"
          onClick={() => setSubTab('templates')}
          className={`rounded-xl py-2 text-xs font-bold transition-all ${
            subTab === 'templates'
              ? 'bg-white dark:bg-slate-900 text-indigo-700 dark:text-indigo-300 shadow-sm'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          万能高分模板 ({ESSAY_TEMPLATES.length})
        </button>
      </div>

      {/* SUBTAB 1: PREDICTED ESSAYS */}
      {subTab === 'essays' && (
        <div className="space-y-3">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {[
              { id: 'all' as const, label: '全部押题' },
              { id: 'starred' as const, label: `已收藏 (${store.starredEssays.length})` },
              ...ESSAY_GENRES.map((g) => ({ id: g, label: g })),
            ].map((chip) => (
              <button
                key={chip.id}
                type="button"
                onClick={() => setGenreFilter(chip.id)}
                className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold ${
                  genreFilter === chip.id
                    ? 'bg-indigo-600 text-white'
                    : 'bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                {chip.label}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {filteredEssays.map((essay, idx) => {
              const practiced = store.practicedEssays.includes(essay.id);
              const starred = store.starredEssays.includes(essay.id);
              return (
                <div
                  key={essay.id}
                  onClick={() => {
                    setSelectedEssayId(essay.id);
                    setClozeMode(false);
                    setRevealedBlanks({});
                  }}
                  className="rounded-3xl bg-white dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800 p-4 shadow-sm cursor-pointer transition-transform active:scale-[0.99]"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="rounded-lg bg-indigo-50 dark:bg-indigo-950/70 px-2 py-0.5 text-[11px] font-bold text-indigo-700 dark:text-indigo-300">
                        押题 {String(idx + 1).padStart(2, '0')} · {essay.genre}
                      </span>
                      <span className="text-[11px] font-bold text-amber-600 dark:text-amber-400">
                        {'★'.repeat(essay.hotness)}
                      </span>
                      {practiced && (
                        <span className="inline-flex items-center gap-0.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 px-1.5 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                          <CheckCircle2 className="h-3 w-3" />
                          已精读
                        </span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleStarEssay(essay.id);
                      }}
                      aria-label="收藏作文"
                      className="p-1"
                    >
                      <Star
                        className={`h-4 w-4 ${
                          starred ? 'fill-amber-400 text-amber-400' : 'text-slate-400'
                        }`}
                      />
                    </button>
                  </div>

                  <h3 className="mt-2 text-base font-extrabold text-slate-900 dark:text-white">
                    {essay.titleCn}
                  </h3>
                  <p className="mt-0.5 font-editorial text-xs italic text-slate-500 dark:text-slate-400">
                    {essay.title}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300 line-clamp-2">
                    {essay.analysis}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {essay.vocabHighlights.slice(0, 3).map((vh, i) => (
                      <span
                        key={i}
                        className="rounded-lg bg-stone-100 dark:bg-slate-800 px-2 py-0.5 text-[10px] font-semibold text-slate-600 dark:text-slate-300"
                      >
                        {vh.phrase}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SUBTAB 2: HIGH-SCORE TEMPLATES */}
      {subTab === 'templates' && (
        <div className="space-y-3">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {[
              { id: 'all' as const, label: '全部句型' },
              { id: 'starred' as const, label: `已收藏 (${store.starredTemplates.length})` },
              ...TEMPLATE_CATEGORIES.map((c) => ({ id: c, label: c })),
            ].map((chip) => (
              <button
                key={chip.id}
                type="button"
                onClick={() => setTplCategory(chip.id)}
                className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold ${
                  tplCategory === chip.id
                    ? 'bg-indigo-600 text-white'
                    : 'bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                {chip.label}
              </button>
            ))}
          </div>

          <div className="space-y-2.5">
            {filteredTemplates.map((tpl) => {
              const starred = store.starredTemplates.includes(tpl.id);
              const isCopied = copiedId === tpl.id;
              return (
                <div
                  key={tpl.id}
                  className="rounded-2xl bg-white dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800 p-4 space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <span className="rounded-md bg-stone-100 dark:bg-slate-800 px-2 py-0.5 text-[10px] font-bold text-slate-600 dark:text-slate-300">
                        {tpl.category}
                      </span>
                      <span
                        className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${
                          tpl.level === '惊艳提分'
                            ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300'
                            : 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                        }`}
                      >
                        {tpl.level}
                      </span>
                    </div>

                    <div className="flex items-center gap-1">
                      <SpeakButton
                        id={`tpl-${tpl.id}`}
                        text={tpl.en.replace(/\[[^\]]+\]/g, 'something')}
                      />
                      <button
                        type="button"
                        onClick={() => handleCopyTemplate(tpl.id, tpl.en)}
                        aria-label="复制句型"
                        className="rounded-full bg-stone-100 dark:bg-slate-800 p-1.5 text-slate-600 dark:text-slate-300"
                      >
                        {isCopied ? (
                          <Check className="h-3.5 w-3.5 text-emerald-600" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleStarTemplate(tpl.id)}
                        aria-label="收藏模板"
                        className="p-1.5"
                      >
                        <Star
                          className={`h-4 w-4 ${
                            starred ? 'fill-amber-400 text-amber-400' : 'text-slate-400'
                          }`}
                        />
                      </button>
                    </div>
                  </div>

                  <p className="font-editorial text-[14.5px] leading-relaxed text-slate-900 dark:text-slate-100">
                    {renderTemplateWithSlots(tpl.en)}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-300">{tpl.zh}</p>
                  <p className="text-[11px] text-slate-400 dark:text-slate-500">
                    📌 适用场景：{tpl.usage}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
