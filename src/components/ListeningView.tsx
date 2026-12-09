import React, { useMemo, useState } from 'react';
import {
  Headphones,
  Play,
  Square,
  Star,
  Search,
  CheckCircle2,
  EyeOff,
  Eye,
  Languages,
  ArrowLeft,
  Check,
  X,
  RotateCcw,
  Mic,
  Volume2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { LISTENING_PASSAGES, LISTENING_PHRASES, LISTENING_SCENARIOS } from '../data/listening';
import { SpeakButton } from './SpeakButton';
import { LiquidGlassCard } from './LiquidGlassCard';
import type { ListeningPassage, ListeningScenario } from '../types';

type ListeningSubTab = 'passages' | 'phrases';

export const ListeningView: React.FC = () => {
  const {
    store,
    speakingId,
    speakingLineIndex,
    speak,
    speakSequence,
    stopSpeak,
    toggleStarListeningPhrase,
    toggleCompletedListening,
    recordListeningPractice,
  } = useApp();

  const [subTab, setSubTab] = useState<ListeningSubTab>('passages');
  const [scenarioFilter, setScenarioFilter] = useState<'all' | 'starred' | ListeningScenario>('all');
  const [selectedPassageId, setSelectedPassageId] = useState<string | null>(null);

  // Phrase sub-tab state
  const [phraseQuery, setPhraseQuery] = useState('');
  const [blindModePhrases, setBlindModePhrases] = useState(false);
  const [peekedPhraseIds, setPeekedPhraseIds] = useState<Record<string, boolean>>({});

  // Passage player state
  const [playRate, setPlayRate] = useState<number>(0.95);
  const [shadowingMode, setShadowingMode] = useState(false);
  const [hideScript, setHideScript] = useState(false);
  const [dictationMode, setDictationMode] = useState(false);
  const [showCn, setShowCn] = useState(true);
  const [revealedBlanks, setRevealedBlanks] = useState<Record<string, boolean>>({});
  const [pickedAnswer, setPickedAnswer] = useState<number | null>(null);

  const activePassage: ListeningPassage | null = useMemo(
    () => LISTENING_PASSAGES.find((p) => p.id === selectedPassageId) ?? null,
    [selectedPassageId]
  );

  const filteredPassages = useMemo(() => {
    return LISTENING_PASSAGES.filter((p) => {
      if (scenarioFilter === 'all' || scenarioFilter === 'starred') return true;
      return p.scenario === scenarioFilter;
    });
  }, [scenarioFilter]);

  const filteredPhrases = useMemo(() => {
    const q = phraseQuery.trim().toLowerCase();
    return LISTENING_PHRASES.filter((item) => {
      if (scenarioFilter === 'starred' && !store.starredListeningPhrases.includes(item.id))
        return false;
      if (scenarioFilter !== 'all' && scenarioFilter !== 'starred' && item.scenario !== scenarioFilter)
        return false;
      if (!q) return true;
      return (
        item.en.toLowerCase().includes(q) ||
        item.zh.toLowerCase().includes(q) ||
        item.tip.toLowerCase().includes(q)
      );
    });
  }, [phraseQuery, scenarioFilter, store.starredListeningPhrases]);

  const openPassage = (id: string) => {
    stopSpeak();
    setSelectedPassageId(id);
    setHideScript(false);
    setDictationMode(false);
    setRevealedBlanks({});
    setPickedAnswer(null);
  };

  const renderLineEn = (text: string, blanks: string[] | undefined, lineKey: string) => {
    if (!dictationMode || !blanks || blanks.length === 0) return text;
    const sorted = [...blanks].sort((a, b) => b.length - a.length);
    const regex = new RegExp(
      `(${sorted.map((s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`,
      'gi'
    );
    const parts = text.split(regex);
    return parts.map((part, idx) => {
      const hit = sorted.some((b) => b.toLowerCase() === part.toLowerCase());
      if (!hit) return <React.Fragment key={idx}>{part}</React.Fragment>;
      const bKey = `${lineKey}-${idx}`;
      const open = !!revealedBlanks[bKey];
      return (
        <button
          key={idx}
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setRevealedBlanks((prev) => ({ ...prev, [bKey]: !prev[bKey] }));
          }}
          className={`mx-0.5 inline-block rounded-lg border px-2 py-0.5 font-sans text-xs font-bold transition-all ${
            open
              ? 'border-[#34C759] bg-[#34C759]/12 text-[#1B7A34] dark:text-[#30D158]'
              : 'border-dashed border-[#007AFF] bg-[#007AFF]/10 text-[#007AFF] dark:text-[#64B5FF]'
          }`}
        >
          {open ? part : '听写核对'}
        </button>
      );
    });
  };

  // DETAIL PASSAGE PLAYER STUDIO
  if (activePassage) {
    const seqId = `listen-seq-${activePassage.id}`;
    const isPlayingAll = speakingId === seqId;
    const isDone = store.completedListeningIds.includes(activePassage.id);

    const handlePlayFull = () => {
      if (!isPlayingAll) {
        recordListeningPractice();
      }
      speakSequence(
        seqId,
        activePassage.lines.map((l) => l.en),
        playRate,
        shadowingMode ? 2200 : 550
      );
    };

    return (
      <div className="space-y-4 pb-6 animate-fade-in">
        {/* Top Navigation Row */}
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              stopSpeak();
              setSelectedPassageId(null);
            }}
            className="apple-card inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-semibold active:scale-95"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>返回听力列表</span>
          </button>

          <span className="rounded-full bg-[#007AFF]/10 px-3 py-1 text-[11px] font-bold text-[#007AFF] dark:text-[#64B5FF]">
            {activePassage.type} · {activePassage.scenario}
          </span>
        </div>

        {/* Apple Podcasts-style Liquid Glass Player Card */}
        <LiquidGlassCard
          refract
          variant="elevated"
          maxTilt={6.5}
          glassOptions={{ scale: -78, chroma: 5, blur: 8, border: 0.08 }}
          className="rounded-[26px] p-5 space-y-4"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h2 className="text-[18px] font-bold leading-snug tracking-tight">
                {activePassage.titleCn}
              </h2>
              <p className="mt-0.5 font-editorial text-xs italic text-slate-400">
                {activePassage.title}
              </p>
            </div>
            <button
              type="button"
              onClick={handlePlayFull}
              aria-label={isPlayingAll ? '停止播放' : '播放全文'}
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full shadow-md transition-transform active:scale-95 ${
                isPlayingAll
                  ? 'bg-[#FF3B30] text-white'
                  : 'bg-[#007AFF] dark:bg-[#0A84FF] text-white'
              }`}
            >
              {isPlayingAll ? (
                <Square className="h-4 w-4 fill-current" />
              ) : (
                <Play className="h-5 w-5 fill-current ml-0.5" />
              )}
            </button>
          </div>

          {/* Speed & Shadowing Controls */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-black/[0.06] dark:border-white/[0.07]">
            <div className="flex items-center rounded-xl bg-black/[0.05] dark:bg-white/[0.08] p-0.5">
              {[
                { rate: 0.75, label: '0.75x 精听' },
                { rate: 0.95, label: '1.0x 原速' },
                { rate: 1.15, label: '1.15x 提速' },
              ].map((opt) => (
                <button
                  key={opt.rate}
                  type="button"
                  onClick={() => {
                    stopSpeak();
                    setPlayRate(opt.rate);
                  }}
                  className={`rounded-[9px] px-2.5 py-1 text-[11px] font-semibold tabular-nums transition-all ${
                    playRate === opt.rate
                      ? 'bg-white dark:bg-[#2C2C2E] text-[#1C1C1E] dark:text-white shadow-xs'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                stopSpeak();
                setShadowingMode((s) => !s);
              }}
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-bold transition-colors ${
                shadowingMode
                  ? 'bg-[#FF9500] text-white'
                  : 'bg-black/[0.05] dark:bg-white/[0.08] text-slate-600 dark:text-slate-300'
              }`}
            >
              <Mic className="h-3.5 w-3.5" />
              <span>{shadowingMode ? '跟读停顿 2.2s 已开' : '跟读句间停顿'}</span>
            </button>
          </div>

          {/* Display Mode Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setHideScript((v) => !v)}
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold ${
                hideScript
                  ? 'bg-[#5856D6] text-white'
                  : 'bg-black/[0.05] dark:bg-white/[0.08] text-slate-600 dark:text-slate-300'
              }`}
            >
              {hideScript ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
              <span>{hideScript ? '显示英文原文' : '盲听训练'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setHideScript(false);
                setDictationMode((d) => !d);
                setRevealedBlanks({});
              }}
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold ${
                dictationMode && !hideScript
                  ? 'bg-[#007AFF] text-white'
                  : 'bg-black/[0.05] dark:bg-white/[0.08] text-slate-600 dark:text-slate-300'
              }`}
            >
              <Headphones className="h-3.5 w-3.5" />
              <span>{dictationMode ? '退出听写填空' : '听写挖空'}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowCn((c) => !c)}
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold ${
                showCn
                  ? 'bg-[#34C759] text-white'
                  : 'bg-black/[0.05] dark:bg-white/[0.08] text-slate-600 dark:text-slate-300'
              }`}
            >
              <Languages className="h-3.5 w-3.5" />
              <span>中文译文</span>
            </button>

            {dictationMode && Object.keys(revealedBlanks).length > 0 && (
              <button
                type="button"
                onClick={() => setRevealedBlanks({})}
                className="inline-flex items-center gap-1 rounded-full bg-black/[0.06] dark:bg-white/[0.1] px-2.5 py-1.5 text-xs font-semibold"
              >
                <RotateCcw className="h-3 w-3" />
                <span>重置</span>
              </button>
            )}
          </div>
        </LiquidGlassCard>

        {/* Synced Interactive Transcript */}
        {hideScript ? (
          <div className="apple-card rounded-[24px] p-8 text-center space-y-2.5">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#5856D6]/12 text-[#5856D6] dark:text-[#8E8DFF]">
              <Headphones className="h-7 w-7" />
            </div>
            <p className="text-sm font-bold">盲听模式进行中</p>
            <p className="text-xs text-slate-400">
              点击上方播放键先完整听 1–2 遍，捕捉核心观点与转折信号，再作答下方真题选择题。
            </p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {activePassage.lines.map((line, idx) => {
              const lineSpeakId = `listen-line-${activePassage.id}-${idx}`;
              const isHighlighted =
                (isPlayingAll && speakingLineIndex === idx) || speakingId === lineSpeakId;
              return (
                <div
                  key={idx}
                  onClick={() => speak(lineSpeakId, line.en, playRate)}
                  className={`apple-card rounded-[20px] p-4 transition-all cursor-pointer active:scale-[0.995] ${
                    isHighlighted
                      ? 'ring-2 ring-[#007AFF] bg-[#007AFF]/[0.05] dark:bg-[#0A84FF]/[0.12]'
                      : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-2.5">
                    <div className="min-w-0 flex-1 space-y-1.5">
                      {line.speaker && (
                        <span className="inline-block rounded-md bg-black/[0.05] dark:bg-white/[0.08] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                          {line.speaker}
                        </span>
                      )}
                      <p className="font-editorial text-[15px] leading-[1.68] text-[#1C1C1E] dark:text-[#F2F2F7]">
                        {renderLineEn(line.en, line.blanks, `${activePassage.id}-${idx}`)}
                      </p>
                      {showCn && (
                        <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                          {line.zh}
                        </p>
                      )}
                    </div>
                    <div
                      className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                        isHighlighted
                          ? 'bg-[#007AFF] text-white'
                          : 'bg-black/[0.04] dark:bg-white/[0.08] text-slate-400'
                      }`}
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* CET-6 Listening Comprehension Question */}
        <LiquidGlassCard maxTilt={4.5} className="rounded-[24px] p-5 space-y-3.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#007AFF] dark:text-[#64B5FF]">
              真题听力理解自测
            </span>
            <SpeakButton
              id={`listen-q-${activePassage.id}`}
              text={activePassage.question.prompt}
              label="听题干"
              rateOverride={playRate}
            />
          </div>
          <p className="text-[14.5px] font-semibold leading-relaxed">
            {activePassage.question.prompt}
          </p>
          <div className="space-y-2">
            {activePassage.question.options.map((opt, idx) => {
              const isPicked = pickedAnswer === idx;
              const isCorrect = idx === activePassage.question.answerIndex;
              let cls =
                'bg-black/[0.03] dark:bg-white/[0.05] border-transparent text-[#1C1C1E] dark:text-[#F2F2F7]';
              if (pickedAnswer !== null) {
                if (isCorrect) {
                  cls =
                    'bg-[#34C759]/12 border-[#34C759] text-[#1B7A34] dark:text-[#30D158]';
                } else if (isPicked) {
                  cls =
                    'bg-[#FF3B30]/12 border-[#FF3B30] text-[#D70015] dark:text-[#FF6961]';
                }
              }
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    if (pickedAnswer === null) {
                      setPickedAnswer(idx);
                      recordListeningPractice();
                    }
                  }}
                  className={`flex w-full items-center justify-between gap-2 rounded-2xl border px-3.5 py-3 text-left text-xs font-semibold transition-all active:scale-[0.99] ${cls}`}
                >
                  <span>
                    <strong className="mr-1.5 opacity-70">{String.fromCharCode(65 + idx)}.</strong>
                    {opt}
                  </span>
                  {pickedAnswer !== null && isCorrect && (
                    <Check className="h-4 w-4 shrink-0 text-[#34C759]" />
                  )}
                  {pickedAnswer !== null && isPicked && !isCorrect && (
                    <X className="h-4 w-4 shrink-0 text-[#FF3B30]" />
                  )}
                </button>
              );
            })}
          </div>
          {pickedAnswer !== null && (
            <div className="rounded-2xl bg-[#007AFF]/[0.07] dark:bg-[#0A84FF]/12 p-3.5 text-xs leading-relaxed text-slate-700 dark:text-slate-200 animate-fade-in">
              <strong className="text-[#007AFF] dark:text-[#64B5FF]">考点解析：</strong>
              {activePassage.question.explanation}
            </div>
          )}
        </LiquidGlassCard>

        {/* Complete Button */}
        <button
          type="button"
          onClick={() => toggleCompletedListening(activePassage.id)}
          className={`flex w-full items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-bold transition-all active:scale-[0.98] ${
            isDone
              ? 'bg-[#34C759] text-white'
              : 'bg-[#007AFF] dark:bg-[#0A84FF] text-white shadow-sm'
          }`}
        >
          <CheckCircle2 className="h-4 w-4" />
          <span>{isDone ? '已完成本篇精听打卡' : '打卡标记：已完成本篇精听'}</span>
        </button>
      </div>
    );
  }

  // MAIN LISTENING HOME
  return (
    <div className="space-y-4 pb-6 animate-fade-in">
      {/* Apple Segmented Control */}
      <div className="grid grid-cols-2 rounded-[14px] bg-black/[0.06] dark:bg-white/[0.09] p-1">
        <button
          type="button"
          onClick={() => setSubTab('passages')}
          className={`rounded-[11px] py-2 text-xs font-bold transition-all ${
            subTab === 'passages'
              ? 'bg-white dark:bg-[#2C2C2E] text-[#1C1C1E] dark:text-white shadow-xs'
              : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          精听与跟读 ({LISTENING_PASSAGES.length})
        </button>
        <button
          type="button"
          onClick={() => setSubTab('phrases')}
          className={`rounded-[11px] py-2 text-xs font-bold transition-all ${
            subTab === 'phrases'
              ? 'bg-white dark:bg-[#2C2C2E] text-[#1C1C1E] dark:text-white shadow-xs'
              : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          听力高频短语 ({LISTENING_PHRASES.length})
        </button>
      </div>

      {/* Scenario Filter Chips */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
        {[
          { id: 'all' as const, label: '全部场景' },
          ...(subTab === 'phrases'
            ? [{ id: 'starred' as const, label: `已收藏 (${store.starredListeningPhrases.length})` }]
            : []),
          ...LISTENING_SCENARIOS.map((s) => ({ id: s, label: s })),
        ].map((chip) => (
          <button
            key={chip.id}
            type="button"
            onClick={() => setScenarioFilter(chip.id)}
            className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
              scenarioFilter === chip.id
                ? 'bg-[#007AFF] dark:bg-[#0A84FF] text-white shadow-xs'
                : 'apple-card text-slate-600 dark:text-slate-300'
            }`}
          >
            {chip.label}
          </button>
        ))}
      </div>

      {/* SUBTAB 1: PASSAGES */}
      {subTab === 'passages' && (
        <div className="space-y-3">
          {filteredPassages.map((p, idx) => {
            const done = store.completedListeningIds.includes(p.id);
            return (
              <LiquidGlassCard
                key={p.id}
                maxTilt={7}
                role="button"
                tabIndex={0}
                onClick={() => openPassage(p.id)}
                className="rounded-[24px] p-4 cursor-pointer"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="rounded-lg bg-[#007AFF]/10 px-2 py-0.5 text-[10px] font-bold text-[#007AFF] dark:text-[#64B5FF]">
                        {String(idx + 1).padStart(2, '0')} · {p.type}
                      </span>
                      <span className="rounded-lg bg-black/[0.05] dark:bg-white/[0.08] px-2 py-0.5 text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                        {p.scenario}
                      </span>
                      <span className="text-[10px] font-semibold text-[#FF9500]">
                        {'★'.repeat(p.difficulty + 2)}
                      </span>
                      {done && (
                        <span className="inline-flex items-center gap-0.5 rounded-lg bg-[#34C759]/12 px-1.5 py-0.5 text-[10px] font-bold text-[#1B7A34] dark:text-[#30D158]">
                          <CheckCircle2 className="h-3 w-3" />
                          已精听
                        </span>
                      )}
                    </div>
                    <h3 className="text-[15px] font-bold leading-snug">{p.titleCn}</h3>
                    <p className="font-editorial text-xs italic text-slate-400 truncate">{p.title}</p>
                  </div>
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#007AFF]/10 text-[#007AFF] dark:text-[#64B5FF]">
                    <Play className="h-4 w-4 fill-current ml-0.5" />
                  </div>
                </div>
                <p className="mt-2.5 text-[11px] text-slate-400">
                  {p.lines.length} 句精听脚本 · 含跟读停顿 + 听写挖空 + 真题选择题
                </p>
              </LiquidGlassCard>
            );
          })}
        </div>
      )}

      {/* SUBTAB 2: HIGH-FREQ LISTENING PHRASES */}
      {subTab === 'phrases' && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={phraseQuery}
                onChange={(e) => setPhraseQuery(e.target.value)}
                placeholder="搜短语、中文释义或听力同义替换..."
                className="apple-card w-full rounded-2xl py-2.5 pl-10 pr-3 text-xs outline-none focus:ring-2 focus:ring-[#007AFF]/30"
              />
            </div>
            <button
              type="button"
              onClick={() => {
                setBlindModePhrases((b) => !b);
                setPeekedPhraseIds({});
              }}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-2xl px-3 py-2.5 text-xs font-bold transition-colors ${
                blindModePhrases
                  ? 'bg-[#FF9500] text-white'
                  : 'apple-card text-slate-700 dark:text-slate-200'
              }`}
            >
              {blindModePhrases ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
              <span>{blindModePhrases ? '显示释义' : '听音盲测'}</span>
            </button>
          </div>

          <div className="space-y-2.5">
            {filteredPhrases.map((phrase) => {
              const starred = store.starredListeningPhrases.includes(phrase.id);
              const isHidden = blindModePhrases && !peekedPhraseIds[phrase.id];
              return (
                <div
                  key={phrase.id}
                  onClick={() => {
                    if (blindModePhrases) {
                      setPeekedPhraseIds((prev) => ({ ...prev, [phrase.id]: !prev[phrase.id] }));
                    }
                  }}
                  className="apple-card rounded-[20px] p-4 transition-all"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className="rounded-md bg-black/[0.05] dark:bg-white/[0.08] px-1.5 py-0.5 text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                          {phrase.scenario}
                        </span>
                        {phrase.freq === 5 && (
                          <span className="text-[10px] font-bold text-[#FF9500]">★ 听力高频</span>
                        )}
                      </div>
                      <p className="mt-1.5 text-[15px] font-bold text-[#007AFF] dark:text-[#64B5FF]">
                        {phrase.en}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <SpeakButton id={`lp-${phrase.id}`} text={phrase.en} />
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleStarListeningPhrase(phrase.id);
                        }}
                        aria-label="收藏听力短语"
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

                  {isHidden ? (
                    <div className="mt-2.5 rounded-xl border border-dashed border-[#FF9500]/50 bg-[#FF9500]/8 px-3 py-2 text-xs font-semibold text-[#B25E00] dark:text-[#FF9F0A]">
                      先点喇叭听读音，轻触核对中文与听力陷阱...
                    </div>
                  ) : (
                    <div className="mt-2 space-y-1">
                      <p className="text-[13.5px] font-semibold">{phrase.zh}</p>
                      <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                        🎧 {phrase.tip}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
