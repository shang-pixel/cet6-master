import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Star,
  Search,
  Sparkles,
  RotateCcw,
  Check,
  X,
  ChevronDown,
  ChevronUp,
  Eye,
  Lightbulb,
  Trophy,
  Plus,
  Trash2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { VOCAB_CATEGORIES } from '../data/vocab';
import { buildStudyQueue, type ReviewRating } from '../utils/storage';
import { SpeakButton } from './SpeakButton';
import { CustomImportModal } from './CustomImportModal';
import { LiquidGlassCard } from './LiquidGlassCard';
import type { VocabCategory, VocabItem } from '../types';

type VocabSubTab = 'flashcard' | 'list' | 'quiz';
type QueueMode = 'smart' | 'starred' | 'weak' | 'custom';

interface VocabViewProps {
  initialSubTab?: string;
}

function buildQuizRound(source: VocabItem[], count = 10) {
  const pool = [...source].sort(() => Math.random() - 0.5).slice(0, Math.min(count, source.length));
  return pool.map((target) => {
    const distractors = source
      .filter((w) => w.id !== target.id)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    const options = [target, ...distractors].sort(() => Math.random() - 0.5);
    return { target, options };
  });
}

export const VocabView: React.FC<VocabViewProps> = ({ initialSubTab }) => {
  const { store, allVocab, speak, reviewWord, toggleStarWord, removeCustomVocab } = useApp();

  const [subTab, setSubTab] = useState<VocabSubTab>(() => {
    if (initialSubTab === 'list') return 'list';
    if (initialSubTab === 'quiz') return 'quiz';
    return 'flashcard';
  });

  const [importOpen, setImportOpen] = useState(false);

  // Flashcard state + Apple-style touch swipe physics
  const [queueMode, setQueueMode] = useState<QueueMode>(() =>
    initialSubTab === 'starred' ? 'starred' : 'smart'
  );
  const [sessionQueue, setSessionQueue] = useState<VocabItem[]>(() =>
    buildStudyQueue(allVocab, store.vocab, initialSubTab === 'starred' ? 'starred' : 'smart')
  );
  const [cardIndex, setCardIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [sessionDoneCount, setSessionDoneCount] = useState(0);
  const [dragX, setDragX] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  // Word list state (paginated for buttery 60fps across 520+ words)
  const [searchQuery, setSearchQuery] = useState('');
  const [listFilter, setListFilter] = useState<'all' | 'starred' | 'learning' | 'mastered' | 'custom'>('all');
  const [selectedCategory, setSelectedCategory] = useState<'all' | VocabCategory>('all');
  const [expandedWordId, setExpandedWordId] = useState<string | null>(null);
  const [visibleLimit, setVisibleLimit] = useState(40);

  // Quiz state
  const [quizItems, setQuizItems] = useState(() => buildQuizRound(allVocab, 10));
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [quizCorrect, setQuizCorrect] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  useEffect(() => {
    if (initialSubTab === 'list') {
      setSubTab('list');
    } else if (initialSubTab === 'quiz') {
      setSubTab('quiz');
    } else if (initialSubTab === 'starred') {
      setSubTab('flashcard');
      setQueueMode('starred');
      setSessionQueue(buildStudyQueue(allVocab, store.vocab, 'starred'));
      setCardIndex(0);
      setRevealed(false);
    } else if (initialSubTab === 'import') {
      setImportOpen(true);
    } else if (initialSubTab === 'flashcard') {
      setSubTab('flashcard');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialSubTab]);

  // Refresh queue when user imports custom words while on custom mode
  useEffect(() => {
    if (queueMode === 'custom') {
      setSessionQueue(buildStudyQueue(allVocab, store.vocab, 'custom'));
      setCardIndex(0);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [store.customVocab.length]);

  const switchQueueMode = (mode: QueueMode) => {
    setQueueMode(mode);
    setSessionQueue(buildStudyQueue(allVocab, store.vocab, mode));
    setCardIndex(0);
    setRevealed(false);
    setSessionDoneCount(0);
    setDragX(0);
  };

  const currentCard = sessionQueue[cardIndex] ?? null;

  useEffect(() => {
    if (subTab === 'flashcard' && currentCard && store.settings.autoSpeakWord) {
      speak(`fc-word-${currentCard.id}`, currentCard.word);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subTab, currentCard?.id]);

  const handleGrade = (rating: ReviewRating) => {
    if (!currentCard) return;
    reviewWord(currentCard.id, rating);
    setSessionDoneCount((c) => c + 1);

    if (rating === 'again') {
      setSessionQueue((prev) => {
        const next = [...prev];
        const insertPos = Math.min(cardIndex + 4, next.length);
        next.splice(insertPos, 0, currentCard);
        return next;
      });
    }

    setRevealed(false);
    setDragX(0);
    setCardIndex((idx) => idx + 1);
  };

  const onCardTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const onCardTouchMove = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const dx = e.touches[0].clientX - touchStartX.current;
    const dy = e.touches[0].clientY - touchStartY.current;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 12) {
      setDragX(Math.max(-120, Math.min(120, dx)));
    }
  };

  const onCardTouchEnd = () => {
    if (dragX > 78) {
      handleGrade('good');
    } else if (dragX < -78) {
      handleGrade('again');
    } else {
      setDragX(0);
    }
    touchStartX.current = null;
    touchStartY.current = null;
  };

  const counts = useMemo(() => {
    let starred = 0;
    let learning = 0;
    let mastered = 0;
    for (const w of allVocab) {
      const p = store.vocab[w.id];
      if (!p) continue;
      if (p.starred) starred += 1;
      if (p.status === 'learning') learning += 1;
      if (p.status === 'mastered') mastered += 1;
    }
    return { starred, learning, mastered, custom: store.customVocab.length };
  }, [allVocab, store.vocab, store.customVocab.length]);

  const filteredList = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allVocab.filter((item) => {
      const p = store.vocab[item.id];
      if (listFilter === 'starred' && !p?.starred) return false;
      if (listFilter === 'learning' && p?.status !== 'learning') return false;
      if (listFilter === 'mastered' && p?.status !== 'mastered') return false;
      if (listFilter === 'custom' && !item.isCustom) return false;
      if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        item.word.toLowerCase().includes(q) ||
        item.meaning.toLowerCase().includes(q) ||
        item.collocations.some((c) => c.en.toLowerCase().includes(q) || c.zh.includes(q))
      );
    });
  }, [allVocab, searchQuery, listFilter, selectedCategory, store.vocab]);

  useEffect(() => {
    setVisibleLimit(40);
  }, [searchQuery, listFilter, selectedCategory]);

  const handleAnswerQuiz = (optionId: string) => {
    if (selectedOptionId !== null) return;
    const current = quizItems[quizIndex];
    if (!current) return;
    setSelectedOptionId(optionId);
    const isCorrect = optionId === current.target.id;
    if (isCorrect) {
      setQuizCorrect((c) => c + 1);
      reviewWord(current.target.id, 'good');
    } else {
      reviewWord(current.target.id, 'again');
    }
  };

  const handleNextQuiz = () => {
    if (quizIndex + 1 >= quizItems.length) {
      setQuizFinished(true);
    } else {
      setQuizIndex((i) => i + 1);
      setSelectedOptionId(null);
    }
  };

  const restartQuiz = () => {
    setQuizItems(buildQuizRound(allVocab, 10));
    setQuizIndex(0);
    setSelectedOptionId(null);
    setQuizCorrect(0);
    setQuizFinished(false);
  };

  const swipeHint =
    dragX > 36 ? '右滑 · 认识掌握' : dragX < -36 ? '左滑 · 不认识重测' : null;

  return (
    <div className="space-y-4 pb-6 animate-fade-in">
      {/* Top Row: Apple Segmented Control + Import Button */}
      <div className="flex items-center gap-2">
        <div className="grid flex-1 grid-cols-3 rounded-[14px] bg-black/[0.06] dark:bg-white/[0.09] p-1">
          {(
            [
              { id: 'flashcard', label: '记忆卡片' },
              { id: 'list', label: `词库 (${allVocab.length})` },
              { id: 'quiz', label: '选义测验' },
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

        <button
          type="button"
          onClick={() => setImportOpen(true)}
          aria-label="导入自定义词表"
          className="apple-card flex h-[38px] shrink-0 items-center gap-1 rounded-[14px] px-3 text-xs font-bold text-[#007AFF] dark:text-[#64B5FF] active:scale-95"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>导入</span>
        </button>
      </div>

      {/* MODE 1: SWIPEABLE FLASHCARDS */}
      {subTab === 'flashcard' && (
        <div className="space-y-3.5">
          {/* Queue selector */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {[
              { id: 'smart' as const, label: '智能艾宾浩斯队列' },
              { id: 'starred' as const, label: `生词本 (${counts.starred})` },
              { id: 'weak' as const, label: `易错巩固 (${counts.learning})` },
              { id: 'custom' as const, label: `自定义 (${counts.custom})` },
            ].map((q) => (
              <button
                key={q.id}
                type="button"
                onClick={() => switchQueueMode(q.id)}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  queueMode === q.id
                    ? 'bg-[#007AFF] dark:bg-[#0A84FF] text-white shadow-xs'
                    : 'apple-card text-slate-600 dark:text-slate-300'
                }`}
              >
                {q.label}
              </button>
            ))}
          </div>

          {!currentCard ? (
            <div className="apple-card rounded-[26px] p-8 text-center space-y-3">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#34C759]/12 text-[#34C759]">
                <Trophy className="h-7 w-7" />
              </div>
              <h3 className="text-lg font-bold">
                {queueMode === 'custom'
                  ? '还没有导入自定义词条'
                  : queueMode === 'starred'
                  ? '生词本暂时为空'
                  : queueMode === 'weak' && sessionDoneCount === 0
                  ? '暂无易错词需要巩固'
                  : '本轮单词已全部刷完！'}
              </h3>
              <p className="text-xs text-slate-400">
                {queueMode === 'custom'
                  ? '点击右上角「+ 导入」，支持粘贴或上传 txt / csv / json 词表。'
                  : `本轮共复习 ${sessionDoneCount} 次，艾宾浩斯算法已为你排好下次复习节点。`}
              </p>
              <div className="flex justify-center gap-2 pt-1">
                {queueMode === 'custom' ? (
                  <button
                    type="button"
                    onClick={() => setImportOpen(true)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#007AFF] px-5 py-2.5 text-xs font-bold text-white active:scale-95"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>立即导入自定义词表</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => switchQueueMode('smart')}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#007AFF] px-5 py-2.5 text-xs font-bold text-white active:scale-95"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>切换智能复习队列</span>
                  </button>
                )}
              </div>
            </div>
          ) : (
            <>
              {/* Swipeable Apple Card */}
              <div className="relative">
                {swipeHint && (
                  <div
                    className={`pointer-events-none absolute top-3 left-1/2 z-10 -translate-x-1/2 rounded-full px-3.5 py-1 text-xs font-bold text-white shadow-md ${
                      dragX > 0 ? 'bg-[#34C759]' : 'bg-[#FF3B30]'
                    }`}
                  >
                    {swipeHint}
                  </div>
                )}

                <LiquidGlassCard
                  refract
                  variant="elevated"
                  maxTilt={8.5}
                  externalOffsetX={dragX}
                  glassOptions={{ scale: -82, chroma: 5, blur: 8, border: 0.08 }}
                  onTouchStart={onCardTouchStart}
                  onTouchMove={onCardTouchMove}
                  onTouchEnd={onCardTouchEnd}
                  onClick={() => !revealed && setRevealed(true)}
                  className="rounded-[28px] p-5 select-none"
                >
                  {/* Meta row */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <span className="rounded-lg bg-[#007AFF]/10 px-2 py-0.5 text-[11px] font-semibold text-[#007AFF] dark:text-[#64B5FF]">
                        {currentCard.category}
                      </span>
                      <span className="rounded-lg bg-[#FF9500]/12 px-2 py-0.5 text-[11px] font-semibold text-[#C66F00] dark:text-[#FF9F0A]">
                        {'★'.repeat(currentCard.freq)}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-semibold tabular-nums text-slate-400">
                        {cardIndex + 1}/{sessionQueue.length}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleStarWord(currentCard.id);
                        }}
                        aria-label="收藏到生词本"
                        className="rounded-full p-1.5 hover:bg-black/[0.04] dark:hover:bg-white/[0.08]"
                      >
                        <Star
                          className={`h-4 w-4 ${
                            store.vocab[currentCard.id]?.starred
                              ? 'fill-[#FF9500] text-[#FF9500]'
                              : 'text-slate-400'
                          }`}
                        />
                      </button>
                    </div>
                  </div>

                  {/* Word & Phonetic */}
                  <div className="mt-6 text-center">
                    <h2 className="text-[32px] font-extrabold tracking-tight text-[#1C1C1E] dark:text-white">
                      {currentCard.word}
                    </h2>
                    <div className="mt-2.5 flex items-center justify-center gap-2.5">
                      <span className="font-mono text-sm text-slate-400">
                        {currentCard.phonetic}
                      </span>
                      <span className="rounded-md bg-black/[0.05] dark:bg-white/[0.08] px-1.5 py-0.5 text-xs font-semibold text-slate-600 dark:text-slate-300">
                        {currentCard.pos}
                      </span>
                      <SpeakButton id={`fc-word-${currentCard.id}`} text={currentCard.word} />
                    </div>
                  </div>

                  {!revealed ? (
                    <div className="mt-7 mb-1 flex flex-col items-center justify-center rounded-[20px] border border-dashed border-black/12 dark:border-white/15 bg-black/[0.02] dark:bg-white/[0.03] py-10 px-4 text-center cursor-pointer">
                      <Eye className="h-6 w-6 text-[#007AFF] dark:text-[#64B5FF] mb-2" />
                      <p className="text-sm font-semibold">轻触卡片查看释义与真题例句</p>
                      <p className="mt-1 text-[11px] text-slate-400">支持左滑重学 · 右滑快速标记掌握</p>
                    </div>
                  ) : (
                    <div className="mt-5 space-y-4 pt-4 border-t border-black/[0.06] dark:border-white/[0.07] animate-fade-in">
                      <div className="rounded-2xl bg-[#007AFF]/[0.08] dark:bg-[#0A84FF]/15 px-4 py-3 text-center">
                        <p className="text-[16px] font-bold text-[#0055B8] dark:text-[#7CC4FF]">
                          {currentCard.meaning}
                        </p>
                      </div>

                      {currentCard.collocations.length > 0 && (
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                            真题高频搭配
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {currentCard.collocations.map((col, i) => (
                              <button
                                key={i}
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  speak(`col-${currentCard.id}-${i}`, col.en);
                                }}
                                className="inline-flex items-center gap-1.5 rounded-xl bg-black/[0.04] dark:bg-white/[0.07] px-2.5 py-1.5 text-left text-xs active:scale-95"
                              >
                                <span className="font-semibold">{col.en}</span>
                                <span className="text-slate-500 dark:text-slate-400">{col.zh}</span>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="rounded-2xl bg-black/[0.03] dark:bg-white/[0.05] p-3.5 space-y-1.5">
                        <div className="flex items-start justify-between gap-2">
                          <p className="font-editorial text-[14.5px] leading-relaxed">
                            {currentCard.example}
                          </p>
                          <SpeakButton
                            id={`fc-ex-${currentCard.id}`}
                            text={currentCard.example}
                            className="shrink-0"
                          />
                        </div>
                        <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                          {currentCard.exampleCn}
                        </p>
                      </div>

                      <div className="flex items-start gap-2 rounded-2xl bg-[#FF9500]/10 border border-[#FF9500]/25 p-3">
                        <Lightbulb className="h-4 w-4 text-[#FF9500] shrink-0 mt-0.5" />
                        <p className="text-xs leading-relaxed text-[#7A4700] dark:text-[#FFD080]">
                          <strong className="font-bold">速记点拨：</strong>
                          {currentCard.memoryTip}
                        </p>
                      </div>
                    </div>
                  )}
                </LiquidGlassCard>
              </div>

              {/* Action Buttons */}
              {!revealed ? (
                <button
                  type="button"
                  onClick={() => setRevealed(true)}
                  className="w-full rounded-2xl bg-[#007AFF] dark:bg-[#0A84FF] py-3.5 text-sm font-bold text-white shadow-sm active:scale-[0.98]"
                >
                  显示释义与真题例句
                </button>
              ) : (
                <div className="grid grid-cols-3 gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleGrade('again')}
                    className="flex flex-col items-center rounded-2xl bg-[#FF3B30]/10 border border-[#FF3B30]/25 py-3 text-[#D70015] dark:text-[#FF6961] active:scale-95"
                  >
                    <span className="text-sm font-bold">不认识</span>
                    <span className="text-[10px] opacity-80">本轮稍后重测</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleGrade('hard')}
                    className="flex flex-col items-center rounded-2xl bg-[#FF9500]/12 border border-[#FF9500]/25 py-3 text-[#B25E00] dark:text-[#FF9F0A] active:scale-95"
                  >
                    <span className="text-sm font-bold">模糊</span>
                    <span className="text-[10px] opacity-80">12小时后巩固</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleGrade('good')}
                    className="flex flex-col items-center rounded-2xl bg-[#34C759] py-3 text-white shadow-xs active:scale-95"
                  >
                    <span className="text-sm font-bold">认识</span>
                    <span className="text-[10px] text-white/90">标记已掌握</span>
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* MODE 2: SEARCHABLE 520+ WORD LIST */}
      {subTab === 'list' && (
        <div className="space-y-3">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`在 ${allVocab.length} 个词中即时检索中英文或搭配...`}
              className="apple-card w-full rounded-2xl py-2.5 pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-[#007AFF]/30"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {[
              { id: 'all' as const, label: `全部 (${allVocab.length})` },
              { id: 'starred' as const, label: `生词本 (${counts.starred})` },
              { id: 'learning' as const, label: `需巩固 (${counts.learning})` },
              { id: 'mastered' as const, label: `已掌握 (${counts.mastered})` },
              { id: 'custom' as const, label: `自定义 (${counts.custom})` },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setListFilter(f.id)}
                className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold ${
                  listFilter === f.id
                    ? 'bg-[#007AFF] dark:bg-[#0A84FF] text-white'
                    : 'apple-card text-slate-600 dark:text-slate-300'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`shrink-0 rounded-xl px-2.5 py-1 text-[11px] font-semibold ${
                selectedCategory === 'all'
                  ? 'bg-[#1C1C1E] dark:bg-white text-white dark:text-[#1C1C1E]'
                  : 'bg-black/[0.05] dark:bg-white/[0.08] text-slate-500 dark:text-slate-400'
              }`}
            >
              全部分类
            </button>
            {VOCAB_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`shrink-0 rounded-xl px-2.5 py-1 text-[11px] font-semibold ${
                  selectedCategory === cat
                    ? 'bg-[#1C1C1E] dark:bg-white text-white dark:text-[#1C1C1E]'
                    : 'bg-black/[0.05] dark:bg-white/[0.08] text-slate-500 dark:text-slate-400'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <p className="px-1 text-[11px] font-medium text-slate-400">
            匹配 {filteredList.length} 个词条
          </p>

          <div className="space-y-2">
            {filteredList.length === 0 ? (
              <div className="apple-card rounded-[20px] p-8 text-center text-xs text-slate-400">
                没有找到符合条件的词条。
              </div>
            ) : (
              <>
                {filteredList.slice(0, visibleLimit).map((item) => {
                  const p = store.vocab[item.id];
                  const isExpanded = expandedWordId === item.id;
                  const statusColor =
                    p?.status === 'mastered'
                      ? 'bg-[#34C759]'
                      : p?.status === 'learning'
                      ? 'bg-[#FF9500]'
                      : 'bg-black/15 dark:bg-white/20';

                  return (
                    <div key={item.id} className="apple-card rounded-[18px] overflow-hidden">
                      <div
                        onClick={() => setExpandedWordId(isExpanded ? null : item.id)}
                        className="flex items-center justify-between gap-2.5 p-3.5 cursor-pointer"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span className={`h-2 w-2 rounded-full shrink-0 ${statusColor}`} />
                            <span className="text-[15px] font-bold">{item.word}</span>
                            <span className="font-mono text-xs text-slate-400 truncate">
                              {item.phonetic}
                            </span>
                            {item.isCustom && (
                              <span className="rounded bg-[#5856D6]/12 px-1.5 py-0.5 text-[9px] font-bold text-[#5856D6] dark:text-[#8E8DFF]">
                                自定义
                              </span>
                            )}
                          </div>
                          <p className="mt-1 text-xs text-slate-500 dark:text-slate-300 line-clamp-1">
                            <span className="font-semibold text-[#007AFF] dark:text-[#64B5FF] mr-1">
                              {item.pos}
                            </span>
                            {item.meaning}
                          </p>
                        </div>

                        <div className="flex items-center gap-1 shrink-0">
                          <SpeakButton id={`list-word-${item.id}`} text={item.word} />
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleStarWord(item.id);
                            }}
                            aria-label="收藏单词"
                            className="p-1.5"
                          >
                            <Star
                              className={`h-4 w-4 ${
                                p?.starred ? 'fill-[#FF9500] text-[#FF9500]' : 'text-slate-400'
                              }`}
                            />
                          </button>
                          {isExpanded ? (
                            <ChevronUp className="h-4 w-4 text-slate-400" />
                          ) : (
                            <ChevronDown className="h-4 w-4 text-slate-400" />
                          )}
                        </div>
                      </div>

                      {isExpanded && (
                        <div className="border-t border-black/[0.06] dark:border-white/[0.07] bg-black/[0.02] dark:bg-white/[0.03] px-3.5 py-3 space-y-2.5 text-xs animate-fade-in">
                          {item.collocations.length > 0 && (
                            <div className="flex flex-wrap gap-1.5">
                              {item.collocations.map((col, idx) => (
                                <span
                                  key={idx}
                                  className="rounded-lg bg-white dark:bg-[#2C2C2E] border border-black/[0.06] dark:border-white/[0.08] px-2 py-1"
                                >
                                  <strong>{col.en}</strong>{' '}
                                  <span className="text-slate-500 dark:text-slate-400">{col.zh}</span>
                                </span>
                              ))}
                            </div>
                          )}
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="font-editorial text-[13.5px]">{item.example}</p>
                              <p className="mt-0.5 text-slate-500 dark:text-slate-400">
                                {item.exampleCn}
                              </p>
                            </div>
                            <SpeakButton
                              id={`list-ex-${item.id}`}
                              text={item.example}
                              className="shrink-0"
                            />
                          </div>
                          <div className="flex items-center justify-between gap-2">
                            <p className="flex-1 rounded-xl bg-[#FF9500]/10 px-2.5 py-2 text-[#7A4700] dark:text-[#FFD080]">
                              <strong>助记：</strong>
                              {item.memoryTip}
                            </p>
                            {item.isCustom && (
                              <button
                                type="button"
                                onClick={() => removeCustomVocab(item.id)}
                                aria-label="删除自定义词条"
                                className="rounded-xl bg-[#FF3B30]/10 p-2 text-[#FF3B30]"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}

                {filteredList.length > visibleLimit && (
                  <button
                    type="button"
                    onClick={() => setVisibleLimit((n) => n + 60)}
                    className="apple-card w-full rounded-2xl py-3 text-xs font-bold text-[#007AFF] dark:text-[#64B5FF] active:scale-[0.99]"
                  >
                    加载更多（剩余 {filteredList.length - visibleLimit} 词）
                  </button>
                )}
              </>
            )}
          </div>
        </div>
      )}

      {/* MODE 3: 10-WORD QUICK QUIZ */}
      {subTab === 'quiz' && (
        <div className="space-y-4">
          {quizFinished ? (
            <div className="apple-card rounded-[26px] p-7 text-center space-y-3">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#007AFF]/12 text-[#007AFF] dark:text-[#64B5FF]">
                <Sparkles className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-extrabold tabular-nums">
                测验完成：{quizCorrect} / {quizItems.length} 题正确
              </h3>
              <p className="text-xs text-slate-400">
                答错的词汇已自动加入「易错巩固」复习队列。
              </p>
              <button
                type="button"
                onClick={restartQuiz}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#007AFF] px-6 py-2.5 text-xs font-bold text-white active:scale-95"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>再测 10 个随机高频词</span>
              </button>
            </div>
          ) : (
            (() => {
              const current = quizItems[quizIndex];
              if (!current) return null;
              return (
                <LiquidGlassCard
                  refract
                  variant="elevated"
                  maxTilt={5.5}
                  glassOptions={{ scale: -72, chroma: 4, blur: 9, border: 0.08 }}
                  className="rounded-[28px] p-5 space-y-5"
                >
                  <div className="flex items-center justify-between text-xs text-slate-400 tabular-nums">
                    <span>
                      第 <strong className="text-[#007AFF] dark:text-[#64B5FF]">{quizIndex + 1}</strong> /{' '}
                      {quizItems.length} 题
                    </span>
                    <span>已答对 {quizCorrect} 题</span>
                  </div>

                  <div className="text-center py-2">
                    <h2 className="text-3xl font-extrabold tracking-tight">{current.target.word}</h2>
                    <div className="mt-2 flex items-center justify-center gap-2">
                      <span className="font-mono text-sm text-slate-400">
                        {current.target.phonetic}
                      </span>
                      <SpeakButton id={`quiz-word-${current.target.id}`} text={current.target.word} />
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    {current.options.map((opt) => {
                      const isPicked = selectedOptionId === opt.id;
                      const isRight = opt.id === current.target.id;
                      let style =
                        'bg-black/[0.03] dark:bg-white/[0.06] border-transparent text-[#1C1C1E] dark:text-[#F2F2F7]';
                      if (selectedOptionId !== null) {
                        if (isRight) {
                          style =
                            'bg-[#34C759]/12 border-[#34C759] text-[#1B7A34] dark:text-[#30D158]';
                        } else if (isPicked) {
                          style =
                            'bg-[#FF3B30]/12 border-[#FF3B30] text-[#D70015] dark:text-[#FF6961]';
                        }
                      }

                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleAnswerQuiz(opt.id)}
                          className={`flex w-full items-center justify-between gap-2 rounded-2xl border px-4 py-3.5 text-left text-sm font-medium transition-all active:scale-[0.99] ${style}`}
                        >
                          <span>
                            <strong className="mr-1.5 text-xs opacity-70">{opt.pos}</strong>
                            {opt.meaning}
                          </span>
                          {selectedOptionId !== null && isRight && (
                            <Check className="h-4 w-4 shrink-0 text-[#34C759]" />
                          )}
                          {selectedOptionId !== null && isPicked && !isRight && (
                            <X className="h-4 w-4 shrink-0 text-[#FF3B30]" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {selectedOptionId !== null && (
                    <div className="space-y-3 pt-1 animate-fade-in">
                      <p className="rounded-2xl bg-black/[0.03] dark:bg-white/[0.05] p-3 text-xs text-slate-600 dark:text-slate-300">
                        <strong className="text-[#007AFF] dark:text-[#64B5FF]">例句：</strong>
                        {current.target.example}（{current.target.exampleCn}）
                      </p>
                      <button
                        type="button"
                        onClick={handleNextQuiz}
                        className="w-full rounded-2xl bg-[#007AFF] dark:bg-[#0A84FF] py-3 text-sm font-bold text-white active:scale-[0.99]"
                      >
                        {quizIndex + 1 >= quizItems.length ? '查看测验成绩' : '下一题'}
                      </button>
                    </div>
                  )}
                </LiquidGlassCard>
              );
            })()
          )}
        </div>
      )}

      <CustomImportModal open={importOpen} onClose={() => setImportOpen(false)} />
    </div>
  );
};
