import type { PredictedEssay } from '../types';

export const ESSAYS_PART_1: PredictedEssay[] = [
  {
    id: 'e01',
    title: 'AI Tools and Independent Thinking',
    titleCn: '人工智能工具与大学生自主思考',
    genre: '观点思辨',
    hotness: 5,
    examDirections:
      'Directions: For this part, you are allowed 30 minutes to write an essay on whether college students should rely on AI tools in academic study. You should write at least 150 words but no more than 200 words.',
    analysis:
      '2026-2027年六级头号押题热点！切忌一味肯定或全盘否定，最佳高分立意是“辩证看待 + 明确立场”：承认 AI 在效率与资料检索上的优势，指出过度依赖会削弱批判性思维，结论落脚于“将 AI 作为思维助手而非替代品”。',
    outline: [
      { part: '第一段 · 引出话题', point: 'AI工具在高校日益普及，引发热议，亮明“善用而不依赖”的核心观点。' },
      { part: '第二段 · 辩证分析', point: '先肯定其辅助效率价值，再重点剖析盲目依赖导致的认知退化与学术诚信风险。' },
      { part: '第三段 · 总结升华', point: '提出合理边界：把 AI 定位为脚手架，坚守独立思考与创造力。' },
    ],
    paragraphs: [
      {
        role: '第一段：引入背景 + 亮明立场',
        sentences: [
          {
            en: 'In recent years, generative artificial intelligence has become virtually ubiquitous on university campuses, sparking heated debate over its role in academic learning.',
            zh: '近年来，生成式人工智能在大学校园中几乎无处不在，引发了关于其在学术学习中角色的激烈讨论。',
            highlightPhrases: ['virtually ubiquitous', 'sparking heated debate'],
          },
          {
            en: 'While AI offers undeniable efficiency, I firmly believe that students should treat it as an intellectual assistant rather than a substitute for independent thinking.',
            zh: '尽管人工智能提供了无可否认的效率，但我坚信学生应将其视为智力助手，而非独立思考的替代品。',
            highlightPhrases: ['treat it as', 'rather than a substitute for'],
          },
        ],
      },
      {
        role: '第二段：双面论证 + 核心剖析',
        sentences: [
          {
            en: 'Admittedly, AI tools can streamline literature searches, clarify complex concepts, and provide instant language feedback, thereby freeing learners from tedious routines.',
            zh: '诚然，人工智能工具可以简化文献检索、厘清复杂概念并提供即时语言反馈，从而将学习者从繁琐的常规事务中解放出来。',
            highlightPhrases: ['Admittedly', 'thereby freeing learners from'],
          },
          {
            en: 'However, uncritical reliance on automated answers poses a profound threat to cognitive growth.',
            zh: '然而，对自动生成答案的盲目依赖对认知成长构成了深远威胁。',
            highlightPhrases: ['uncritical reliance', 'poses a profound threat to'],
          },
          {
            en: 'When students delegate outlining, reasoning, and drafting entirely to algorithms, they forfeit the invaluable struggle that fosters analytical competence and genuine creativity.',
            zh: '当学生将拟定提纲、推理和起草完全交给算法时，他们便放弃了能够培养分析能力与真正创造力的宝贵思维锤炼。',
            highlightPhrases: ['fosters analytical competence'],
          },
          {
            en: 'Moreover, since AI models occasionally fabricate citations, passive acceptance may even compromise academic integrity.',
            zh: '此外，由于人工智能模型偶尔会编造引文，被动接受甚至可能损害学术诚信。',
            highlightPhrases: ['compromise academic integrity'],
          },
        ],
      },
      {
        role: '第三段：理性收束 + 行动建议',
        sentences: [
          {
            en: 'In conclusion, technology should empower human intellect instead of dulling it.',
            zh: '总之，技术应当赋能人类智慧，而不是使其钝化。',
            highlightPhrases: ['empower human intellect'],
          },
          {
            en: 'Only by critically verifying AI outputs and preserving original reflection can college students harness this paradigm shift to become truly versatile thinkers.',
            zh: '唯有批判性地核查人工智能输出并坚持原创思考，大学生才能驾驭这一范式变革，成长为真正全面发展的思考者。',
            highlightPhrases: ['Only by', 'harness this paradigm shift'],
          },
        ],
      },
    ],
    vocabHighlights: [
      { phrase: 'virtually ubiquitous', meaning: '几乎无处不在' },
      { phrase: 'uncritical reliance', meaning: '不加批判的依赖' },
      { phrase: 'poses a profound threat to', meaning: '对……构成深远威胁' },
      { phrase: 'compromise academic integrity', meaning: '损害学术诚信' },
      { phrase: 'harness this paradigm shift', meaning: '驾驭这场范式变革' },
    ],
    clozeTargets: [
      'virtually ubiquitous',
      'sparking heated debate',
      'Admittedly',
      'poses a profound threat to',
      'compromise academic integrity',
      'harness this paradigm shift',
    ],
  },
  {
    id: 'e02',
    title: 'Deep Reading in the Age of Short Videos',
    titleCn: '短视频时代的深度阅读',
    genre: '现象剖析',
    hotness: 5,
    examDirections:
      'Directions: For this part, you are allowed 30 minutes to write an essay commenting on the phenomenon that fragmented short videos are replacing deep reading among young people. You should write at least 150 words but no more than 200 words.',
    analysis:
      '六级常考“数字时代学习与习惯变迁”主题。结构采用经典“现象描述 → 原因与危害剖析 → 呼吁回归深度阅读”，词汇主打 fragmented, attention span, cognitive endurance, information cocoon 等精准表达。',
    outline: [
      { part: '第一段 · 描绘现象', point: '短视频凭借即时快感席卷校园，而静心读完一本经典著作的人越来越少。' },
      { part: '第二段 · 剖析影响', point: '指出碎片化内容虽消遣解压，但会侵蚀专注力与深度思辨能力，陷入信息茧房。' },
      { part: '第三段 · 提出对策', point: '平衡娱乐与深度阅读，每天留出无干扰阅读时段，重塑内心定力。' },
    ],
    paragraphs: [
      {
        role: '第一段：现象引入',
        sentences: [
          {
            en: 'In an era dominated by smartphones, scrolling through fast-paced short videos has quietly replaced immersive reading as the primary pastime for many young adults.',
            zh: '在智能手机主导的时代，刷快节奏短视频已悄然取代沉浸式阅读，成为许多年轻人的主要消遣。',
            highlightPhrases: ['In an era dominated by', 'immersive reading'],
          },
          {
            en: 'While fragmented clips provide instant gratification, this shift carries subtle yet far-reaching consequences for intellectual maturity.',
            zh: '尽管碎片化短片带来了即时满足感，但这一转变对心智成熟却有着隐蔽而深远的后果。',
            highlightPhrases: ['instant gratification', 'far-reaching consequences'],
          },
        ],
      },
      {
        role: '第二段：深层危害与价值对比',
        sentences: [
          {
            en: 'Unlike algorithm-driven feeds designed to capture fleeting impulses, deep reading demands sustained concentration and active reflection.',
            zh: '与旨在捕捉短暂冲动的算法推荐流不同，深度阅读需要持续的专注与主动的反思。',
            highlightPhrases: ['algorithm-driven feeds', 'sustained concentration'],
          },
          {
            en: 'Overindulging in bite-sized entertainment gradually shrinks our attention span and weakens our patience for nuanced arguments.',
            zh: '过度沉迷于碎片化娱乐会逐渐缩短我们的注意力持续时间，削弱我们对细微复杂论证的耐心。',
            highlightPhrases: ['shrinks our attention span'],
          },
          {
            en: 'By contrast, engaging with substantial books allows readers to step outside information cocoons, cultivate genuine empathy, and construct coherent frameworks of knowledge.',
            zh: '相比之下，阅读厚重的书籍让读者走出信息茧房，培养真正的共情能力，并构建连贯的知识体系。',
            highlightPhrases: ['information cocoons', 'coherent frameworks of knowledge'],
          },
        ],
      },
      {
        role: '第三段：可行建议与呼吁',
        sentences: [
          {
            en: 'Therefore, it is imperative that we reclaim our mental focus from endless digital distractions.',
            zh: '因此，我们迫切需要从无休止的数字干扰中夺回心智专注力。',
            highlightPhrases: ['it is imperative that'],
          },
          {
            en: 'Setting aside even thirty screen-free minutes daily for thoughtful reading can serve as a powerful antidote to superficiality, enriching both our minds and our lives.',
            zh: '每天哪怕留出三十分钟远离屏幕进行静心阅读，也能成为对抗肤浅的有力良药，丰盈我们的思想与人生。',
            highlightPhrases: ['a powerful antidote to'],
          },
        ],
      },
    ],
    vocabHighlights: [
      { phrase: 'instant gratification', meaning: '即时满足感' },
      { phrase: 'shrinks our attention span', meaning: '缩短注意力持续时间' },
      { phrase: 'information cocoons', meaning: '信息茧房' },
      { phrase: 'it is imperative that', meaning: '……势在必行' },
      { phrase: 'a powerful antidote to', meaning: '对抗……的有力良药' },
    ],
    clozeTargets: [
      'immersive reading',
      'instant gratification',
      'sustained concentration',
      'information cocoons',
      'it is imperative that',
      'a powerful antidote to',
    ],
  },
  {
    id: 'e03',
    title: 'The Significance of Lifelong Learning',
    titleCn: '终身学习与快速变化的职场',
    genre: '名言哲理',
    hotness: 5,
    examDirections:
      'Directions: For this part, you are allowed 30 minutes to write an essay on the importance of lifelong learning in a rapidly evolving society. You should write at least 150 words but no more than 200 words.',
    analysis:
      '六级近五年最稳的“成长与能力”高频母题！可无缝套用于职业适应、跨学科发展、个人价值实现等多种命题。亮点在于用 render skills obsolete、keep pace with、intellectual vitality 提升立意高度。',
    outline: [
      { part: '第一段 · 破题立论', point: '知识半衰期急剧缩短，文凭不再一劳永逸，终身学习成为必备素质。' },
      { part: '第二段 · 分层论证', point: '从职场竞争力（应对技术变革）与精神丰盈（保持好奇与韧性）两方面展开。' },
      { part: '第三段 · 总结行动', point: '号召大学生从校园起养成自主学习习惯，以开放姿态拥抱未来。' },
    ],
    paragraphs: [
      {
        role: '第一段：时代背景 + 核心论点',
        sentences: [
          {
            en: 'In a world characterized by relentless technological disruption, the notion that formal education marks the completion of learning has become thoroughly outdated.',
            zh: '在一个以持续技术革新为特征的世界里，认为正规教育标志着学习终点的观念已彻底过时。',
            highlightPhrases: ['relentless technological disruption', 'thoroughly outdated'],
          },
          {
            en: 'There is a growing consensus that lifelong learning is no longer an optional pursuit, but an indispensable prerequisite for thriving in the twenty-first century.',
            zh: '人们日益形成共识：终身学习不再是可有可无的追求，而是在二十一世纪蓬勃发展不可或缺的前提。',
            highlightPhrases: ['growing consensus', 'indispensable prerequisite'],
          },
        ],
      },
      {
        role: '第二段：双维度论证',
        sentences: [
          {
            en: 'On a practical level, continuous self-renewal safeguards career resilience.',
            zh: '在实践层面上，持续的自我更新保障了职业韧性。',
            highlightPhrases: ['career resilience'],
          },
          {
            en: 'As automation and digital tools rapidly render routine skills obsolete, only individuals who proactively acquire interdisciplinary competence can adapt to shifting market demands.',
            zh: '随着自动化和数字工具迅速使常规技能过时，只有主动习得跨学科能力的人才能适应不断变化的市场需求。',
            highlightPhrases: ['render routine skills obsolete', 'interdisciplinary competence'],
          },
          {
            en: 'Equally important, sustained curiosity enriches personal fulfillment beyond professional ambition, keeping the mind agile, open, and resistant to stagnation throughout every stage of life.',
            zh: '同样重要的是，持久的好奇心在职业抱负之外丰富了个人成就感，使头脑在人生的每个阶段都保持敏锐、开放且免于停滞。',
            highlightPhrases: ['Equally important', 'resistant to stagnation'],
          },
        ],
      },
      {
        role: '第三段：青年行动呼吁',
        sentences: [
          {
            en: 'To sum up, a university diploma is merely a starting line rather than a lifelong guarantee.',
            zh: '综上所述，大学文凭仅仅是一条起跑线，而非终身保障。',
            highlightPhrases: ['merely a starting line'],
          },
          {
            en: 'As contemporary youth, we should cultivate self-directed study habits and embrace every challenge as a catalyst for lifelong growth.',
            zh: '作为当代青年，我们应当培养自主学习习惯，把每一次挑战都视为终身成长的催化剂。',
            highlightPhrases: ['self-directed study habits', 'a catalyst for'],
          },
        ],
      },
    ],
    vocabHighlights: [
      { phrase: 'relentless technological disruption', meaning: '持续的技术变革' },
      { phrase: 'indispensable prerequisite', meaning: '不可或缺的先决条件' },
      { phrase: 'render ... obsolete', meaning: '使……过时淘汰' },
      { phrase: 'interdisciplinary competence', meaning: '跨学科能力' },
      { phrase: 'a catalyst for', meaning: '……的催化剂' },
    ],
    clozeTargets: [
      'growing consensus',
      'indispensable prerequisite',
      'career resilience',
      'render routine skills obsolete',
      'interdisciplinary competence',
      'a catalyst for',
    ],
  },
  {
    id: 'e04',
    title: 'Bridging the Digital Divide for the Elderly',
    titleCn: '弥合数字鸿沟，关爱银发群体',
    genre: '问题解决',
    hotness: 5,
    examDirections:
      'Directions: For this part, you are allowed 30 minutes to write an essay on how society can help senior citizens bridge the digital divide. You should write at least 150 words but no more than 200 words.',
    analysis:
      '紧密贴合“人口老龄化 + 数字化社会”双重社会热点！问题解决型作文最忌空喊口号，高分秘诀是分主体给方案：科技企业（适老化设计）、公共服务（保留线下渠道）、家庭与社区（数字反哺教学）。',
    outline: [
      { part: '第一段 · 揭示痛点', point: '数字化带来便利的同时，许多老年人面临扫码挂号、打车支付等困境。' },
      { part: '第二段 · 多维举措', point: '从产品适老化改造、公共服务保留人工窗口、社区与子女耐心帮扶三方面作答。' },
      { part: '第三段 · 温度收尾', point: '科技的终极尺度不是速度而是包容，不让任何一位长者在数字浪潮中掉队。' },
    ],
    paragraphs: [
      {
        role: '第一段：引出数字鸿沟痛点',
        sentences: [
          {
            en: 'While mobile apps have streamlined everything from hospital registration to taxi booking, they have inadvertently erected an invisible barrier for millions of senior citizens.',
            zh: '尽管手机应用简化了从医院挂号到打车预约的一切流程，但它们也在无意中为数百万老年人筑起了一道无形的壁垒。',
            highlightPhrases: ['inadvertently erected an invisible barrier'],
          },
          {
            en: 'Bridging this digital divide is not merely a technical issue, but a vital test of social warmth and inclusiveness.',
            zh: '弥合这一数字鸿沟不仅是一个技术问题，更是对社会温度与包容度的重要考验。',
            highlightPhrases: ['Bridging this digital divide', 'social warmth and inclusiveness'],
          },
        ],
      },
      {
        role: '第二段：三方协同解决方案',
        sentences: [
          {
            en: 'Addressing this dilemma requires coordinated efforts across society.',
            zh: '解决这一困境需要全社会的协同努力。',
            highlightPhrases: ['coordinated efforts'],
          },
          {
            en: 'First, tech companies should design senior-friendly interfaces featuring larger fonts, voice assistance, and simplified navigation, making smart devices genuinely accessible.',
            zh: '首先，科技企业应设计大字体、语音辅助和简化导航的适老化界面，让智能设备真正触手可及。',
            highlightPhrases: ['senior-friendly interfaces', 'genuinely accessible'],
          },
          {
            en: 'Second, public institutions such as banks and hospitals must retain offline service counters so that traditional options remain available for those unaccustomed to smartphones.',
            zh: '其次，银行和医院等公共机构必须保留线下服务窗口，确保不习惯智能手机的老人仍有传统选择。',
            highlightPhrases: ['retain offline service counters'],
          },
          {
            en: 'Finally, families and community volunteers should offer patient guidance to help elders master essential apps while staying alert to online fraud.',
            zh: '最后，家庭和社区志愿者应提供耐心指导，帮助长辈掌握常用应用，同时对网络诈骗保持警惕。',
            highlightPhrases: ['staying alert to online fraud'],
          },
        ],
      },
      {
        role: '第三段：人文升华',
        sentences: [
          {
            en: 'In essence, the true measure of technological progress lies not in how fast the frontrunners move, but in whether vulnerable groups are left behind.',
            zh: '本质上，衡量科技进步的真正尺度不在于领跑者走得有多快，而在于弱势群体是否被落下。',
            highlightPhrases: ['the true measure of', 'vulnerable groups'],
          },
          {
            en: 'By combining thoughtful innovation with human empathy, we can build an inclusive digital era shared by all generations.',
            zh: '通过将贴心创新与人文共情相结合，我们就能共建一个全代际共享的包容数字时代。',
            highlightPhrases: ['human empathy', 'inclusive digital era'],
          },
        ],
      },
    ],
    vocabHighlights: [
      { phrase: 'erected an invisible barrier', meaning: '筑起一道无形壁垒' },
      { phrase: 'coordinated efforts', meaning: '协同努力' },
      { phrase: 'senior-friendly interfaces', meaning: '适老化界面' },
      { phrase: 'retain offline service counters', meaning: '保留线下服务窗口' },
      { phrase: 'the true measure of', meaning: '衡量……的真正尺度' },
    ],
    clozeTargets: [
      'Bridging this digital divide',
      'coordinated efforts',
      'senior-friendly interfaces',
      'retain offline service counters',
      'vulnerable groups',
      'human empathy',
    ],
  },
  {
    id: 'e05',
    title: 'Revitalizing Traditional Culture in Modern Times',
    titleCn: '传统文化在当代的创新表达',
    genre: '文化热点',
    hotness: 5,
    examDirections:
      'Directions: For this part, you are allowed 30 minutes to write an essay on how to make traditional Chinese culture appeal to young generations today. You should write at least 150 words but no more than 200 words.',
    analysis:
      '近年来“国潮”、博物馆热、汉服热、黑神话/非遗破圈频频登上新闻，与六级文化类写作与翻译高度共振。重点突出“守正创新（preserve authenticity + embrace creative expression）”。',
    outline: [
      { part: '第一段 · 文化破圈现象', point: '从国潮文创到爆款文博节目，传统文化正重新赢得当代年轻人的热烈喜爱。' },
      { part: '第二段 · 创新传承路径', point: '融合数字科技（VR/短视频）增强沉浸感，并将传统美学自然融入日常生活设计。' },
      { part: '第三段 · 价值总结', point: '文化传承不是封存进博物馆，而是通过代代创新焕发持久生命力与文化自信。' },
    ],
    paragraphs: [
      {
        role: '第一段：国潮热潮引入',
        sentences: [
          {
            en: 'From sold-out museum exhibitions to stylish guochao apparel, traditional Chinese culture is experiencing a vibrant renaissance among Generation Z.',
            zh: '从一票难求的博物馆展览到时尚的国潮服饰，中国传统文化正在Z世代群体中迎来充满活力的复兴。',
            highlightPhrases: ['a vibrant renaissance'],
          },
          {
            en: 'This inspiring trend proves that heritage thrives best when timeless wisdom meets creative contemporary expression.',
            zh: '这一鼓舞人心的趋势证明，当历久弥新的智慧与富有创意的当代方式相遇时，文化遗产最具生命力。',
            highlightPhrases: ['timeless wisdom', 'creative contemporary expression'],
          },
        ],
      },
      {
        role: '第二段：两条高分传承路径',
        sentences: [
          {
            en: 'To sustain this momentum, two strategies deserve special attention.',
            zh: '为了延续这一势头，两大策略值得特别关注。',
            highlightPhrases: ['sustain this momentum'],
          },
          {
            en: 'On the one hand, leveraging digital media such as virtual reality and animated storytelling can breathe fresh life into ancient classics, transforming distant relics into interactive experiences.',
            zh: '一方面，善用虚拟现实和动画叙事等数字媒介可以为古代典籍注入新生命，将遥远的文物转化为互动体验。',
            highlightPhrases: ['breathe fresh life into', 'interactive experiences'],
          },
          {
            en: 'On the other hand, integrating traditional motifs and craftsmanship into everyday products—from tea sets to modern fashion—enables young people to appreciate oriental aesthetics naturally in daily life.',
            zh: '另一方面，将传统纹样与精湛工艺融入茶具、现代服饰等日常用品，使年轻人能够在日常生活中自然领略东方美学。',
            highlightPhrases: ['oriental aesthetics'],
          },
          {
            en: 'Equally vital is safeguarding cultural authenticity rather than reducing heritage to shallow commercial gimmicks.',
            zh: '同样关键的是守住文化本真，而非将遗产降格为肤浅的商业噱头。',
            highlightPhrases: ['safeguarding cultural authenticity'],
          },
        ],
      },
      {
        role: '第三段：文化自信收束',
        sentences: [
          {
            en: 'Ultimately, preserving tradition does not mean locking it behind glass display cases.',
            zh: '归根结底，保护传统并不意味着将其锁在玻璃展柜背后。',
            highlightPhrases: ['locking it behind glass display cases'],
          },
          {
            en: 'By honoring its roots while embracing innovation, we can strengthen cultural confidence and share China’s timeless charm with the wider world.',
            zh: '在敬畏根脉的同时拥抱创新，我们必将坚定文化自信，并与更广阔的世界分享中华文化历久弥新的魅力。',
            highlightPhrases: ['strengthen cultural confidence'],
          },
        ],
      },
    ],
    vocabHighlights: [
      { phrase: 'a vibrant renaissance', meaning: '充满活力的复兴' },
      { phrase: 'breathe fresh life into', meaning: '为……注入新生命' },
      { phrase: 'oriental aesthetics', meaning: '东方美学' },
      { phrase: 'safeguarding cultural authenticity', meaning: '守护文化本真' },
      { phrase: 'strengthen cultural confidence', meaning: '坚定文化自信' },
    ],
    clozeTargets: [
      'a vibrant renaissance',
      'sustain this momentum',
      'breathe fresh life into',
      'oriental aesthetics',
      'safeguarding cultural authenticity',
      'strengthen cultural confidence',
    ],
  },
];
