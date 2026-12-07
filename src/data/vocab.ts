import { VOCAB_PART_1 } from './vocabPart1';
import { VOCAB_PART_2 } from './vocabPart2';
import type { VocabCategory, VocabItem } from '../types';

export const VOCAB_LIST: VocabItem[] = [...VOCAB_PART_1, ...VOCAB_PART_2];

export const VOCAB_CATEGORIES: VocabCategory[] = [
  '高频动词',
  '学术形容词',
  '社会与经济',
  '科技与创新',
  '文化与教育',
  '逻辑与抽象',
];
