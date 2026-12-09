import type { TranslationPhrase } from '../types';

export const TRANSLATION_PHRASES_EXTRA: TranslationPhrase[] = [
  // 政策与经济 (+6 -> 20)
  { id: 'tp73', zh: '供给侧结构性改革', en: 'supply-side structural reform', topic: '政策与经济', freq: 4, note: '经济结构优化高频词组' },
  { id: 'tp74', zh: '营商环境', en: 'business environment', topic: '政策与经济', freq: 5, note: '优化营商环境: optimize the business environment' },
  { id: 'tp75', zh: '区域协调发展', en: 'coordinated regional development', topic: '政策与经济', freq: 5, note: '长三角/粤港澳大湾区话题常用' },
  { id: 'tp76', zh: '实体经济', en: 'the real economy', topic: '政策与经济', freq: 4, note: '与数字经济 the digital economy 相对' },
  { id: 'tp77', zh: '自由贸易试验区', en: 'pilot free trade zones (FTZs)', topic: '政策与经济', freq: 4, note: '高水平开放平台' },
  { id: 'tp78', zh: '消费升级', en: 'consumption upgrading', topic: '政策与经济', freq: 5, note: '满足多元化消费需求: meet diversified consumer demand' },

  // 科技与创新 (+6 -> 18)
  { id: 'tp79', zh: '大语言模型', en: 'large language models (LLMs)', topic: '科技与创新', freq: 5, note: 'AI 热点新词，作文与翻译两用' },
  { id: 'tp80', zh: '智慧城市', en: 'smart cities', topic: '科技与创新', freq: 5, note: '智慧交通: smart transportation' },
  { id: 'tp81', zh: '量子计算', en: 'quantum computing', topic: '科技与创新', freq: 4, note: '前沿科技: cutting-edge technology' },
  { id: 'tp82', zh: '无人机配送', en: 'drone delivery', topic: '科技与创新', freq: 4, note: '低空经济: the low-altitude economy' },
  { id: 'tp83', zh: '国产大飞机', en: 'domestically developed large passenger aircraft', topic: '科技与创新', freq: 4, note: '如 C919 投入商业运营: enter commercial service' },
  { id: 'tp84', zh: '产业链供应链韧性', en: 'resilience of industrial and supply chains', topic: '科技与创新', freq: 4, note: '保障安全稳定: ensure security and stability' },

  // 文化与传统 (+6 -> 18)
  { id: 'tp85', zh: '国潮 / 国风', en: 'guochao / China-chic fashion', topic: '文化与传统', freq: 5, note: '近年青年文化热词' },
  { id: 'tp86', zh: '京剧', en: 'Peking Opera', topic: '文化与传统', freq: 5, note: '国粹: national quintessence / national treasure' },
  { id: 'tp87', zh: '中国园林', en: 'classical Chinese gardens', topic: '文化与传统', freq: 4, note: '天人合一: harmony between man and nature' },
  { id: 'tp88', zh: '文创产品', en: 'cultural and creative products', topic: '文化与传统', freq: 5, note: '博物馆文创热常用表达' },
  { id: 'tp89', zh: '春节申遗成功', en: 'the inscription of Spring Festival on the UNESCO heritage list', topic: '文化与传统', freq: 5, note: '传统节日翻译大热点' },
  { id: 'tp90', zh: '和而不同', en: 'harmony in diversity', topic: '文化与传统', freq: 5, note: '中华传统哲理名言权威译法' },

  // 生态与环保 (+4 -> 15)
  { id: 'tp91', zh: '循环经济', en: 'circular economy', topic: '生态与环保', freq: 5, note: '变废为宝: turn waste into resources' },
  { id: 'tp92', zh: '荒漠化防治', en: 'desertification control', topic: '生态与环保', freq: 4, note: '三北防护林工程: the Three-North Shelterbelt Program' },
  { id: 'tp93', zh: '湿地保护与修复', en: 'wetland conservation and restoration', topic: '生态与环保', freq: 4, note: '生态屏障: ecological barrier' },
  { id: 'tp94', zh: '光伏与风电', en: 'solar photovoltaic and wind power', topic: '生态与环保', freq: 5, note: '装机容量: installed capacity' },

  // 教育与民生 (+4 -> 15)
  { id: 'tp95', zh: '银发经济', en: 'the silver economy', topic: '教育与民生', freq: 5, note: '适老化改造: age-friendly renovation' },
  { id: 'tp96', zh: '全民阅读', en: 'nationwide reading', topic: '教育与民生', freq: 5, note: '书香社会: a reading-oriented society' },
  { id: 'tp97', zh: '职业教育', en: 'vocational education', topic: '教育与民生', freq: 4, note: '技能型人才: skilled professionals' },
  { id: 'tp98', zh: '心理健康服务', en: 'mental health services', topic: '教育与民生', freq: 5, note: '疏导压力: relieve psychological pressure' },

  // 万能句型 (+2 -> 14)
  { id: 'tp99', zh: '得益于……的持续推进', en: 'thanks to the continuous advancement of...', topic: '万能句型', freq: 5, note: '原因状语开篇利器' },
  { id: 'tp100', zh: '展望未来，我们有理由相信……', en: 'looking ahead, we have every reason to believe that...', topic: '万能句型', freq: 5, note: '段落结尾万能升华句' },
];
