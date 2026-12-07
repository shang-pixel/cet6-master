export type TabId = 'home' | 'vocab' | 'translation' | 'essay';

export type VocabCategory =
  | '高频动词'
  | '学术形容词'
  | '社会与经济'
  | '科技与创新'
  | '文化与教育'
  | '逻辑与抽象';

export interface VocabItem {
  id: string;
  word: string;
  phonetic: string;
  pos: string;
  meaning: string;
  freq: 3 | 4 | 5;
  category: VocabCategory;
  collocations: { en: string; zh: string }[];
  example: string;
  exampleCn: string;
  memoryTip: string;
}

export type TranslationTopic =
  | '政策与经济'
  | '科技与创新'
  | '文化与传统'
  | '生态与环保'
  | '教育与民生'
  | '万能句型';

export interface TranslationPhrase {
  id: string;
  zh: string;
  en: string;
  topic: TranslationTopic;
  freq: 4 | 5;
  note?: string;
}

export interface TranslationSentence {
  id: string;
  title: string;
  topic: Exclude<TranslationTopic, '万能句型'>;
  difficulty: 1 | 2 | 3;
  zh: string;
  en: string;
  keywords: { zh: string; en: string }[];
  tip: string;
}

export type EssayGenre = '观点思辨' | '现象剖析' | '问题解决' | '名言哲理' | '文化热点';

export interface EssaySentence {
  en: string;
  zh: string;
  highlightPhrases?: string[];
}

export interface EssayParagraph {
  role: string;
  sentences: EssaySentence[];
}

export interface PredictedEssay {
  id: string;
  title: string;
  titleCn: string;
  genre: EssayGenre;
  hotness: 4 | 5;
  examDirections: string;
  analysis: string;
  outline: { part: string; point: string }[];
  paragraphs: EssayParagraph[];
  vocabHighlights: { phrase: string; meaning: string }[];
  clozeTargets: string[];
}

export type TemplateCategory =
  | '开头破题'
  | '展开论证'
  | '举例与数据'
  | '让步与辩证'
  | '结尾升华';

export interface EssayTemplate {
  id: string;
  category: TemplateCategory;
  level: '稳妥高频' | '惊艳提分';
  en: string;
  zh: string;
  usage: string;
}

export type WordMasteryStatus = 'new' | 'learning' | 'mastered';

export interface WordProgress {
  status: WordMasteryStatus;
  level: number; // 0..5
  nextReviewAt: number; // epoch ms
  lastReviewedAt: number;
  wrongCount: number;
  starred: boolean;
}

export interface DailyActivity {
  wordsReviewed: number;
  translationsPracticed: number;
  essaysStudied: number;
}

export interface UserSettings {
  darkMode: boolean;
  ttsLang: 'en-US' | 'en-GB';
  ttsRate: number; // 0.75 | 0.95 | 1.15
  autoSpeakWord: boolean;
  dailyWordGoal: number;
  examDate: string; // YYYY-MM-DD
}

export interface UserProgressStore {
  vocab: Record<string, WordProgress>;
  starredPhrases: string[];
  starredSentences: string[];
  masteredSentences: string[];
  starredEssays: string[];
  practicedEssays: string[];
  starredTemplates: string[];
  dailyLog: Record<string, DailyActivity>; // YYYY-MM-DD -> stats
  settings: UserSettings;
}
