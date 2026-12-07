import React, { useEffect, useMemo, useState } from 'react';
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
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { VOCAB_CATEGORIES, VOCAB_LIST } from '../data/vocab';
import { buildStudyQueue, type ReviewRating } from '../utils/storage';
import { SpeakButton } from './SpeakButton';
import type { VocabCategory, VocabItem } from '../types';

type VocabSubTab = 'flashcard' | 'list' | 'quiz';
type QueueMode = 'smart' | 'starred' | 'weak';

interface VocabViewProps {
  initialSubTab?: string;
}

function buildQuizRound(source: VocabItem[], count = 10) {
  const pool = [...source].sort(() => Math.random() - 0.5).slice(0, Math.min(count, source.length));
  return pool.map((target) => {
    const distractors = VOCAB_LIST.filter((w) => w.id !== target.id)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    const options = [target, ...distractors].sort(() => Math.random() - 0.5);
    return { target, options };
  });
}

export const VocabView: React.FC<VocabViewProps> = ({ initialSubTab }) => {
  const { store, speak, reviewWord, toggleStarWord } = useApp();

  const [subTab, setSubTab] = useState<VocabSubTab>(() => {
    if (initialSubTab === 'list') return 'list';
    if (initialSubTab === 'quiz') return 'quiz';
    return 'flashcard';
  });

  // Flashcard state
  const [queueMode, setQueueMode] = useState<QueueMode>(() =>
    initialSubTab === 'starred' ? 'starred' : 'smart'
  );
  const [sessionQueue, setSessionQueue] = useState<VocabItem[]>(() =>
    buildStudyQueue(VOCAB_LIST, store.vocab, initialSubTab === 'starred' ? 'starred' : 'smart')
  );
  const [cardIndex, setCardIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [sessionDoneCount, setSessionDoneCount] = useState(0);

  // Word list state
  const [searchQuery, setSearchQuery] = useState('');
  const [listFilter, setListFilter] = useState<'all' | 'starred' | 'learning' | 'mastered'>('all');
  const [selectedCategory, setSelectedCategory] = useState<'all' | VocabCategory>('all');
  const [expandedWordId, setExpandedWordId] = useState<string | null>(null);

  // Quiz state
  const [quizItems, setQuizItems] = useState(() => buildQuizRound(VOCAB_LIST, 10));
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [quizCorrect, setQuizCorrect] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  // Respond when parent navigates with a subHint
  useEffect(() => {
    if (initialSubTab === 'list') {
      setSubTab('list');
    } else if (initialSubTab === 'quiz') {
      setSubTab('quiz');
    } else if (initialSubTab === 'starred') {
      setSubTab('flashcard');
      setQueueMode('starred');
      setSessionQueue(buildStudyQueue(VOCAB_LIST, store.vocab, 'starred'));
      setCardIndex(0);
      setRevealed(false);
    } else if (initialSubTab === 'flashcard') {
      setSubTab('flashcard');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialSubTab]);

  const switchQueueMode = (mode: QueueMode) => {
    setQueueMode(mode);
    setSessionQueue(buildStudyQueue(VOCAB_LIST, store.vocab, mode));
    setCardIndex(0);
    setRevealed(false);
    setSessionDoneCount(0);
  };

  const currentCard = sessionQueue[cardIndex] ?? null;

  // Auto pronounce when flashcard changes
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

    // If user marked "不认识", re-insert 3 cards ahead so they reinforce it in this session
    if (rating === 'again') {
      setSessionQueue((prev) => {
        const next = [...prev];
        const insertPos = Math.min(cardIndex + 4, next.length);
        next.splice(insertPos, 0, currentCard);
        return next;
      });
    }

    setRevealed(false);
    setCardIndex((idx) => idx + 1);
  };

  const counts = useMemo(() => {
    let starred = 0;
    let learning = 0;
    let mastered = 0;
    for (const w of VOCAB_LIST) {
      const p = store.vocab[w.id];
      if (!p) continue;
      if (p.starred) starred += 1;
      if (p.status === 'learning') learning += 1;
      if (p.status === 'mastered') mastered += 1;
    }
    return { starred, learning, mastered };
  }, [store.vocab]);

  const filteredList = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return VOCAB_LIST.filter((item) => {
      const p = store.vocab[item.id];
      if (listFilter === 'starred' && !p?.starred) return false;
      if (listFilter === 'learning' && p?.status !== 'learning') return false;
      if (listFilter === 'mastered' && p?.status !== 'mastered') return false;
      if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        item.word.toLowerCase().includes(q) ||
        item.meaning.toLowerCase().includes(q) ||
        item.collocations.some((c) => c.en.toLowerCase().includes(q) || c.zh.includes(q))
      );
    });
  }, [searchQuery, listFilter, selectedCategory, store.vocab]);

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
    setQuizItems(buildQuizRound(VOCAB_LIST, 10));
    setQuizIndex(0);
    setSelectedOptionId(null);
    setQuizCorrect(0);
    setQuizFinished(false);
  };

  return (
    <div className="space-y-4 pb-6 animate-fade-in">
      {/* Segmented Top Switcher */}
      <div className="grid grid-cols-3 rounded-2xl bg-stone-200/70 dark:bg-slate-800/80 p-1">
        {(
          [
            { id: 'flashcard', label: '记忆卡片' },
            { id: 'list', label: `高频词表 (${VOCAB_LIST.length})` },
            { id: 'quiz', label: '选义测验' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setSubTab(tab.id)}
            className={`rounded-xl py-2 text-xs font-bold transition-all ${
              subTab === tab.id
                ? 'bg-white dark:bg-slate-900 text-indigo-700 dark:text-indigo-300 shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* MODE 1: FLASHCARDS */}
      {subTab === 'flashcard' && (
        <div className="space-y-3.5">
          {/* Queue selector */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {[
              { id: 'smart' as const, label: '智能艾宾浩斯队列' },
              { id: 'starred' as const, label: `生词本 (${counts.starred})` },
              { id: 'weak' as const, label: `易错巩固 (${counts.learning})` },
            ].map((q) => (
              <button
                key={q.id}
                type="button"
                onClick={() => switchQueueMode(q.id)}
                className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                  queueMode === q.id
                    ? 'bg-indigo-600 text-white'
                    : 'bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                {q.label}
              </button>
            ))}
          </div>

          {!currentCard ? (
            <div className="rounded-3xl bg-white dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800 p-8 text-center space-y-3">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400">
                <Trophy className="h-7 w-7" />
              </div>
              <h3 className="text-lg font-bold">
                {queueMode === 'weak' && sessionDoneCount === 0
                  ? '暂无易错词需要巩固'
                  : '本轮单词已全部刷完！'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                本轮共复习 {sessionDoneCount} 次，间隔记忆引擎已为你安排下次最佳复习时间。
              </p>
              <button
                type="button"
                onClick={() => switchQueueMode('smart')}
                className="inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-5 py-2.5 text-xs font-bold text-white active:scale-95"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>开始新一轮智能复习</span>
              </button>
            </div>
          ) : (
            <>
              {/* Main Flashcard */}
              <div
                onClick={() => !revealed && setRevealed(true)}
                className="rounded-3xl bg-white dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800 p-5 shadow-sm transition-all"
              >
                {/* Meta row */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="rounded-lg bg-indigo-50 dark:bg-indigo-950/70 px-2 py-0.5 text-[11px] font-semibold text-indigo-700 dark:text-indigo-300">
                      {currentCard.category}
                    </span>
                    <span className="rounded-lg bg-amber-50 dark:bg-amber-950/50 px-2 py-0.5 text-[11px] font-semibold text-amber-700 dark:text-amber-400">
                      {'★'.repeat(currentCard.freq)} 高频
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-medium text-slate-400">
                      {cardIndex + 1}/{sessionQueue.length}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleStarWord(currentCard.id);
                      }}
                      aria-label="收藏到生词本"
                      className="rounded-full p-1.5 hover:bg-stone-100 dark:hover:bg-slate-800"
                    >
                      <Star
                        className={`h-4 w-4 ${
                          store.vocab[currentCard.id]?.starred
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-slate-400'
                        }`}
                      />
                    </button>
                  </div>
                </div>

                {/* Word & Phonetic */}
                <div className="mt-5 text-center">
                  <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                    {currentCard.word}
                  </h2>
                  <div className="mt-2.5 flex items-center justify-center gap-2.5">
                    <span className="font-mono text-sm text-slate-500 dark:text-slate-400">
                      {currentCard.phonetic}
                    </span>
                    <span className="rounded-md bg-stone-100 dark:bg-slate-800 px-1.5 py-0.5 text-xs font-semibold text-slate-600 dark:text-slate-300">
                      {currentCard.pos}
                    </span>
                    <SpeakButton id={`fc-word-${currentCard.id}`} text={currentCard.word} />
                  </div>
                </div>

                {/* Hidden vs Revealed content */}
                {!revealed ? (
                  <div className="mt-7 mb-2 flex flex-col items-center justify-center rounded-2xl border border-dashed border-stone-300 dark:border-slate-700 bg-stone-50/70 dark:bg-slate-800/40 py-10 px-4 text-center cursor-pointer">
                    <Eye className="h-6 w-6 text-indigo-500 mb-2" />
                    <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                      先在脑中回想中文释义与搭配
                    </p>
                    <p className="mt-1 text-xs text-slate-400">轻触卡片任意处查看完整解析</p>
                  </div>
                ) : (
                  <div className="mt-5 space-y-4 pt-4 border-t border-stone-100 dark:border-slate-800 animate-fade-in">
                    {/* Meaning */}
                    <div className="rounded-2xl bg-indigo-50/60 dark:bg-indigo-950/35 px-4 py-3 text-center">
                      <p className="text-base font-bold text-indigo-950 dark:text-indigo-200">
                        {currentCard.meaning}
                      </p>
                    </div>

                    {/* Collocations */}
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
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
                            className="inline-flex items-center gap-1.5 rounded-xl bg-stone-100 dark:bg-slate-800 px-2.5 py-1.5 text-left text-xs transition-colors hover:bg-indigo-50 dark:hover:bg-indigo-950/60"
                          >
                            <span className="font-semibold text-slate-800 dark:text-slate-100">
                              {col.en}
                            </span>
                            <span className="text-slate-500 dark:text-slate-400">{col.zh}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Example Sentence */}
                    <div className="rounded-2xl bg-stone-50 dark:bg-slate-800/60 p-3.5 space-y-1.5">
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-editorial text-[14px] leading-relaxed text-slate-800 dark:text-slate-100">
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

                    {/* Memory Tip */}
                    <div className="flex items-start gap-2 rounded-2xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/60 dark:border-amber-900/40 p-3">
                      <Lightbulb className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                      <p className="text-xs leading-relaxed text-amber-950 dark:text-amber-200">
                        <strong className="font-bold">速记点拨：</strong>
                        {currentCard.memoryTip}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              {!revealed ? (
                <button
                  type="button"
                  onClick={() => setRevealed(true)}
                  className="w-full rounded-2xl bg-indigo-600 py-3.5 text-sm font-bold text-white shadow-md shadow-indigo-600/20 active:scale-[0.99]"
                >
                  显示释义与真题例句
                </button>
              ) : (
                <div className="grid grid-cols-3 gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleGrade('again')}
                    className="flex flex-col items-center rounded-2xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900/60 py-3 text-rose-700 dark:text-rose-300 active:scale-95"
                  >
                    <span className="text-sm font-bold">不认识</span>
                    <span className="text-[10px] opacity-80">本轮稍后重测</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleGrade('hard')}
                    className="flex flex-col items-center rounded-2xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-900/60 py-3 text-amber-700 dark:text-amber-300 active:scale-95"
                  >
                    <span className="text-sm font-bold">模糊</span>
                    <span className="text-[10px] opacity-80">12小时后巩固</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleGrade('good')}
                    className="flex flex-col items-center rounded-2xl bg-emerald-600 py-3 text-white shadow-sm active:scale-95"
                  >
                    <span className="text-sm font-bold">认识</span>
                    <span className="text-[10px] text-emerald-100">标记已掌握</span>
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* MODE 2: SEARCHABLE WORD LIST */}
      {subTab === 'list' && (
        <div className="space-y-3">
          {/* Search box */}
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜索英文单词、中文释义或真题搭配..."
              className="w-full rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-indigo-500"
            />
          </div>

          {/* Status filters */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {[
              { id: 'all' as const, label: `全部 (${VOCAB_LIST.length})` },
              { id: 'starred' as const, label: `生词本 (${counts.starred})` },
              { id: 'learning' as const, label: `需巩固 (${counts.learning})` },
              { id: 'mastered' as const, label: `已掌握 (${counts.mastered})` },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setListFilter(f.id)}
                className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                  listFilter === f.id
                    ? 'bg-indigo-600 text-white'
                    : 'bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Category filters */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`shrink-0 rounded-xl px-2.5 py-1 text-[11px] font-semibold ${
                selectedCategory === 'all'
                  ? 'bg-slate-800 dark:bg-slate-200 text-white dark:text-slate-900'
                  : 'bg-stone-200/70 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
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
                    ? 'bg-slate-800 dark:bg-slate-200 text-white dark:text-slate-900'
                    : 'bg-stone-200/70 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Word items */}
          <div className="space-y-2.5">
            {filteredList.length === 0 ? (
              <div className="rounded-2xl bg-white dark:bg-slate-900 border border-stone-200/70 dark:border-slate-800 p-8 text-center text-xs text-slate-400">
                没有找到符合条件的单词，换个筛选条件试试。
              </div>
            ) : (
              filteredList.map((item) => {
                const p = store.vocab[item.id];
                const isExpanded = expandedWordId === item.id;
                const statusColor =
                  p?.status === 'mastered'
                    ? 'bg-emerald-500'
                    : p?.status === 'learning'
                    ? 'bg-amber-500'
                    : 'bg-stone-300 dark:bg-slate-700';

                return (
                  <div
                    key={item.id}
                    className="rounded-2xl bg-white dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800 overflow-hidden"
                  >
                    <div
                      onClick={() => setExpandedWordId(isExpanded ? null : item.id)}
                      className="flex items-center justify-between gap-2.5 p-3.5 cursor-pointer"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className={`h-2 w-2 rounded-full shrink-0 ${statusColor}`} />
                          <span className="text-base font-bold text-slate-900 dark:text-white">
                            {item.word}
                          </span>
                          <span className="font-mono text-xs text-slate-400 truncate">
                            {item.phonetic}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 line-clamp-1">
                          <span className="font-semibold text-indigo-600 dark:text-indigo-400 mr-1">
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
                              p?.starred ? 'fill-amber-400 text-amber-400' : 'text-slate-400'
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
                      <div className="border-t border-stone-100 dark:border-slate-800 bg-stone-50/70 dark:bg-slate-800/35 px-3.5 py-3 space-y-2.5 text-xs animate-fade-in">
                        <div className="flex flex-wrap gap-1.5">
                          {item.collocations.map((col, idx) => (
                            <span
                              key={idx}
                              className="rounded-lg bg-white dark:bg-slate-800 border border-stone-200/80 dark:border-slate-700 px-2 py-1"
                            >
                              <strong className="text-slate-800 dark:text-slate-100">{col.en}</strong>{' '}
                              <span className="text-slate-500 dark:text-slate-400">{col.zh}</span>
                            </span>
                          ))}
                        </div>
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="font-editorial text-[13px] text-slate-800 dark:text-slate-100">
                              {item.example}
                            </p>
                            <p className="mt-0.5 text-slate-500 dark:text-slate-400">{item.exampleCn}</p>
                          </div>
                          <SpeakButton id={`list-ex-${item.id}`} text={item.example} className="shrink-0" />
                        </div>
                        <p className="rounded-xl bg-amber-50/80 dark:bg-amber-950/30 px-2.5 py-2 text-amber-900 dark:text-amber-200">
                          <strong>助记：</strong>
                          {item.memoryTip}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* MODE 3: 10-WORD QUICK QUIZ */}
      {subTab === 'quiz' && (
        <div className="space-y-4">
          {quizFinished ? (
            <div className="rounded-3xl bg-white dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800 p-7 text-center space-y-3">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
                <Sparkles className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-extrabold">
                测验完成：{quizCorrect} / {quizItems.length} 题正确
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                答错的单词已自动加入「需巩固」复习队列，方便稍后重点背诵。
              </p>
              <button
                type="button"
                onClick={restartQuiz}
                className="inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-6 py-2.5 text-xs font-bold text-white active:scale-95"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>再测 10 个高频词</span>
              </button>
            </div>
          ) : (
            (() => {
              const current = quizItems[quizIndex];
              if (!current) return null;
              return (
                <div className="rounded-3xl bg-white dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800 p-5 space-y-5">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>
                      第 <strong className="text-indigo-600 dark:text-indigo-400">{quizIndex + 1}</strong> /{' '}
                      {quizItems.length} 题
                    </span>
                    <span>已答对 {quizCorrect} 题</span>
                  </div>

                  <div className="text-center py-2">
                    <h2 className="text-3xl font-extrabold tracking-tight">{current.target.word}</h2>
                    <div className="mt-2 flex items-center justify-center gap-2">
                      <span className="font-mono text-sm text-slate-400">{current.target.phonetic}</span>
                      <SpeakButton id={`quiz-word-${current.target.id}`} text={current.target.word} />
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    {current.options.map((opt) => {
                      const isPicked = selectedOptionId === opt.id;
                      const isRight = opt.id === current.target.id;
                      let style =
                        'bg-stone-50 dark:bg-slate-800/70 border-stone-200 dark:border-slate-700 text-slate-800 dark:text-slate-100';
                      if (selectedOptionId !== null) {
                        if (isRight) {
                          style =
                            'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-800 dark:text-emerald-200';
                        } else if (isPicked) {
                          style =
                            'bg-rose-50 dark:bg-rose-950/60 border-rose-500 text-rose-800 dark:text-rose-200';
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
                            <Check className="h-4 w-4 shrink-0 text-emerald-600" />
                          )}
                          {selectedOptionId !== null && isPicked && !isRight && (
                            <X className="h-4 w-4 shrink-0 text-rose-600" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {selectedOptionId !== null && (
                    <div className="space-y-3 pt-1 animate-fade-in">
                      <p className="rounded-xl bg-stone-50 dark:bg-slate-800/60 p-3 text-xs text-slate-600 dark:text-slate-300">
                        <strong className="text-indigo-600 dark:text-indigo-400">例句：</strong>
                        {current.target.example}（{current.target.exampleCn}）
                      </p>
                      <button
                        type="button"
                        onClick={handleNextQuiz}
                        className="w-full rounded-2xl bg-indigo-600 py-3 text-sm font-bold text-white active:scale-[0.99]"
                      >
                        {quizIndex + 1 >= quizItems.length ? '查看测验成绩' : '下一题'}
                      </button>
                    </div>
                  )}
                </div>
              );
            })()
          )}
        </div>
      )}
    </div>
  );
};
