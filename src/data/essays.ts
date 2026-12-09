import { ESSAYS_PART_1 } from './essaysPart1';
import { ESSAYS_PART_2, ESSAY_TEMPLATES } from './essaysPart2';
import { ESSAYS_PART_3 } from './essaysPart3';
import type { EssayGenre, PredictedEssay, TemplateCategory } from '../types';

export const PREDICTED_ESSAYS: PredictedEssay[] = [
  ...ESSAYS_PART_1,
  ...ESSAYS_PART_2,
  ...ESSAYS_PART_3,
];
export { ESSAY_TEMPLATES };

export const ESSAY_GENRES: EssayGenre[] = [
  '观点思辨',
  '现象剖析',
  '问题解决',
  '名言哲理',
  '文化热点',
];

export const TEMPLATE_CATEGORIES: TemplateCategory[] = [
  '开头破题',
  '展开论证',
  '举例与数据',
  '让步与辩证',
  '结尾升华',
];
