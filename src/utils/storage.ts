import type {
  DailyActivity,
  UserProgressStore,
  UserSettings,
  VocabItem,
  WordProgress,
} from '../types';

const STORAGE_KEY = 'cet6_master_store_v1';

const DAY_MS = 24 * 60 * 60 * 1000;
const REVIEW_INTERVALS_DAYS = [1, 3, 7, 15, 30];

export function getTodayKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getNextDefaultExamDate(): string {
  // Default to upcoming June or December CET-6 Saturday target
  const now = new Date();
  const y = now.getFullYear();
  const m = now.getMonth() + 1;
  if (m < 6 || (m === 6 && now.getDate() <= 14)) {
    return `${y}-06-14`;
  }
  if (m < 12 || (m === 12 && now.getDate() <= 13)) {
    return `${y}-12-13`;
  }
  return `${y + 1}-06-13`;
}

export const DEFAULT_SETTINGS: UserSettings = {
  darkMode: false,
  ttsLang: 'en-US',
  ttsRate: 0.95,
  autoSpeakWord: true,
  dailyWordGoal: 20,
  examDate: getNextDefaultExamDate(),
};

export function createDefaultStore(): UserProgressStore {
  return {
    vocab: {},
    starredPhrases: ['tp01', 'tp02', 'tp27', 'tp39'],
    starredSentences: ['ts01'],
    masteredSentences: [],
    starredEssays: ['e01'],
    practicedEssays: [],
    starredTemplates: ['et01', 'et18', 'et24'],
    dailyLog: {},
    settings: { ...DEFAULT_SETTINGS },
  };
}

export function loadStore(): UserProgressStore {
  if (typeof window === 'undefined') return createDefaultStore();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultStore();
    const parsed = JSON.parse(raw) as Partial<UserProgressStore>;
    const defaults = createDefaultStore();
    return {
      ...defaults,
      ...parsed,
      vocab: parsed.vocab ?? defaults.vocab,
      dailyLog: parsed.dailyLog ?? defaults.dailyLog,
      settings: {
        ...DEFAULT_SETTINGS,
        ...(parsed.settings ?? {}),
      },
    };
  } catch {
    return createDefaultStore();
  }
}

export function saveStore(store: UserProgressStore): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    // ignore quota error
  }
}

export type ReviewRating = 'again' | 'hard' | 'good';

export function gradeWordProgress(
  prev: WordProgress | undefined,
  rating: ReviewRating,
  now = Date.now()
): WordProgress {
  const base: WordProgress = prev ?? {
    status: 'new',
    level: 0,
    nextReviewAt: 0,
    lastReviewedAt: 0,
    wrongCount: 0,
    starred: false,
  };

  if (rating === 'again') {
    return {
      ...base,
      status: 'learning',
      level: 0,
      wrongCount: base.wrongCount + 1,
      lastReviewedAt: now,
      nextReviewAt: now + 5 * 60 * 1000, // 5 minutes later
    };
  }

  if (rating === 'hard') {
    return {
      ...base,
      status: 'learning',
      level: Math.max(1, Math.min(base.level, 2)),
      lastReviewedAt: now,
      nextReviewAt: now + 12 * 60 * 60 * 1000, // 12 hours later
    };
  }

  // rating === 'good'
  const nextLevel = Math.min(base.level + 1, REVIEW_INTERVALS_DAYS.length);
  const days = REVIEW_INTERVALS_DAYS[Math.min(nextLevel - 1, REVIEW_INTERVALS_DAYS.length - 1)];
  return {
    ...base,
    status: 'mastered',
    level: nextLevel,
    lastReviewedAt: now,
    nextReviewAt: now + days * DAY_MS,
  };
}

export function buildStudyQueue(
  allWords: VocabItem[],
  vocabProgress: Record<string, WordProgress>,
  filter: 'smart' | 'starred' | 'weak' = 'smart',
  now = Date.now()
): VocabItem[] {
  if (filter === 'starred') {
    const starred = allWords.filter((w) => vocabProgress[w.id]?.starred);
    return starred.length > 0 ? starred : allWords.slice(0, 20);
  }

  if (filter === 'weak') {
    const weak = allWords
      .filter((w) => {
        const p = vocabProgress[w.id];
        return p && (p.status === 'learning' || p.wrongCount > 0);
      })
      .sort((a, b) => (vocabProgress[b.id]?.wrongCount ?? 0) - (vocabProgress[a.id]?.wrongCount ?? 0));
    return weak;
  }

  const dueReview: VocabItem[] = [];
  const unseenHigh: VocabItem[] = [];
  const unseenNormal: VocabItem[] = [];
  const futureReview: VocabItem[] = [];

  for (const word of allWords) {
    const p = vocabProgress[word.id];
    if (!p || p.status === 'new') {
      if (word.freq === 5) unseenHigh.push(word);
      else unseenNormal.push(word);
    } else if (p.status === 'learning' || p.nextReviewAt <= now) {
      dueReview.push(word);
    } else {
      futureReview.push(word);
    }
  }

  dueReview.sort(
    (a, b) => (vocabProgress[a.id]?.nextReviewAt ?? 0) - (vocabProgress[b.id]?.nextReviewAt ?? 0)
  );
  futureReview.sort(
    (a, b) => (vocabProgress[a.id]?.nextReviewAt ?? 0) - (vocabProgress[b.id]?.nextReviewAt ?? 0)
  );

  return [...dueReview, ...unseenHigh, ...unseenNormal, ...futureReview];
}

export function calculateStreak(dailyLog: Record<string, DailyActivity>): number {
  let streak = 0;
  const cursor = new Date();

  const hasActivity = (key: string) => {
    const a = dailyLog[key];
    return !!a && a.wordsReviewed + a.translationsPracticed + a.essaysStudied > 0;
  };

  // If today has no activity yet, check starting from yesterday so streak doesn't appear broken mid-day
  if (!hasActivity(getTodayKey(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
  }

  while (hasActivity(getTodayKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  return streak;
}

export function getLast7DaysActivity(
  dailyLog: Record<string, DailyActivity>
): { dateKey: string; label: string; total: number; words: number }[] {
  const days = ['日', '一', '二', '三', '四', '五', '六'];
  const result: { dateKey: string; label: string; total: number; words: number }[] = [];
  const now = new Date();

  for (let i = 6; i >= 0; i -= 1) {
    const d = new Date(now);
    d.setDate(now.getDate() - i);
    const key = getTodayKey(d);
    const entry = dailyLog[key];
    const words = entry?.wordsReviewed ?? 0;
    const total = words + (entry?.translationsPracticed ?? 0) * 2 + (entry?.essaysStudied ?? 0) * 5;
    result.push({
      dateKey: key,
      label: i === 0 ? '今日' : `周${days[d.getDay()]}`,
      total,
      words,
    });
  }

  return result;
}

export function daysUntilDate(isoDate: string): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(target.getTime())) return 0;
  const diff = Math.ceil((target.getTime() - today.getTime()) / DAY_MS);
  return Math.max(0, diff);
}
