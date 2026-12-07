import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { UserProgressStore, UserSettings } from '../types';
import {
  createDefaultStore,
  getTodayKey,
  gradeWordProgress,
  loadStore,
  saveStore,
  type ReviewRating,
} from '../utils/storage';
import { ttsService } from '../utils/tts';

interface AppContextValue {
  store: UserProgressStore;
  speakingId: string | null;
  speak: (id: string, text: string) => void;
  stopSpeak: () => void;
  reviewWord: (wordId: string, rating: ReviewRating) => void;
  toggleStarWord: (wordId: string) => void;
  toggleStarPhrase: (phraseId: string) => void;
  toggleStarSentence: (sentenceId: string) => void;
  toggleMasteredSentence: (sentenceId: string) => void;
  recordTranslationPractice: () => void;
  toggleStarEssay: (essayId: string) => void;
  togglePracticedEssay: (essayId: string) => void;
  toggleStarTemplate: (templateId: string) => void;
  updateSettings: (partial: Partial<UserSettings>) => void;
  resetAllProgress: () => void;
  exportStoreJson: () => string;
  importStoreJson: (json: string) => boolean;
}

const AppContext = createContext<AppContextValue | null>(null);

function toggleInList(list: string[], id: string): string[] {
  return list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [store, setStore] = useState<UserProgressStore>(() => loadStore());
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  useEffect(() => {
    saveStore(store);
  }, [store]);

  useEffect(() => {
    const root = document.documentElement;
    if (store.settings.darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [store.settings.darkMode]);

  useEffect(() => {
    return ttsService.subscribe(setSpeakingId);
  }, []);

  const speak = useCallback(
    (id: string, text: string) => {
      void ttsService.speak(id, {
        text,
        lang: store.settings.ttsLang,
        rate: store.settings.ttsRate,
      });
    },
    [store.settings.ttsLang, store.settings.ttsRate]
  );

  const stopSpeak = useCallback(() => {
    void ttsService.stop();
  }, []);

  const bumpDaily = useCallback(
    (
      prev: UserProgressStore,
      field: 'wordsReviewed' | 'translationsPracticed' | 'essaysStudied'
    ) => {
      const today = getTodayKey();
      const cur = prev.dailyLog[today] ?? {
        wordsReviewed: 0,
        translationsPracticed: 0,
        essaysStudied: 0,
      };
      return {
        ...prev.dailyLog,
        [today]: {
          ...cur,
          [field]: cur[field] + 1,
        },
      };
    },
    []
  );

  const reviewWord = useCallback(
    (wordId: string, rating: ReviewRating) => {
      setStore((prev) => ({
        ...prev,
        vocab: {
          ...prev.vocab,
          [wordId]: gradeWordProgress(prev.vocab[wordId], rating),
        },
        dailyLog: bumpDaily(prev, 'wordsReviewed'),
      }));
    },
    [bumpDaily]
  );

  const toggleStarWord = useCallback((wordId: string) => {
    setStore((prev) => {
      const existing = prev.vocab[wordId] ?? {
        status: 'new' as const,
        level: 0,
        nextReviewAt: 0,
        lastReviewedAt: 0,
        wrongCount: 0,
        starred: false,
      };
      return {
        ...prev,
        vocab: {
          ...prev.vocab,
          [wordId]: { ...existing, starred: !existing.starred },
        },
      };
    });
  }, []);

  const toggleStarPhrase = useCallback((phraseId: string) => {
    setStore((prev) => ({
      ...prev,
      starredPhrases: toggleInList(prev.starredPhrases, phraseId),
    }));
  }, []);

  const toggleStarSentence = useCallback((sentenceId: string) => {
    setStore((prev) => ({
      ...prev,
      starredSentences: toggleInList(prev.starredSentences, sentenceId),
    }));
  }, []);

  const toggleMasteredSentence = useCallback(
    (sentenceId: string) => {
      setStore((prev) => {
        const already = prev.masteredSentences.includes(sentenceId);
        return {
          ...prev,
          masteredSentences: toggleInList(prev.masteredSentences, sentenceId),
          dailyLog: already ? prev.dailyLog : bumpDaily(prev, 'translationsPracticed'),
        };
      });
    },
    [bumpDaily]
  );

  const recordTranslationPractice = useCallback(() => {
    setStore((prev) => ({
      ...prev,
      dailyLog: bumpDaily(prev, 'translationsPracticed'),
    }));
  }, [bumpDaily]);

  const toggleStarEssay = useCallback((essayId: string) => {
    setStore((prev) => ({
      ...prev,
      starredEssays: toggleInList(prev.starredEssays, essayId),
    }));
  }, []);

  const togglePracticedEssay = useCallback(
    (essayId: string) => {
      setStore((prev) => {
        const already = prev.practicedEssays.includes(essayId);
        return {
          ...prev,
          practicedEssays: toggleInList(prev.practicedEssays, essayId),
          dailyLog: already ? prev.dailyLog : bumpDaily(prev, 'essaysStudied'),
        };
      });
    },
    [bumpDaily]
  );

  const toggleStarTemplate = useCallback((templateId: string) => {
    setStore((prev) => ({
      ...prev,
      starredTemplates: toggleInList(prev.starredTemplates, templateId),
    }));
  }, []);

  const updateSettings = useCallback((partial: Partial<UserSettings>) => {
    setStore((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...partial },
    }));
  }, []);

  const resetAllProgress = useCallback(() => {
    setStore((prev) => ({
      ...createDefaultStore(),
      settings: prev.settings,
    }));
  }, []);

  const exportStoreJson = useCallback(() => JSON.stringify(store, null, 2), [store]);

  const importStoreJson = useCallback((json: string): boolean => {
    try {
      const parsed = JSON.parse(json) as Partial<UserProgressStore>;
      if (!parsed || typeof parsed !== 'object' || !parsed.vocab) return false;
      const defaults = createDefaultStore();
      setStore({
        ...defaults,
        ...parsed,
        settings: { ...defaults.settings, ...(parsed.settings ?? {}) },
      });
      return true;
    } catch {
      return false;
    }
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      store,
      speakingId,
      speak,
      stopSpeak,
      reviewWord,
      toggleStarWord,
      toggleStarPhrase,
      toggleStarSentence,
      toggleMasteredSentence,
      recordTranslationPractice,
      toggleStarEssay,
      togglePracticedEssay,
      toggleStarTemplate,
      updateSettings,
      resetAllProgress,
      exportStoreJson,
      importStoreJson,
    }),
    [
      store,
      speakingId,
      speak,
      stopSpeak,
      reviewWord,
      toggleStarWord,
      toggleStarPhrase,
      toggleStarSentence,
      toggleMasteredSentence,
      recordTranslationPractice,
      toggleStarEssay,
      togglePracticedEssay,
      toggleStarTemplate,
      updateSettings,
      resetAllProgress,
      exportStoreJson,
      importStoreJson,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
