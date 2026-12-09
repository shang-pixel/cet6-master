import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ParagraphMockRecord, UserProgressStore, UserSettings, VocabItem } from '../types';
import { VOCAB_LIST } from '../data/vocab';
import {
  createDefaultStore,
  getTodayKey,
  gradeWordProgress,
  loadStore,
  parseCustomVocabText,
  saveStore,
  type ReviewRating,
} from '../utils/storage';
import { ttsService } from '../utils/tts';

interface AppContextValue {
  store: UserProgressStore;
  allVocab: VocabItem[];
  speakingId: string | null;
  speakingLineIndex: number | null;
  speak: (id: string, text: string, rateOverride?: number) => void;
  speakSequence: (id: string, lines: string[], rateOverride?: number, pauseMs?: number) => void;
  stopSpeak: () => void;
  reviewWord: (wordId: string, rating: ReviewRating) => void;
  toggleStarWord: (wordId: string) => void;
  importCustomVocab: (rawText: string) => { added: number; skipped: number };
  removeCustomVocab: (wordId: string) => void;
  toggleStarPhrase: (phraseId: string) => void;
  toggleStarSentence: (sentenceId: string) => void;
  toggleMasteredSentence: (sentenceId: string) => void;
  recordTranslationPractice: () => void;
  saveParagraphRecord: (paragraphId: string, record: ParagraphMockRecord) => void;
  toggleStarListeningPhrase: (phraseId: string) => void;
  toggleCompletedListening: (passageId: string) => void;
  recordListeningPractice: () => void;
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
  const [speakingState, setSpeakingState] = useState<{ id: string | null; lineIndex: number | null }>({
    id: null,
    lineIndex: null,
  });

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
    return ttsService.subscribe(setSpeakingState);
  }, []);

  const allVocab = useMemo<VocabItem[]>(
    () => [...store.customVocab, ...VOCAB_LIST],
    [store.customVocab]
  );

  const speak = useCallback(
    (id: string, text: string, rateOverride?: number) => {
      void ttsService.speak(id, {
        text,
        lang: store.settings.ttsLang,
        rate: rateOverride ?? store.settings.ttsRate,
      });
    },
    [store.settings.ttsLang, store.settings.ttsRate]
  );

  const speakSequence = useCallback(
    (id: string, lines: string[], rateOverride?: number, pauseMs = 650) => {
      void ttsService.speakSequence(id, lines, {
        lang: store.settings.ttsLang,
        rate: rateOverride ?? store.settings.ttsRate,
        pauseMs,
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
      field: 'wordsReviewed' | 'translationsPracticed' | 'essaysStudied' | 'listeningPracticed'
    ) => {
      const today = getTodayKey();
      const cur = prev.dailyLog[today] ?? {
        wordsReviewed: 0,
        translationsPracticed: 0,
        essaysStudied: 0,
        listeningPracticed: 0,
      };
      return {
        ...prev.dailyLog,
        [today]: {
          ...cur,
          [field]: (cur[field] ?? 0) + 1,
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

  const importCustomVocab = useCallback(
    (rawText: string) => {
      const existingSet = new Set(allVocab.map((w) => w.word.toLowerCase()));
      const { items, skipped } = parseCustomVocabText(rawText, existingSet);
      if (items.length > 0) {
        setStore((prev) => ({
          ...prev,
          customVocab: [...items, ...prev.customVocab],
        }));
      }
      return { added: items.length, skipped };
    },
    [allVocab]
  );

  const removeCustomVocab = useCallback((wordId: string) => {
    setStore((prev) => {
      const nextVocab = { ...prev.vocab };
      delete nextVocab[wordId];
      return {
        ...prev,
        customVocab: prev.customVocab.filter((w) => w.id !== wordId),
        vocab: nextVocab,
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

  const saveParagraphRecord = useCallback(
    (paragraphId: string, record: ParagraphMockRecord) => {
      setStore((prev) => ({
        ...prev,
        paragraphRecords: {
          ...prev.paragraphRecords,
          [paragraphId]: record,
        },
        dailyLog: bumpDaily(prev, 'translationsPracticed'),
      }));
    },
    [bumpDaily]
  );

  const toggleStarListeningPhrase = useCallback((phraseId: string) => {
    setStore((prev) => ({
      ...prev,
      starredListeningPhrases: toggleInList(prev.starredListeningPhrases, phraseId),
    }));
  }, []);

  const toggleCompletedListening = useCallback(
    (passageId: string) => {
      setStore((prev) => {
        const already = prev.completedListeningIds.includes(passageId);
        return {
          ...prev,
          completedListeningIds: toggleInList(prev.completedListeningIds, passageId),
          dailyLog: already ? prev.dailyLog : bumpDaily(prev, 'listeningPracticed'),
        };
      });
    },
    [bumpDaily]
  );

  const recordListeningPractice = useCallback(() => {
    setStore((prev) => ({
      ...prev,
      dailyLog: bumpDaily(prev, 'listeningPracticed'),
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
        customVocab: Array.isArray(parsed.customVocab) ? parsed.customVocab : [],
        paragraphRecords: parsed.paragraphRecords ?? {},
        starredListeningPhrases: parsed.starredListeningPhrases ?? defaults.starredListeningPhrases,
        completedListeningIds: parsed.completedListeningIds ?? [],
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
      allVocab,
      speakingId: speakingState.id,
      speakingLineIndex: speakingState.lineIndex,
      speak,
      speakSequence,
      stopSpeak,
      reviewWord,
      toggleStarWord,
      importCustomVocab,
      removeCustomVocab,
      toggleStarPhrase,
      toggleStarSentence,
      toggleMasteredSentence,
      recordTranslationPractice,
      saveParagraphRecord,
      toggleStarListeningPhrase,
      toggleCompletedListening,
      recordListeningPractice,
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
      allVocab,
      speakingState,
      speak,
      speakSequence,
      stopSpeak,
      reviewWord,
      toggleStarWord,
      importCustomVocab,
      removeCustomVocab,
      toggleStarPhrase,
      toggleStarSentence,
      toggleMasteredSentence,
      recordTranslationPractice,
      saveParagraphRecord,
      toggleStarListeningPhrase,
      toggleCompletedListening,
      recordListeningPractice,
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
