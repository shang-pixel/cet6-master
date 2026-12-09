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
import { LiquidGlassCard } from './LiquidGlassCard';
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
          className="mx-0.5 inline-block rounded-md bg-[#007AFF]/12 dark:bg-[#0A84FF]/22 px-1.5 py-0.5 font-sans text-xs font-bold text-[#007AFF] dark:text-[#64B5FF]"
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

  const [showOutline, setShowOutline] = useState(true);
  const [showHighlights, setShowHighlights] = useState(true);
  const [clozeMode, setClozeMode] = useState(false);
  const [revealedBlanks, setRevealedBlanks] = useState<Record<string, boolean>>({});
  const [showTranslations, setShowTranslations] = useState(true);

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
                ? 'border-[#34C759] bg-[#34C759]/12 text-[#1B7A34] dark:text-[#30D158]'
                : 'border-dashed border-[#007AFF] bg-[#007AFF]/10 text-[#007AFF] dark:text-[#64B5FF]'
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
            className="rounded-md bg-[#FF9500]/20 dark:bg-[#FF9F0A]/28 px-1 py-0.5 font-semibold text-[#7A4700] dark:text-[#FFD48A]"
          >
            {part}
          </mark>
        );
      });
    }

    return text;
  };

  if (activeEssay) {
    const fullEnglishText = activeEssay.paragraphs
      .map((p) => p.sentences.map((s) => s.en).join(' '))
      .join(' ');
    const isPracticed = store.practicedEssays.includes(activeEssay.id);
    const isStarred = store.starredEssays.includes(activeEssay.id);

    return (
      <div className="space-y-4 pb-8 animate-fade-in">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              stopSpeak();
              setSelectedEssayId(null);
            }}
            className="apple-card inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-semibold active:scale-95"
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
              className="apple-card flex h-8 w-8 items-center justify-center rounded-full"
            >
              <Star
                className={`h-4 w-4 ${isStarred ? 'fill-[#FF9500] text-[#FF9500]' : 'text-slate-400'}`}
              />
            </button>
          </div>
        </div>

        <LiquidGlassCard
          refract
          variant="elevated"
          maxTilt={7}
          glassOptions={{ scale: -74, chroma: 5, blur: 8, border: 0.08 }}
          className="rounded-[26px] p-5 space-y-2"
        >
          <div className="flex items-center gap-2">
            <span className="rounded-lg bg-[#007AFF]/10 px-2 py-0.5 text-[11px] font-bold text-[#007AFF] dark:text-[#64B5FF]">
              {activeEssay.genre}
            </span>
            <span className="text-[11px] font-bold text-[#FF9500]">
              押题指数 {'★'.repeat(activeEssay.hotness)}
            </span>
          </div>
          <h2 className="text-[19px] font-bold leading-snug tracking-tight">
            {activeEssay.titleCn}
          </h2>
          <p className="font-editorial text-sm italic text-slate-400">{activeEssay.title}</p>
        </LiquidGlassCard>

        <div className="apple-card rounded-[20px] overflow-hidden">
          <button
            type="button"
            onClick={() => setShowOutline((v) => !v)}
            className="flex w-full items-center justify-between px-4 py-3.5 text-xs font-bold"
          >
            <span>真题 Directions 审题与三段提纲</span>
            {showOutline ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>

          {showOutline && (
            <div className="border-t border-black/[0.06] dark:border-white/[0.07] px-4 pb-4 pt-3 space-y-3 text-xs">
              <p className="rounded-2xl bg-black/[0.03] dark:bg-white/[0.05] p-3.5 font-editorial leading-relaxed">
                {activeEssay.examDirections}
              </p>
              <p className="leading-relaxed text-[#7A4700] dark:text-[#FFD080] bg-[#FF9500]/10 rounded-2xl p-3.5">
                <strong>审题破题：</strong>
                {activeEssay.analysis}
              </p>
              <div className="space-y-1.5">
                {activeEssay.outline.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2 rounded-2xl bg-[#007AFF]/[0.06] dark:bg-[#0A84FF]/12 px-3 py-2"
                  >
                    <span className="shrink-0 font-bold text-[#007AFF] dark:text-[#64B5FF]">
                      {item.part}：
                    </span>
                    <span className="text-slate-600 dark:text-slate-300">{item.point}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setClozeMode(false);
              setShowHighlights((h) => !h);
            }}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold ${
              showHighlights && !clozeMode
                ? 'bg-[#FF9500] text-white'
                : 'apple-card text-slate-600 dark:text-slate-300'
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
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold ${
              clozeMode
                ? 'bg-[#007AFF] dark:bg-[#0A84FF] text-white'
                : 'apple-card text-slate-600 dark:text-slate-300'
            }`}
          >
            <EyeOff className="h-3.5 w-3.5" />
            <span>{clozeMode ? '退出挖空背诵' : '挖空背诵模式'}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowTranslations((t) => !t)}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold ${
              showTranslations
                ? 'bg-[#34C759] text-white'
                : 'apple-card text-slate-600 dark:text-slate-300'
            }`}
          >
            <Languages className="h-3.5 w-3.5" />
            <span>逐句译文</span>
          </button>

          {clozeMode && Object.keys(revealedBlanks).length > 0 && (
            <button
              type="button"
              onClick={() => setRevealedBlanks({})}
              className="inline-flex items-center gap-1 rounded-full bg-black/[0.06] dark:bg-white/[0.1] px-2.5 py-1.5 text-xs font-semibold"
            >
              <RotateCcw className="h-3 w-3" />
              <span>重新遮盖</span>
            </button>
          )}
        </div>

        <div className="space-y-3">
          {activeEssay.paragraphs.map((para, pIdx) => {
            const paraText = para.sentences.map((s) => s.en).join(' ');
            return (
              <LiquidGlassCard key={pIdx} maxTilt={3.5} className="rounded-[24px] p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#007AFF] dark:text-[#64B5FF]">
                    {para.role}
                  </span>
                  <SpeakButton id={`para-${activeEssay.id}-${pIdx}`} text={paraText} label="本段" />
                </div>

                <div className="space-y-2.5">
                  {para.sentences.map((sent, sIdx) => (
                    <div key={sIdx} className="space-y-1">
                      <p className="font-editorial text-[15px] leading-[1.74]">
                        {renderSentenceText(
                          sent.en,
                          sent.highlightPhrases,
                          activeEssay.clozeTargets,
                          `${pIdx}-${sIdx}`
                        )}
                      </p>
                      {showTranslations && (
                        <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400 pl-2.5 border-l-2 border-black/10 dark:border-white/15">
                          {sent.zh}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </LiquidGlassCard>
            );
          })}
        </div>

        <div className="apple-card rounded-[24px] p-4 space-y-2.5">
          <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            本篇必背黄金词伙
          </h3>
          <div className="space-y-2">
            {activeEssay.vocabHighlights.map((vh, i) => (
              <div
                key={i}
                className="flex items-center justify-between gap-2 rounded-2xl bg-black/[0.03] dark:bg-white/[0.05] px-3.5 py-2.5"
              >
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#007AFF] dark:text-[#64B5FF]">{vh.phrase}</p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">{vh.meaning}</p>
                </div>
                <SpeakButton id={`vh-${activeEssay.id}-${i}`} text={vh.phrase} />
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => togglePracticedEssay(activeEssay.id)}
          className={`flex w-full items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-bold transition-all active:scale-[0.98] ${
            isPracticed
              ? 'bg-[#34C759] text-white'
              : 'bg-[#007AFF] dark:bg-[#0A84FF] text-white shadow-sm'
          }`}
        >
          <CheckCircle2 className="h-4 w-4" />
          <span>{isPracticed ? '已完成本篇范文精读打卡' : '打卡标记：已精读本篇范文'}</span>
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4 pb-6 animate-fade-in">
      <div className="grid grid-cols-2 rounded-[14px] bg-black/[0.06] dark:bg-white/[0.09] p-1">
        <button
          type="button"
          onClick={() => setSubTab('essays')}
          className={`rounded-[11px] py-2 text-xs font-bold transition-all ${
            subTab === 'essays'
              ? 'bg-white dark:bg-[#2C2C2E] text-[#1C1C1E] dark:text-white shadow-xs'
              : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          热点押题范文 ({PREDICTED_ESSAYS.length})
        </button>
        <button
          type="button"
          onClick={() => setSubTab('templates')}
          className={`rounded-[11px] py-2 text-xs font-bold transition-all ${
            subTab === 'templates'
              ? 'bg-white dark:bg-[#2C2C2E] text-[#1C1C1E] dark:text-white shadow-xs'
              : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          万能高分模板 ({ESSAY_TEMPLATES.length})
        </button>
      </div>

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
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                  genreFilter === chip.id
                    ? 'bg-[#007AFF] dark:bg-[#0A84FF] text-white'
                    : 'apple-card text-slate-600 dark:text-slate-300'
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
                <LiquidGlassCard
                  key={essay.id}
                  maxTilt={7}
                  role="button"
                  tabIndex={0}
                  onClick={() => {
                    setSelectedEssayId(essay.id);
                    setClozeMode(false);
                    setRevealedBlanks({});
                  }}
                  className="rounded-[24px] p-4 cursor-pointer"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="rounded-lg bg-[#007AFF]/10 px-2 py-0.5 text-[10px] font-bold text-[#007AFF] dark:text-[#64B5FF]">
                        押题 {String(idx + 1).padStart(2, '0')} · {essay.genre}
                      </span>
                      <span className="text-[10px] font-bold text-[#FF9500]">
                        {'★'.repeat(essay.hotness)}
                      </span>
                      {practiced && (
                        <span className="inline-flex items-center gap-0.5 rounded-lg bg-[#34C759]/12 px-1.5 py-0.5 text-[10px] font-bold text-[#1B7A34] dark:text-[#30D158]">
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
                          starred ? 'fill-[#FF9500] text-[#FF9500]' : 'text-slate-400'
                        }`}
                      />
                    </button>
                  </div>

                  <h3 className="mt-2 text-[15.5px] font-bold">{essay.titleCn}</h3>
                  <p className="mt-0.5 font-editorial text-xs italic text-slate-400">{essay.title}</p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400 line-clamp-2">
                    {essay.analysis}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {essay.vocabHighlights.slice(0, 3).map((vh, i) => (
                      <span
                        key={i}
                        className="rounded-lg bg-black/[0.04] dark:bg-white/[0.07] px-2 py-0.5 text-[10px] font-semibold text-slate-600 dark:text-slate-300"
                      >
                        {vh.phrase}
                      </span>
                    ))}
                  </div>
                </LiquidGlassCard>
              );
            })}
          </div>
        </div>
      )}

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
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                  tplCategory === chip.id
                    ? 'bg-[#007AFF] dark:bg-[#0A84FF] text-white'
                    : 'apple-card text-slate-600 dark:text-slate-300'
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
                <div key={tpl.id} className="apple-card rounded-[20px] p-4 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <span className="rounded-md bg-black/[0.05] dark:bg-white/[0.08] px-2 py-0.5 text-[10px] font-bold text-slate-500 dark:text-slate-400">
                        {tpl.category}
                      </span>
                      <span
                        className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${
                          tpl.level === '惊艳提分'
                            ? 'bg-[#FF9500]/15 text-[#B25E00] dark:text-[#FF9F0A]'
                            : 'bg-[#34C759]/12 text-[#1B7A34] dark:text-[#30D158]'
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
                        className="rounded-full bg-black/[0.05] dark:bg-white/[0.08] p-1.5 text-slate-600 dark:text-slate-300"
                      >
                        {isCopied ? (
                          <Check className="h-3.5 w-3.5 text-[#34C759]" />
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
                            starred ? 'fill-[#FF9500] text-[#FF9500]' : 'text-slate-400'
                          }`}
                        />
                      </button>
                    </div>
                  </div>

                  <p className="font-editorial text-[14.5px] leading-relaxed">
                    {renderTemplateWithSlots(tpl.en)}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-300">{tpl.zh}</p>
                  <p className="text-[11px] text-slate-400">📌 适用场景：{tpl.usage}</p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
