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
  Timer,
  Play,
  Pause,
  RotateCcw,
  ArrowLeft,
  Award,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  TRANSLATION_PHRASES,
  TRANSLATION_SENTENCES,
  TRANSLATION_TOPICS,
} from '../data/translations';
import { PARAGRAPH_TRANSLATIONS } from '../data/paragraphTranslations';
import { SpeakButton } from './SpeakButton';
import { LiquidGlassCard } from './LiquidGlassCard';
import type { ParagraphTranslation, TranslationTopic } from '../types';

type TransSubTab = 'phrases' | 'sentences' | 'paragraphs';

interface TranslationViewProps {
  initialSubTab?: string;
}

function renderHighlighted(sentence: string, phrases: string[]) {
  const clean = phrases.filter((p) => p && !p.includes('...')).sort((a, b) => b.length - a.length);
  if (clean.length === 0) return sentence;
  const escaped = clean.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const regex = new RegExp(`(${escaped.join('|')})`, 'gi');
  const parts = sentence.split(regex);
  return parts.map((part, idx) => {
    const isHit = clean.some((p) => p.toLowerCase() === part.toLowerCase());
    if (!isHit) return <React.Fragment key={idx}>{part}</React.Fragment>;
    return (
      <mark
        key={idx}
        className="rounded-md bg-[#FF9500]/22 dark:bg-[#FF9F0A]/28 px-1 py-0.5 font-semibold text-[#7A4700] dark:text-[#FFD48A]"
      >
        {part}
      </mark>
    );
  });
}

function formatClock(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const TranslationView: React.FC<TranslationViewProps> = ({ initialSubTab }) => {
  const {
    store,
    toggleStarPhrase,
    toggleStarSentence,
    toggleMasteredSentence,
    recordTranslationPractice,
    saveParagraphRecord,
  } = useApp();

  const [subTab, setSubTab] = useState<TransSubTab>(() => {
    if (initialSubTab === 'paragraphs') return 'paragraphs';
    if (initialSubTab === 'sentences') return 'sentences';
    return 'phrases';
  });

  // Phrase mode state
  const [phraseTopic, setPhraseTopic] = useState<'all' | 'starred' | TranslationTopic>('all');
  const [phraseQuery, setPhraseQuery] = useState('');
  const [maskEnglish, setMaskEnglish] = useState(false);
  const [peekedPhraseIds, setPeekedPhraseIds] = useState<Record<string, boolean>>({});

  // Sentence self-test state
  const [sentenceTopic, setSentenceTopic] = useState<
    'all' | 'starred' | Exclude<TranslationTopic, '万能句型'>
  >('all');
  const [sentenceIdx, setSentenceIdx] = useState(0);
  const [showHints, setShowHints] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const [showDraftPad, setShowDraftPad] = useState(false);
  const [userDraft, setUserDraft] = useState('');

  // Full-paragraph 30-min timed mock state
  const [activeParaId, setActiveParaId] = useState<string | null>(null);
  const [paraDraft, setParaDraft] = useState('');
  const [secondsLeft, setSecondsLeft] = useState(30 * 60);
  const [timerRunning, setTimerRunning] = useState(false);
  const [submittedPara, setSubmittedPara] = useState(false);
  const [checkedRubric, setCheckedRubric] = useState<Record<number, boolean>>({});
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    if (initialSubTab === 'paragraphs') setSubTab('paragraphs');
    else if (initialSubTab === 'sentences') setSubTab('sentences');
    else if (initialSubTab === 'phrases') setSubTab('phrases');
  }, [initialSubTab]);

  // Countdown tick
  useEffect(() => {
    if (!timerRunning || secondsLeft <= 0) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, secondsLeft]);

  const activeParagraph: ParagraphTranslation | null = useMemo(
    () => PARAGRAPH_TRANSLATIONS.find((p) => p.id === activeParaId) ?? null,
    [activeParaId]
  );

  const openParagraphMock = (para: ParagraphTranslation) => {
    const existing = store.paragraphRecords[para.id];
    setActiveParaId(para.id);
    setParaDraft(existing?.draft ?? '');
    setSecondsLeft(para.timeLimitMin * 60);
    setTimerRunning(false);
    setSubmittedPara(false);
    setCheckedRubric({});
    setSavedNotice(false);
  };

  const wordCountEn = useMemo(() => {
    const trimmed = paraDraft.trim();
    if (!trimmed) return 0;
    return trimmed.split(/\s+/).length;
  }, [paraDraft]);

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

  // TIMED PARAGRAPH EXAM DETAIL VIEW
  if (subTab === 'paragraphs' && activeParagraph) {
    const totalSeconds = activeParagraph.timeLimitMin * 60;
    const checkedCount = Object.values(checkedRubric).filter(Boolean).length;
    const rubricScore = Math.round((checkedCount / activeParagraph.rubric.length) * 15);
    const timerTone =
      secondsLeft <= 60
        ? 'text-[#FF3B30] bg-[#FF3B30]/12'
        : secondsLeft <= 300
        ? 'text-[#FF9500] bg-[#FF9500]/12'
        : 'text-[#007AFF] dark:text-[#64B5FF] bg-[#007AFF]/10';

    const handleSaveScore = () => {
      saveParagraphRecord(activeParagraph.id, {
        score: rubricScore,
        draft: paraDraft,
        usedSeconds: totalSeconds - secondsLeft,
        completedAt: Date.now(),
      });
      setSavedNotice(true);
      setTimeout(() => setSavedNotice(false), 2400);
    };

    return (
      <div className="space-y-4 pb-6 animate-fade-in">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              setTimerRunning(false);
              setActiveParaId(null);
            }}
            className="apple-card inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-semibold active:scale-95"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>返回段落列表</span>
          </button>

          {/* Countdown Timer Pill */}
          <div className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold tabular-nums ${timerTone}`}>
            <Timer className="h-3.5 w-3.5" />
            <span>{formatClock(secondsLeft)}</span>
            <button
              type="button"
              onClick={() => setTimerRunning((r) => !r)}
              aria-label={timerRunning ? '暂停计时' : '开始计时'}
              className="ml-1 rounded-full bg-white/70 dark:bg-black/30 p-1"
            >
              {timerRunning ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3 fill-current" />}
            </button>
            <button
              type="button"
              onClick={() => {
                setTimerRunning(false);
                setSecondsLeft(totalSeconds);
              }}
              aria-label="重置计时"
              className="rounded-full bg-white/70 dark:bg-black/30 p-1"
            >
              <RotateCcw className="h-3 w-3" />
            </button>
          </div>
        </div>

        {/* Exam Prompt Card */}
        <LiquidGlassCard
          refract
          variant="elevated"
          maxTilt={5.5}
          glassOptions={{ scale: -74, chroma: 5, blur: 8, border: 0.08 }}
          className="rounded-[26px] p-5 space-y-3"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="rounded-lg bg-[#007AFF]/10 px-2 py-0.5 text-[11px] font-bold text-[#007AFF] dark:text-[#64B5FF]">
              {activeParagraph.yearTag}
            </span>
            <span className="text-[11px] text-slate-400 tabular-nums">
              约 {activeParagraph.zh.length} 汉字 · 限时 {activeParagraph.timeLimitMin} 分钟
            </span>
          </div>
          <h2 className="text-[17px] font-bold tracking-tight">{activeParagraph.title}</h2>
          <p className="text-[15px] leading-[1.82] text-[#1C1C1E] dark:text-[#F2F2F7] rounded-2xl bg-black/[0.025] dark:bg-white/[0.04] p-4">
            {activeParagraph.zh}
          </p>
        </LiquidGlassCard>

        {/* Distraction-free Translation Editor */}
        <div className="apple-card rounded-[24px] p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
              考场译文作答区
            </span>
            <span className="text-[11px] font-semibold tabular-nums text-slate-400">
              已写 {wordCountEn} 词
            </span>
          </div>
          <textarea
            rows={6}
            value={paraDraft}
            onFocus={() => {
              if (!timerRunning && !submittedPara && secondsLeft === totalSeconds) {
                setTimerRunning(true);
              }
            }}
            onChange={(e) => setParaDraft(e.target.value)}
            placeholder="点击输入框自动开始 30 分钟倒计时，试着完整翻译上方六级段落..."
            className="w-full rounded-2xl border border-black/10 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.04] p-3.5 font-editorial text-[14.5px] leading-relaxed outline-none focus:border-[#007AFF]"
          />

          <button
            type="button"
            onClick={() => {
              setTimerRunning(false);
              setSubmittedPara((s) => !s);
            }}
            className="w-full rounded-2xl bg-[#007AFF] dark:bg-[#0A84FF] py-3.5 text-sm font-bold text-white shadow-sm active:scale-[0.98]"
          >
            {submittedPara ? '收起逐句解析（继续修改译文）' : '交卷对照 · 逐句解析与 15 分制自评'}
          </button>
        </div>

        {/* Grading & Sentence-by-Sentence Breakdown */}
        {submittedPara && (
          <div className="space-y-4 animate-fade-in">
            {/* Full Reference Translation */}
            <div className="apple-card rounded-[24px] p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#007AFF] dark:text-[#64B5FF]">
                  完整高分范译
                </span>
                <SpeakButton
                  id={`para-full-${activeParagraph.id}`}
                  text={activeParagraph.fullEn}
                  label="朗读全文"
                />
              </div>
              <p className="font-editorial text-[14.5px] leading-[1.78] text-[#1C1C1E] dark:text-[#F2F2F7]">
                {activeParagraph.fullEn}
              </p>
              <div className="flex items-start gap-2 rounded-2xl bg-[#34C759]/10 border border-[#34C759]/25 p-3">
                <Lightbulb className="h-4 w-4 text-[#34C759] shrink-0 mt-0.5" />
                <p className="text-xs leading-relaxed text-[#1B7A34] dark:text-[#86EFAC]">
                  <strong>段落翻译策略：</strong>
                  {activeParagraph.grammarNotes}
                </p>
              </div>
            </div>

            {/* Sentence-by-sentence breakdown */}
            <div className="space-y-2.5">
              <p className="px-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                逐句精讲（黄色为阅卷采分点）
              </p>
              {activeParagraph.sentences.map((s, idx) => (
                <div key={idx} className="apple-card rounded-[20px] p-4 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-black/[0.05] dark:bg-white/[0.08] px-2 py-0.5 text-[10px] font-bold text-slate-500 dark:text-slate-400">
                      第 {idx + 1} 句
                    </span>
                    <SpeakButton id={`para-s-${activeParagraph.id}-${idx}`} text={s.en} />
                  </div>
                  <p className="text-xs font-semibold leading-relaxed text-slate-600 dark:text-slate-300">
                    {s.zh}
                  </p>
                  <p className="font-editorial text-[14px] leading-relaxed">
                    {renderHighlighted(s.en, s.keyPoints)}
                  </p>
                </div>
              ))}
            </div>

            {/* 15-Point Self-Scoring Rubric */}
            <div className="apple-card rounded-[24px] p-5 space-y-3.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-sm font-bold">
                  <Award className="h-4 w-4 text-[#FF9500]" />
                  <span>六级 15 分制自评核对表</span>
                </div>
                <span className="text-lg font-extrabold tabular-nums text-[#007AFF] dark:text-[#64B5FF]">
                  {rubricScore} / 15 分
                </span>
              </div>
              <div className="space-y-2">
                {activeParagraph.rubric.map((rule, i) => {
                  const checked = !!checkedRubric[i];
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() =>
                        setCheckedRubric((prev) => ({ ...prev, [i]: !prev[i] }))
                      }
                      className={`flex w-full items-start gap-2.5 rounded-2xl border p-3 text-left text-xs transition-all ${
                        checked
                          ? 'bg-[#34C759]/10 border-[#34C759]/40 text-[#1B7A34] dark:text-[#30D158]'
                          : 'bg-black/[0.025] dark:bg-white/[0.04] border-transparent text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      <CheckCircle2
                        className={`h-4 w-4 shrink-0 mt-0.5 ${
                          checked ? 'text-[#34C759]' : 'text-slate-300 dark:text-slate-600'
                        }`}
                      />
                      <span className="leading-relaxed">{rule}</span>
                    </button>
                  );
                })}
              </div>

              {savedNotice && (
                <p className="text-center text-xs font-semibold text-[#34C759]">
                  ✓ 已保存本次模拟成绩与译文草稿
                </p>
              )}

              <button
                type="button"
                onClick={handleSaveScore}
                className="w-full rounded-2xl bg-[#34C759] py-3 text-sm font-bold text-white shadow-xs active:scale-[0.98]"
              >
                保存本次模拟成绩（{rubricScore} 分）
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4 pb-6 animate-fade-in">
      {/* Apple 3-way Segmented Control */}
      <div className="grid grid-cols-3 rounded-[14px] bg-black/[0.06] dark:bg-white/[0.09] p-1">
        {(
          [
            { id: 'phrases', label: `热词 (${TRANSLATION_PHRASES.length})` },
            { id: 'sentences', label: `单句 (${TRANSLATION_SENTENCES.length})` },
            { id: 'paragraphs', label: `段落模拟 (${PARAGRAPH_TRANSLATIONS.length})` },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setSubTab(tab.id)}
            className={`rounded-[11px] py-2 text-xs font-bold transition-all ${
              subTab === tab.id
                ? 'bg-white dark:bg-[#2C2C2E] text-[#1C1C1E] dark:text-white shadow-xs'
                : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* MODE 1: HIGH-FREQUENCY PHRASES (100) */}
      {subTab === 'phrases' && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={phraseQuery}
                onChange={(e) => setPhraseQuery(e.target.value)}
                placeholder="搜“改革开放”“银发经济”“双碳”..."
                className="apple-card w-full rounded-2xl py-2.5 pl-10 pr-3 text-xs outline-none focus:ring-2 focus:ring-[#007AFF]/30"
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
                  ? 'bg-[#FF9500] text-white'
                  : 'apple-card text-slate-700 dark:text-slate-200'
              }`}
            >
              {maskEnglish ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
              <span>{maskEnglish ? '显示英文' : '遮盖自测'}</span>
            </button>
          </div>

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
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                  phraseTopic === chip.id
                    ? 'bg-[#007AFF] dark:bg-[#0A84FF] text-white'
                    : 'apple-card text-slate-600 dark:text-slate-300'
                }`}
              >
                {chip.label}
              </button>
            ))}
          </div>

          <div className="space-y-2.5">
            {filteredPhrases.map((phrase) => {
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
                  className="apple-card rounded-[20px] p-3.5 transition-all"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className="rounded-md bg-black/[0.05] dark:bg-white/[0.08] px-1.5 py-0.5 text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                          {phrase.topic}
                        </span>
                        {phrase.freq === 5 && (
                          <span className="text-[10px] font-bold text-[#FF9500]">★ 必考</span>
                        )}
                      </div>
                      <p className="mt-1.5 text-[15px] font-bold">{phrase.zh}</p>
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
                            isStarred ? 'fill-[#FF9500] text-[#FF9500]' : 'text-slate-400'
                          }`}
                        />
                      </button>
                    </div>
                  </div>

                  {isHidden ? (
                    <div className="mt-2.5 rounded-xl border border-dashed border-[#FF9500]/50 bg-[#FF9500]/8 px-3 py-2 text-xs font-semibold text-[#B25E00] dark:text-[#FF9F0A]">
                      轻触核对英文译法...
                    </div>
                  ) : (
                    <div className="mt-2 space-y-1">
                      <p className="text-sm font-semibold text-[#007AFF] dark:text-[#64B5FF]">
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
            })}
          </div>
        </div>
      )}

      {/* MODE 2: SINGLE-SENTENCE SELF-TEST (24) */}
      {subTab === 'sentences' && (
        <div className="space-y-3.5">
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
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                  sentenceTopic === chip.id
                    ? 'bg-[#007AFF] dark:bg-[#0A84FF] text-white'
                    : 'apple-card text-slate-600 dark:text-slate-300'
                }`}
              >
                {chip.label}
              </button>
            ))}
          </div>

          {!activeSentence ? (
            <div className="apple-card rounded-[24px] p-8 text-center text-xs text-slate-400">
              当前筛选下还没有收藏的翻译句。
            </div>
          ) : (
            <>
              <LiquidGlassCard
                refract
                variant="elevated"
                maxTilt={6.5}
                glassOptions={{ scale: -78, chroma: 5, blur: 8, border: 0.08 }}
                className="rounded-[26px] p-5 space-y-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="rounded-lg bg-[#007AFF]/10 px-2 py-0.5 text-[11px] font-semibold text-[#007AFF] dark:text-[#64B5FF]">
                      {activeSentence.topic}
                    </span>
                    <span className="rounded-lg bg-black/[0.05] dark:bg-white/[0.08] px-2 py-0.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      难度 {'●'.repeat(activeSentence.difficulty)}
                      {'○'.repeat(3 - activeSentence.difficulty)}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-xs font-semibold tabular-nums text-slate-400 mr-1">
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
                            ? 'fill-[#FF9500] text-[#FF9500]'
                            : 'text-slate-400'
                        }`}
                      />
                    </button>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-[#007AFF] dark:text-[#64B5FF]">
                    {activeSentence.title}
                  </h3>
                  <p className="mt-2 text-[16px] font-semibold leading-relaxed">
                    {activeSentence.zh}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setShowHints((h) => !h)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold ${
                      showHints
                        ? 'bg-[#FF9500]/15 text-[#B25E00] dark:text-[#FF9F0A]'
                        : 'bg-black/[0.05] dark:bg-white/[0.08] text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>{showHints ? '收起核心词提示' : '核心词提示'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowDraftPad((d) => !d)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold ${
                      showDraftPad
                        ? 'bg-[#007AFF]/12 text-[#007AFF] dark:text-[#64B5FF]'
                        : 'bg-black/[0.05] dark:bg-white/[0.08] text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    <PenLine className="h-3.5 w-3.5" />
                    <span>{showDraftPad ? '收起自译区' : '自己试译'}</span>
                  </button>
                </div>

                {showHints && (
                  <div className="flex flex-wrap gap-1.5 rounded-2xl bg-[#FF9500]/10 border border-[#FF9500]/25 p-3 animate-fade-in">
                    {activeSentence.keywords.map((kw, i) => (
                      <span
                        key={i}
                        className="rounded-lg bg-white dark:bg-[#2C2C2E] px-2 py-1 text-xs"
                      >
                        <span className="text-slate-500 dark:text-slate-400">{kw.zh} → </span>
                        <strong className="text-[#B25E00] dark:text-[#FF9F0A]">{kw.en}</strong>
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
                    className="w-full rounded-2xl border border-black/10 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.04] p-3 text-sm leading-relaxed outline-none focus:border-[#007AFF]"
                  />
                )}

                <button
                  type="button"
                  onClick={handleRevealSentence}
                  className={`w-full rounded-2xl py-3 text-sm font-bold transition-all active:scale-[0.98] ${
                    showAnswer
                      ? 'bg-black/[0.06] dark:bg-white/[0.1] text-[#1C1C1E] dark:text-white'
                      : 'bg-[#007AFF] dark:bg-[#0A84FF] text-white shadow-sm'
                  }`}
                >
                  {showAnswer ? '隐藏参考译文（重新自测）' : '查看高分参考译文与解析'}
                </button>

                {showAnswer && (
                  <div className="space-y-3 pt-2 border-t border-black/[0.06] dark:border-white/[0.07] animate-fade-in">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#007AFF] dark:text-[#64B5FF]">
                        高分参考译文（黄色为得分点）
                      </span>
                      <SpeakButton
                        id={`ts-${activeSentence.id}`}
                        text={activeSentence.en}
                        label="朗读"
                      />
                    </div>
                    <p className="font-editorial text-[15px] leading-relaxed rounded-2xl bg-black/[0.025] dark:bg-white/[0.04] p-3.5">
                      {renderHighlighted(
                        activeSentence.en,
                        activeSentence.keywords.map((k) => k.en)
                      )}
                    </p>
                    <div className="flex items-start gap-2 rounded-2xl bg-[#34C759]/10 border border-[#34C759]/25 p-3">
                      <Lightbulb className="h-4 w-4 text-[#34C759] shrink-0 mt-0.5" />
                      <p className="text-xs leading-relaxed text-[#1B7A34] dark:text-[#86EFAC]">
                        <strong>翻译技巧：</strong>
                        {activeSentence.tip}
                      </p>
                    </div>
                  </div>
                )}
              </LiquidGlassCard>

              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  disabled={safeSentenceIdx === 0}
                  onClick={() => selectSentenceAt(Math.max(0, safeSentenceIdx - 1))}
                  className="apple-card inline-flex items-center gap-1 rounded-2xl px-3.5 py-2.5 text-xs font-bold disabled:opacity-40 active:scale-95"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>上一句</span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleMasteredSentence(activeSentence.id)}
                  className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-2xl py-2.5 text-xs font-bold transition-colors active:scale-95 ${
                    store.masteredSentences.includes(activeSentence.id)
                      ? 'bg-[#34C759] text-white'
                      : 'apple-card'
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
                  className="apple-card inline-flex items-center gap-1 rounded-2xl px-3.5 py-2.5 text-xs font-bold disabled:opacity-40 active:scale-95"
                >
                  <span>下一句</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {/* MODE 3: TIMED PARAGRAPH TRANSLATION MOCKS (8) */}
      {subTab === 'paragraphs' && (
        <div className="space-y-3">
          <div className="apple-card rounded-[20px] p-4 flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#FF9500]/15 text-[#FF9500]">
              <Timer className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold">全真 30 分钟段落翻译模拟考场</p>
              <p className="text-[11px] text-slate-400">
                160–210 字真题级段落 · 实时字数与倒计时 · 逐句得分点解析与 15 分制自评
              </p>
            </div>
          </div>

          {PARAGRAPH_TRANSLATIONS.map((para, idx) => {
            const rec = store.paragraphRecords[para.id];
            return (
              <LiquidGlassCard
                key={para.id}
                maxTilt={7}
                role="button"
                tabIndex={0}
                onClick={() => openParagraphMock(para)}
                className="rounded-[24px] p-4 cursor-pointer space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="rounded-lg bg-[#007AFF]/10 px-2 py-0.5 text-[10px] font-bold text-[#007AFF] dark:text-[#64B5FF]">
                      模拟 {String(idx + 1).padStart(2, '0')} · {para.topic}
                    </span>
                    <span className="text-[10px] text-slate-400 tabular-nums">
                      {para.zh.length} 字 · {para.timeLimitMin} 分钟
                    </span>
                  </div>
                  {rec ? (
                    <span className="rounded-full bg-[#34C759]/12 px-2.5 py-0.5 text-[11px] font-bold tabular-nums text-[#1B7A34] dark:text-[#30D158]">
                      自评 {rec.score}/15 分
                    </span>
                  ) : (
                    <span className="text-xs font-semibold text-[#007AFF] dark:text-[#64B5FF]">
                      开始模拟 →
                    </span>
                  )}
                </div>
                <h3 className="text-[15px] font-bold">{para.title}</h3>
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400 line-clamp-2">
                  {para.zh}
                </p>
              </LiquidGlassCard>
            );
          })}
        </div>
      )}
    </div>
  );
};
