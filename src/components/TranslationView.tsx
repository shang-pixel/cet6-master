import React, { useEffect, useMemo, useState } from 'react';
import {
  Star,
  Eye,
  EyeOff,
  Search,
  Lightbulb,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  PenLine,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  TRANSLATION_PHRASES,
  TRANSLATION_SENTENCES,
  TRANSLATION_TOPICS,
} from '../data/translations';
import { SpeakButton } from './SpeakButton';
import type { TranslationTopic } from '../types';

type TransSubTab = 'phrases' | 'sentences';

interface TranslationViewProps {
  initialSubTab?: string;
}

function renderHighlightedSentence(sentence: string, keywords: { zh: string; en: string }[]) {
  // Highlight clean literal matches of keyword English phrases inside the reference translation
  const phrases = keywords
    .map((k) => k.en)
    .filter((en) => en && !en.includes('...'))
    .sort((a, b) => b.length - a.length);

  if (phrases.length === 0) return sentence;

  const escaped = phrases.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const regex = new RegExp(`(${escaped.join('|')})`, 'gi');
  const parts = sentence.split(regex);

  return parts.map((part, idx) => {
    const isHit = phrases.some((p) => p.toLowerCase() === part.toLowerCase());
    if (!isHit) return <React.Fragment key={idx}>{part}</React.Fragment>;
    return (
      <mark
        key={idx}
        className="rounded bg-amber-200/75 dark:bg-amber-500/30 px-1 py-0.5 font-semibold text-amber-950 dark:text-amber-200"
      >
        {part}
      </mark>
    );
  });
}

export const TranslationView: React.FC<TranslationViewProps> = ({ initialSubTab }) => {
  const {
    store,
    toggleStarPhrase,
    toggleStarSentence,
    toggleMasteredSentence,
    recordTranslationPractice,
  } = useApp();

  const [subTab, setSubTab] = useState<TransSubTab>(
    initialSubTab === 'sentences' ? 'sentences' : 'phrases'
  );

  // Phrase mode state
  const [phraseTopic, setPhraseTopic] = useState<'all' | 'starred' | TranslationTopic>('all');
  const [phraseQuery, setPhraseQuery] = useState('');
  const [maskEnglish, setMaskEnglish] = useState(false);
  const [peekedPhraseIds, setPeekedPhraseIds] = useState<Record<string, boolean>>({});

  // Sentence self-test state
  const [sentenceTopic, setSentenceTopic] = useState<'all' | 'starred' | Exclude<TranslationTopic, '万能句型'>>('all');
  const [sentenceIdx, setSentenceIdx] = useState(0);
  const [showHints, setShowHints] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const [showDraftPad, setShowDraftPad] = useState(false);
  const [userDraft, setUserDraft] = useState('');

  useEffect(() => {
    if (initialSubTab === 'sentences') setSubTab('sentences');
    else if (initialSubTab === 'phrases') setSubTab('phrases');
  }, [initialSubTab]);

  const filteredPhrases = useMemo(() => {
    const q = phraseQuery.trim().toLowerCase();
    return TRANSLATION_PHRASES.filter((item) => {
      if (phraseTopic === 'starred' && !store.starredPhrases.includes(item.id)) return false;
      if (phraseTopic !== 'all' && phraseTopic !== 'starred' && item.topic !== phraseTopic)
        return false;
      if (!q) return true;
      return (
        item.zh.toLowerCase().includes(q) ||
        item.en.toLowerCase().includes(q) ||
        (item.note?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [phraseTopic, phraseQuery, store.starredPhrases]);

  const filteredSentences = useMemo(() => {
    return TRANSLATION_SENTENCES.filter((s) => {
      if (sentenceTopic === 'starred') return store.starredSentences.includes(s.id);
      if (sentenceTopic === 'all') return true;
      return s.topic === sentenceTopic;
    });
  }, [sentenceTopic, store.starredSentences]);

  const safeSentenceIdx =
    filteredSentences.length > 0 ? Math.min(sentenceIdx, filteredSentences.length - 1) : 0;
  const activeSentence = filteredSentences[safeSentenceIdx] ?? null;

  const selectSentenceAt = (idx: number) => {
    setSentenceIdx(idx);
    setShowHints(false);
    setShowAnswer(false);
    setUserDraft('');
  };

  const handleRevealSentence = () => {
    if (!showAnswer) {
      setShowAnswer(true);
      recordTranslationPractice();
    } else {
      setShowAnswer(false);
    }
  };

  return (
    <div className="space-y-4 pb-6 animate-fade-in">
      {/* Top Switcher */}
      <div className="grid grid-cols-2 rounded-2xl bg-stone-200/70 dark:bg-slate-800/80 p-1">
        <button
          type="button"
          onClick={() => setSubTab('phrases')}
          className={`rounded-xl py-2 text-xs font-bold transition-all ${
            subTab === 'phrases'
              ? 'bg-white dark:bg-slate-900 text-indigo-700 dark:text-indigo-300 shadow-sm'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          高频短语 ({TRANSLATION_PHRASES.length})
        </button>
        <button
          type="button"
          onClick={() => setSubTab('sentences')}
          className={`rounded-xl py-2 text-xs font-bold transition-all ${
            subTab === 'sentences'
              ? 'bg-white dark:bg-slate-900 text-indigo-700 dark:text-indigo-300 shadow-sm'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          真题整句自测 ({TRANSLATION_SENTENCES.length})
        </button>
      </div>

      {/* MODE 1: HIGH-FREQUENCY PHRASES */}
      {subTab === 'phrases' && (
        <div className="space-y-3">
          {/* Search + Self-test mask toggle */}
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={phraseQuery}
                onChange={(e) => setPhraseQuery(e.target.value)}
                placeholder="搜“改革开放”“双碳”“非遗”..."
                className="w-full rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-2.5 pl-9 pr-3 text-xs outline-none focus:border-indigo-500"
              />
            </div>
            <button
              type="button"
              onClick={() => {
                setMaskEnglish((m) => !m);
                setPeekedPhraseIds({});
              }}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-2xl px-3 py-2.5 text-xs font-bold transition-colors ${
                maskEnglish
                  ? 'bg-amber-500 text-white'
                  : 'bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 text-slate-700 dark:text-slate-200'
              }`}
            >
              {maskEnglish ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
              <span>{maskEnglish ? '显示英文' : '遮盖自测'}</span>
            </button>
          </div>

          {/* Topic filter chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {[
              { id: 'all' as const, label: '全部主题' },
              { id: 'starred' as const, label: `已收藏 (${store.starredPhrases.length})` },
              ...TRANSLATION_TOPICS.map((t) => ({ id: t, label: t })),
            ].map((chip) => (
              <button
                key={chip.id}
                type="button"
                onClick={() => setPhraseTopic(chip.id)}
                className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold ${
                  phraseTopic === chip.id
                    ? 'bg-indigo-600 text-white'
                    : 'bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                {chip.label}
              </button>
            ))}
          </div>

          {/* Phrase list */}
          <div className="space-y-2.5">
            {filteredPhrases.length === 0 ? (
              <div className="rounded-2xl bg-white dark:bg-slate-900 border border-stone-200/70 dark:border-slate-800 p-8 text-center text-xs text-slate-400">
                暂无匹配的翻译短语。
              </div>
            ) : (
              filteredPhrases.map((phrase) => {
                const isStarred = store.starredPhrases.includes(phrase.id);
                const isHidden = maskEnglish && !peekedPhraseIds[phrase.id];
                return (
                  <div
                    key={phrase.id}
                    onClick={() => {
                      if (maskEnglish) {
                        setPeekedPhraseIds((prev) => ({ ...prev, [phrase.id]: !prev[phrase.id] }));
                      }
                    }}
                    className="rounded-2xl bg-white dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800 p-3.5 transition-all"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <span className="rounded-md bg-stone-100 dark:bg-slate-800 px-1.5 py-0.5 text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                            {phrase.topic}
                          </span>
                          {phrase.freq === 5 && (
                            <span className="text-[10px] font-bold text-amber-600 dark:text-amber-400">
                              ★ 必考
                            </span>
                          )}
                        </div>
                        <p className="mt-1.5 text-[15px] font-bold text-slate-900 dark:text-white">
                          {phrase.zh}
                        </p>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        {!isHidden && <SpeakButton id={`tp-${phrase.id}`} text={phrase.en} />}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleStarPhrase(phrase.id);
                          }}
                          aria-label="收藏短语"
                          className="p-1.5"
                        >
                          <Star
                            className={`h-4 w-4 ${
                              isStarred ? 'fill-amber-400 text-amber-400' : 'text-slate-400'
                            }`}
                          />
                        </button>
                      </div>
                    </div>

                    {isHidden ? (
                      <div className="mt-2.5 rounded-xl border border-dashed border-amber-300 dark:border-amber-800 bg-amber-50/50 dark:bg-amber-950/20 px-3 py-2 text-xs font-medium text-amber-700 dark:text-amber-300">
                        轻触核对英文译法...
                      </div>
                    ) : (
                      <div className="mt-2 space-y-1">
                        <p className="text-sm font-semibold text-indigo-700 dark:text-indigo-300">
                          {phrase.en}
                        </p>
                        {phrase.note && (
                          <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                            💡 {phrase.note}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* MODE 2: FULL-SENTENCE INTERACTIVE SELF-TEST */}
      {subTab === 'sentences' && (
        <div className="space-y-3.5">
          {/* Topic chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {[
              { id: 'all' as const, label: '全部真题句' },
              { id: 'starred' as const, label: `已收藏 (${store.starredSentences.length})` },
              ...(
                ['政策与经济', '科技与创新', '文化与传统', '生态与环保', '教育与民生'] as const
              ).map((t) => ({ id: t, label: t })),
            ].map((chip) => (
              <button
                key={chip.id}
                type="button"
                onClick={() => {
                  setSentenceTopic(chip.id);
                  selectSentenceAt(0);
                }}
                className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold ${
                  sentenceTopic === chip.id
                    ? 'bg-indigo-600 text-white'
                    : 'bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                {chip.label}
              </button>
            ))}
          </div>

          {!activeSentence ? (
            <div className="rounded-3xl bg-white dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800 p-8 text-center text-xs text-slate-400">
              当前筛选下还没有收藏的翻译句，切回“全部真题句”开始练习吧。
            </div>
          ) : (
            <>
              {/* Practice Card */}
              <div className="rounded-3xl bg-white dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800 p-5 shadow-sm space-y-4">
                {/* Header */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="rounded-lg bg-indigo-50 dark:bg-indigo-950/70 px-2 py-0.5 text-[11px] font-semibold text-indigo-700 dark:text-indigo-300">
                      {activeSentence.topic}
                    </span>
                    <span className="rounded-lg bg-stone-100 dark:bg-slate-800 px-2 py-0.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      难度 {'●'.repeat(activeSentence.difficulty)}
                      {'○'.repeat(3 - activeSentence.difficulty)}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-xs font-semibold text-slate-400 mr-1">
                      {safeSentenceIdx + 1}/{filteredSentences.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleStarSentence(activeSentence.id)}
                      aria-label="收藏该句"
                      className="p-1.5"
                    >
                      <Star
                        className={`h-4 w-4 ${
                          store.starredSentences.includes(activeSentence.id)
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-slate-400'
                        }`}
                      />
                    </button>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-indigo-700 dark:text-indigo-300">
                    {activeSentence.title}
                  </h3>
                  <p className="mt-2 text-[16px] font-semibold leading-relaxed text-slate-900 dark:text-white">
                    {activeSentence.zh}
                  </p>
                </div>

                {/* Self-test helpers: Keyword Hints + Draft Scratchpad */}
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setShowHints((h) => !h)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                      showHints
                        ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300'
                        : 'bg-stone-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>{showHints ? '收起核心词提示' : '核心词提示'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowDraftPad((d) => !d)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                      showDraftPad
                        ? 'bg-indigo-100 dark:bg-indigo-950/60 text-indigo-800 dark:text-indigo-300'
                        : 'bg-stone-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    <PenLine className="h-3.5 w-3.5" />
                    <span>{showDraftPad ? '收起自译区' : '自己试译'}</span>
                  </button>
                </div>

                {showHints && (
                  <div className="flex flex-wrap gap-1.5 rounded-2xl bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200/60 dark:border-amber-900/40 p-3 animate-fade-in">
                    {activeSentence.keywords.map((kw, i) => (
                      <span
                        key={i}
                        className="rounded-lg bg-white dark:bg-slate-900 px-2 py-1 text-xs border border-amber-200/70 dark:border-amber-900/50"
                      >
                        <span className="text-slate-500 dark:text-slate-400">{kw.zh} → </span>
                        <strong className="text-amber-900 dark:text-amber-300">{kw.en}</strong>
                      </span>
                    ))}
                  </div>
                )}

                {showDraftPad && (
                  <textarea
                    rows={3}
                    value={userDraft}
                    onChange={(e) => setUserDraft(e.target.value)}
                    placeholder="试着用英文写出你的翻译，再点下方对照高分参考译文..."
                    className="w-full rounded-2xl border border-stone-200 dark:border-slate-700 bg-stone-50 dark:bg-slate-800/70 p-3 text-sm leading-relaxed outline-none focus:border-indigo-500"
                  />
                )}

                {/* Reveal Reference Answer */}
                <button
                  type="button"
                  onClick={handleRevealSentence}
                  className={`w-full rounded-2xl py-3 text-sm font-bold transition-all active:scale-[0.99] ${
                    showAnswer
                      ? 'bg-stone-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200'
                      : 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                  }`}
                >
                  {showAnswer ? '隐藏参考译文（重新自测）' : '查看高分参考译文与解析'}
                </button>

                {showAnswer && (
                  <div className="space-y-3 pt-2 border-t border-stone-100 dark:border-slate-800 animate-fade-in">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-indigo-700 dark:text-indigo-400">
                        高分参考译文（黄色为得分点）
                      </span>
                      <SpeakButton
                        id={`ts-${activeSentence.id}`}
                        text={activeSentence.en}
                        label="朗读"
                      />
                    </div>
                    <p className="font-editorial text-[15px] leading-relaxed text-slate-800 dark:text-slate-100 rounded-2xl bg-stone-50 dark:bg-slate-800/60 p-3.5">
                      {renderHighlightedSentence(activeSentence.en, activeSentence.keywords)}
                    </p>

                    <div className="flex items-start gap-2 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200/70 dark:border-emerald-900/50 p-3">
                      <Lightbulb className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <p className="text-xs leading-relaxed text-emerald-950 dark:text-emerald-200">
                        <strong className="font-bold">翻译技巧：</strong>
                        {activeSentence.tip}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Navigation & Mastery Footer */}
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  disabled={safeSentenceIdx === 0}
                  onClick={() => selectSentenceAt(Math.max(0, safeSentenceIdx - 1))}
                  className="inline-flex items-center gap-1 rounded-2xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 px-3.5 py-2.5 text-xs font-bold disabled:opacity-40 active:scale-95"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>上一句</span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleMasteredSentence(activeSentence.id)}
                  className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-2xl py-2.5 text-xs font-bold transition-colors active:scale-95 ${
                    store.masteredSentences.includes(activeSentence.id)
                      ? 'bg-emerald-600 text-white'
                      : 'bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  <span>
                    {store.masteredSentences.includes(activeSentence.id)
                      ? '已攻克该句'
                      : '标记已攻克'}
                  </span>
                </button>

                <button
                  type="button"
                  disabled={safeSentenceIdx >= filteredSentences.length - 1}
                  onClick={() =>
                    selectSentenceAt(Math.min(filteredSentences.length - 1, safeSentenceIdx + 1))
                  }
                  className="inline-flex items-center gap-1 rounded-2xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 px-3.5 py-2.5 text-xs font-bold disabled:opacity-40 active:scale-95"
                >
                  <span>下一句</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              {/* Compact Sentence Jump Strip */}
              <div className="rounded-2xl bg-white dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800 p-3">
                <p className="text-[11px] font-bold text-slate-400 mb-2">快速切题（绿色=已攻克）</p>
                <div className="flex flex-wrap gap-1.5">
                  {filteredSentences.map((s, idx) => {
                    const mastered = store.masteredSentences.includes(s.id);
                    const isCurrent = idx === safeSentenceIdx;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => selectSentenceAt(idx)}
                        className={`h-7 min-w-[28px] rounded-lg px-2 text-xs font-bold transition-all ${
                          isCurrent
                            ? 'bg-indigo-600 text-white ring-2 ring-indigo-300 dark:ring-indigo-500/40'
                            : mastered
                            ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                            : 'bg-stone-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};
