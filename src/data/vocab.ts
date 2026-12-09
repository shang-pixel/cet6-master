import { VOCAB_PART_1 } from './vocabPart1';
import { VOCAB_PART_2 } from './vocabPart2';
import { VOCAB_PART_3 } from './vocabPart3';
import { VOCAB_PART_4 } from './vocabPart4';
import { VOCAB_PART_5 } from './vocabPart5';
import { VOCAB_PART_6 } from './vocabPart6';
import type { VocabCategory, VocabItem } from '../types';

const RAW_ALL: VocabItem[] = [
  ...VOCAB_PART_1,
  ...VOCAB_PART_2,
  ...VOCAB_PART_3,
  ...VOCAB_PART_4,
  ...VOCAB_PART_5,
  ...VOCAB_PART_6,
];

// Defensive runtime deduplication by lowercase word
const seen = new Set<string>();
export const VOCAB_LIST: VocabItem[] = RAW_ALL.filter((item) => {
  const key = item.word.trim().toLowerCase();
  if (seen.has(key)) return false;
  seen.add(key);
  return true;
});

export const VOCAB_CATEGORIES: VocabCategory[] = [
  '高频动词',
  '学术形容词',
  '社会与经济',
  '科技与创新',
  '文化与教育',
  '逻辑与抽象',
  '自定义词库',
];
