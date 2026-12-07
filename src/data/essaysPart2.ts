import type { EssayTemplate, PredictedEssay } from '../types';

export const ESSAYS_PART_2: PredictedEssay[] = [
  {
    id: 'e06',
    title: 'Embracing a Low-Carbon Lifestyle on Campus',
    titleCn: '绿色低碳生活方式从校园做起',
    genre: '问题解决',
    hotness: 4,
    examDirections:
      'Directions: For this part, you are allowed 30 minutes to write an essay on how college students can contribute to green and low-carbon development in daily life. You should write at least 150 words but no more than 200 words.',
    analysis:
      '生态文明与“双碳”背景下的高频校园环保题。写作要点：避免只写空洞的“保护环境很重要”，而是将宏大的双碳目标与具体校园微行动（光盘、自带杯、绿行、二手循环）自然衔接。',
    outline: [
      { part: '第一段 · 宏大背景切入', point: '气候变化挑战严峻，低碳生活不再只是政府议题，更是青年的日常选择。' },
      { part: '第二段 · 校园具体实践', point: '减少一次性外卖餐盒与食物浪费、优先步行/骑行/公交、倡导教材与物品循环利用。' },
      { part: '第三段 · 积少成多升华', point: '微小善举汇聚巨大力量，大学生应争做可持续未来的先行者。' },
    ],
    paragraphs: [
      {
        role: '第一段：绿色责任引入',
        sentences: [
          {
            en: 'As extreme weather events intensify worldwide, transitioning to a low-carbon lifestyle has evolved from a lofty ideal into an urgent collective responsibility.',
            zh: '随着全球极端天气事件加剧，向低碳生活方式转型已从崇高理想演变为紧迫的集体责任。',
            highlightPhrases: ['evolved from a lofty ideal into', 'collective responsibility'],
          },
          {
            en: 'Far from being passive observers, college students can make tangible contributions to sustainability through mindful daily choices.',
            zh: '大学生绝非被动旁观者，而是能够通过用心的日常选择为可持续发展做出切实贡献。',
            highlightPhrases: ['tangible contributions', 'mindful daily choices'],
          },
        ],
      },
      {
        role: '第二段：三项落地行动',
        sentences: [
          {
            en: 'Meaningful change begins with small yet consistent habits on campus.',
            zh: '有意义的改变始于校园里微小却持久的习惯。',
            highlightPhrases: ['small yet consistent habits'],
          },
          {
            en: 'First, students can curb plastic pollution and food waste by carrying reusable bottles, dining in cafeterias rather than ordering packaged takeout, and finishing every meal.',
            zh: '首先，学生可以通过随身携带可重复使用水杯、在食堂就餐而非点带包装的外卖以及践行光盘行动来减少塑料污染与粮食浪费。',
            highlightPhrases: ['curb plastic pollution', 'reusable bottles'],
          },
          {
            en: 'Second, opting for walking, cycling, or public transit over ride-hailing services directly lowers our personal carbon footprint.',
            zh: '其次，优先选择步行、骑行或公共交通而非网约车，能够直接降低个人碳足迹。',
            highlightPhrases: ['personal carbon footprint'],
          },
          {
            en: 'Furthermore, participating in campus secondhand markets for textbooks and electronics extends product lifespans and fosters a circular economy mindset.',
            zh: '此外，参与校园二手教材和电子产品市集可以延长物品使用寿命，培养循环经济意识。',
            highlightPhrases: ['circular economy mindset'],
          },
        ],
      },
      {
        role: '第三段：积小成大号召',
        sentences: [
          {
            en: 'Although an individual effort may seem modest, millions of green actions multiplied daily can spark profound ecological transformation.',
            zh: '虽然个人努力看似微不足道，但数百万计的绿色行动日积月累便能引发深刻的生态变革。',
            highlightPhrases: ['spark profound ecological transformation'],
          },
          {
            en: 'Let us start today and turn sustainable living into a defining hallmark of our generation.',
            zh: '让我们从今天开始，将可持续生活打造成我们这一代人的鲜明标志。',
            highlightPhrases: ['a defining hallmark of'],
          },
        ],
      },
    ],
    vocabHighlights: [
      { phrase: 'evolved from a lofty ideal into', meaning: '从崇高理想演变为' },
      { phrase: 'tangible contributions', meaning: '切实的贡献' },
      { phrase: 'personal carbon footprint', meaning: '个人碳足迹' },
      { phrase: 'circular economy mindset', meaning: '循环经济思维' },
      { phrase: 'a defining hallmark of', meaning: '……的鲜明标志' },
    ],
    clozeTargets: [
      'collective responsibility',
      'tangible contributions',
      'curb plastic pollution',
      'personal carbon footprint',
      'circular economy mindset',
      'a defining hallmark of',
    ],
  },
  {
    id: 'e07',
    title: 'Balancing Teamwork with Individual Competence',
    titleCn: '团队协作与个人能力的平衡',
    genre: '观点思辨',
    hotness: 4,
    examDirections:
      'Directions: For this part, you are allowed 30 minutes to write an essay on the relationship between teamwork and individual competence in achieving success. You should write at least 150 words but no more than 200 words.',
    analysis:
      '六级经典的“A与B关系”双元思辨题（类似竞争与合作、个人与集体）。高分写法绝不是二选一，而是论证二者“相辅相成（complementary rather than mutually exclusive）”。',
    outline: [
      { part: '第一段 · 提出辩证关系', point: '关于个人实力与团队合作孰轻孰重争论已久，实则二者相辅相成、缺一不可。' },
      { part: '第二段 · 分别阐释价值', point: '个人专业实力是团队基石（避免搭便车）；团队协作放大合力，攻克跨学科复杂难题。' },
      { part: '第三段 · 融合升华', point: '卓越者既要深耕自身硬实力，又要懂得倾听协同，实现“1+1>2”。' },
    ],
    paragraphs: [
      {
        role: '第一段：关系界定',
        sentences: [
          {
            en: 'Whether individual competence or teamwork matters more for success has long been a topic of spirited discussion.',
            zh: '个人能力与团队合作究竟哪一个对成功更重要，一直是热烈讨论的话题。',
            highlightPhrases: ['spirited discussion'],
          },
          {
            en: 'From a broader perspective, however, the two are not mutually exclusive rivals, but mutually reinforcing pillars of achievement.',
            zh: '然而从更广阔的视角来看，二者并非相互排斥的对立面，而是相辅相成的成功支柱。',
            highlightPhrases: ['not mutually exclusive', 'mutually reinforcing pillars'],
          },
        ],
      },
      {
        role: '第二段：双元递进论证',
        sentences: [
          {
            en: 'On one side, solid individual capability serves as the bedrock of any effective group.',
            zh: '一方面，扎实的个人能力是任何高效团队的基石。',
            highlightPhrases: ['serves as the bedrock of'],
          },
          {
            en: 'Without members who possess specialized expertise and personal accountability, collaboration easily degenerates into inefficiency or free-riding.',
            zh: '如果成员缺乏专业本领与个人担当，合作很容易沦为低效或“搭便车”。',
            highlightPhrases: ['personal accountability', 'degenerates into'],
          },
          {
            en: 'On the other side, modern breakthroughs—from aerospace engineering to medical research—are far too intricate for any lone genius to accomplish alone.',
            zh: '另一方面，从航天工程到医学研究，现代重大突破远非任何孤胆天才凭一己之力所能完成。',
            highlightPhrases: ['far too intricate for'],
          },
          {
            en: 'Through open communication and complementary strengths, teamwork sparks synergy that transcends individual limitations.',
            zh: '通过坦诚沟通与优势互补，团队协作激发出超越个人局限的协同效应。',
            highlightPhrases: ['complementary strengths', 'sparks synergy'],
          },
        ],
      },
      {
        role: '第三段：平衡收束',
        sentences: [
          {
            en: 'Therefore, aspiring professionals should neither isolate themselves in solitary pursuit nor hide behind collective labels.',
            zh: '因此，有抱负的职场新人既不应陷入孤芳自赏的封闭追求，也不应躲在集体标签背后敷衍了事。',
            highlightPhrases: ['neither ... nor'],
          },
          {
            en: 'By sharpening our own expertise while contributing generously to shared goals, we unlock the highest potential of both self and team.',
            zh: '在精进自身专长的同时慷慨助力共同目标，我们便能释放个人与团队的最大潜能。',
            highlightPhrases: ['sharpening our own expertise'],
          },
        ],
      },
    ],
    vocabHighlights: [
      { phrase: 'not mutually exclusive', meaning: '并非相互排斥' },
      { phrase: 'mutually reinforcing pillars', meaning: '相辅相成的支柱' },
      { phrase: 'serves as the bedrock of', meaning: '充当……的基石' },
      { phrase: 'complementary strengths', meaning: '优势互补' },
      { phrase: 'sparks synergy', meaning: '激发协同增效' },
    ],
    clozeTargets: [
      'not mutually exclusive',
      'mutually reinforcing pillars',
      'serves as the bedrock of',
      'personal accountability',
      'complementary strengths',
      'sparks synergy',
    ],
  },
  {
    id: 'e08',
    title: 'Cultivating Psychological Resilience in Adversity',
    titleCn: '面对逆境与培养心理韧性',
    genre: '名言哲理',
    hotness: 4,
    examDirections:
      'Directions: For this part, you are allowed 30 minutes to write an essay on the value of resilience when confronting setbacks and academic pressure. You should write at least 150 words but no more than 200 words.',
    analysis:
      '六级超高频“逆境/挫折/心理健康”母题！可同时适配心理压力疏导、名言类（如“不经风雨怎见彩虹”）、青年抗压能力等题型。',
    outline: [
      { part: '第一段 · 引出逆境与韧性', point: '学业竞争与人生不确定性难免带来挫折，心理韧性决定我们能否逆风翻盘。' },
      { part: '第二段 · 阐释韧性价值与养成', point: '逆境如磨刀石，能把失败转化为反馈；同时需要理性情绪管理与善向朋辈师长求助。' },
      { part: '第三段 · 哲理升华', point: '真正的强大不是从不跌倒，而是每次跌倒后带着更清醒的智慧重新站起。' },
    ],
    paragraphs: [
      {
        role: '第一段：直面压力与定义韧性',
        sentences: [
          {
            en: 'Navigating college life and an uncertain job market inevitably exposes young people to setbacks, self-doubt, and mounting pressure.',
            zh: '走过大学生活并面对充满不确定性的就业市场，年轻人难免会遭遇挫折、自我怀疑与日益增长的压力。',
            highlightPhrases: ['mounting pressure'],
          },
          {
            en: 'In such moments, psychological resilience—the capacity to recover and grow from adversity—often separates lasting fulfillment from prolonged despair.',
            zh: '在这样的时刻，心理韧性——即从逆境中恢复并成长的能力——往往是持久成就感与长期消沉的分水岭。',
            highlightPhrases: ['psychological resilience'],
          },
        ],
      },
      {
        role: '第二段：韧性的力量与培养之道',
        sentences: [
          {
            en: 'Resilience does not imply suppressing negative emotions or pretending difficulties do not hurt.',
            zh: '韧性并不意味着压抑负面情绪，或假装困难并不令人痛苦。',
            highlightPhrases: ['suppressing negative emotions'],
          },
          {
            en: 'Rather, it empowers individuals to reframe failure as constructive feedback rather than a permanent verdict on their worth.',
            zh: '相反，它赋予个体将失败重构为建设性反馈的能力，而非对自身价值的永久宣判。',
            highlightPhrases: ['reframe failure as constructive feedback'],
          },
          {
            en: 'Building such inner strength requires practical habits: maintaining physical exercise to relieve stress, breaking overwhelming goals into manageable steps, and reaching out to mentors or peers when burdens grow heavy.',
            zh: '锻造这种内在力量需要切实的习惯：坚持体育锻炼以缓解压力，把令人喘不过气的大目标拆解为可执行的小步，以及在重负来袭时主动向师长或伙伴求助。',
            highlightPhrases: ['manageable steps', 'reaching out to'],
          },
        ],
      },
      {
        role: '第三段：哲理结语',
        sentences: [
          {
            en: 'Smooth seas never shaped a skilled sailor, and effortless victories seldom forge deep character.',
            zh: '风平浪静的大海从未造就过熟练的水手，轻而易举的胜利也很少锻造出深厚的品格。',
            highlightPhrases: ['Smooth seas never shaped a skilled sailor'],
          },
          {
            en: 'By confronting adversity with courage and adaptability, we transform temporary stumbling blocks into stepping stones toward a stronger self.',
            zh: '以勇气和适应力直面逆境，我们就能将暂时的绊脚石转化为通往更强大自我的垫脚石。',
            highlightPhrases: ['stumbling blocks into stepping stones'],
          },
        ],
      },
    ],
    vocabHighlights: [
      { phrase: 'psychological resilience', meaning: '心理韧性' },
      { phrase: 'reframe failure as constructive feedback', meaning: '将失败重构为建设性反馈' },
      { phrase: 'manageable steps', meaning: '可掌控的小步骤' },
      { phrase: 'Smooth seas never shaped a skilled sailor', meaning: '风平浪静的海面造就不出好水手（万能谚语）' },
      { phrase: 'stumbling blocks into stepping stones', meaning: '化绊脚石为垫脚石' },
    ],
    clozeTargets: [
      'mounting pressure',
      'psychological resilience',
      'reframe failure as constructive feedback',
      'manageable steps',
      'stumbling blocks into stepping stones',
    ],
  },
  {
    id: 'e09',
    title: 'Balancing Tech Innovation with Humanities',
    titleCn: '科技进步与人文素养并行',
    genre: '观点思辨',
    hotness: 4,
    examDirections:
      'Directions: For this part, you are allowed 30 minutes to write an essay on why humanities education remains indispensable in an age driven by science and technology. You should write at least 150 words but no more than 200 words.',
    analysis:
      '贴合近年“理工科热 vs 人文社科价值”的社会大讨论，极具六级深度思辨气质！核心金句：“科学回答我们能做什么，人文指引我们应该做什么”。',
    outline: [
      { part: '第一段 · 现象与反驳', point: 'AI与硬科技席卷时代，有人质疑人文学科的价值，实则人文素养愈发不可或缺。' },
      { part: '第二段 · 科技与人文互补', point: '科技拓展能力边界，人文确立伦理罗盘、培养共情与审美，防止技术失范。' },
      { part: '第三段 · 培养复合人才', point: '高校应打破文理壁垒，培养兼顾技术创新力与人文关怀的复合型人才。' },
    ],
    paragraphs: [
      {
        role: '第一段：驳斥偏见 + 亮明核心',
        sentences: [
          {
            en: 'As breakthroughs in artificial intelligence and biotechnology reshape global industries, some skeptics question whether humanities education is gradually losing its relevance.',
            zh: '随着人工智能和生物技术的突破重塑全球产业，一些怀疑者开始质疑人文教育是否正逐渐失去现实意义。',
            highlightPhrases: ['losing its relevance'],
          },
          {
            en: 'Yet far from becoming obsolete, humanistic literacy is arguably more indispensable today than ever before.',
            zh: '然而，人文素养远未过时，甚至可以说在今天比以往任何时候都更加不可或缺。',
            highlightPhrases: ['far from becoming obsolete', 'humanistic literacy'],
          },
        ],
      },
      {
        role: '第二段：科学之能与人文之道',
        sentences: [
          {
            en: 'Simply put, science expands what humanity can achieve, whereas the humanities guide what humanity ought to pursue.',
            zh: '简而言之，科学拓展了人类能够做到的边界，而人文则指引着人类应当追求的方向。',
            highlightPhrases: ['science expands what humanity can achieve'],
          },
          {
            en: 'When engineers develop autonomous systems or gene-editing tools, ethical judgment, historical awareness, and moral responsibility are essential to prevent technological misuse.',
            zh: '当工程师开发自主系统或基因编辑工具时，伦理判断、历史视野和道德责任对于防止技术滥用至关重要。',
            highlightPhrases: ['ethical judgment', 'prevent technological misuse'],
          },
          {
            en: 'Moreover, literature, philosophy, and the arts nurture empathy and aesthetic sensitivity—uniquely human qualities that algorithms cannot replicate yet society deeply treasures.',
            zh: '此外，文学、哲学和艺术滋养着共情力与审美感知——这些是算法无法复制却为社会深切珍视的人类独有品质。',
            highlightPhrases: ['aesthetic sensitivity', 'algorithms cannot replicate'],
          },
        ],
      },
      {
        role: '第三段：文理融通展望',
        sentences: [
          {
            en: 'In conclusion, technological prowess without humanistic grounding risks losing its compass.',
            zh: '总之，缺乏人文根基的技术实力面临迷失航向的风险。',
            highlightPhrases: ['losing its compass'],
          },
          {
            en: 'Universities should therefore bridge the divide between sciences and arts, nurturing well-rounded innovators equipped with both sharp analytical minds and compassionate hearts.',
            zh: '因此，高校应当弥合文理分界，培养兼具敏锐分析头脑与悲悯情怀的全面创新人才。',
            highlightPhrases: ['bridge the divide between', 'well-rounded innovators'],
          },
        ],
      },
    ],
    vocabHighlights: [
      { phrase: 'far from becoming obsolete', meaning: '远未过时' },
      { phrase: 'humanistic literacy', meaning: '人文素养' },
      { phrase: 'ethical judgment', meaning: '伦理判断' },
      { phrase: 'aesthetic sensitivity', meaning: '审美感知力' },
      { phrase: 'well-rounded innovators', meaning: '全面发展的创新者' },
    ],
    clozeTargets: [
      'far from becoming obsolete',
      'humanistic literacy',
      'ethical judgment',
      'aesthetic sensitivity',
      'losing its compass',
      'well-rounded innovators',
    ],
  },
  {
    id: 'e10',
    title: 'Integrating Book Knowledge with Social Practice',
    titleCn: '实践经历与书本知识的结合',
    genre: '名言哲理',
    hotness: 5,
    examDirections:
      'Directions: For this part, you are allowed 30 minutes to write an essay on the importance of combining academic study with hands-on social practice for college students. You should write at least 150 words but no more than 200 words.',
    analysis:
      '“知行合一”是六级历年经久不衰的经典母题！写作关键在于将书本知识比作“地图/指南针”，将社会实践比作“真实航程”，论证二者结合才能让知识真正落地生根。',
    outline: [
      { part: '第一段 · 知行合一破题', point: '引出“纸上得来终觉浅”的道理，强调大学生必须将理论学习与社会实践紧密结合。' },
      { part: '第二段 · 实践的反哺价值', point: '理论构建系统框架，实践检验真知、暴露盲区并锻造沟通与解决现实问题的能力。' },
      { part: '第三段 · 总结倡议', point: '走出象牙塔，通过实习、科研与志愿服务实现知行合一，成长为栋梁之才。' },
    ],
    paragraphs: [
      {
        role: '第一段：引入经典命题',
        sentences: [
          {
            en: 'As an age-old Chinese proverb wisely observes, knowledge acquired from books remains superficial until put into practice.',
            zh: '正如一句古老的中国谚语所精辟指出的，纸上得来终觉浅，绝知此事要躬行。',
            highlightPhrases: ['As an age-old Chinese proverb wisely observes'],
          },
          {
            en: 'For contemporary undergraduates, integrating solid academic study with hands-on social practice is indispensable for turning abstract concepts into authentic competence.',
            zh: '对当代大学生而言，将扎实的学业学习与亲身社会实践相结合，是将抽象概念转化为真正能力不可或缺的途径。',
            highlightPhrases: ['hands-on social practice', 'authentic competence'],
          },
        ],
      },
      {
        role: '第二段：理论与实践双向赋能',
        sentences: [
          {
            en: 'Undoubtedly, textbooks and lectures furnish us with systematic theories, saving us from reinventing the wheel.',
            zh: '毫无疑问，教材与课堂为我们提供了系统理论，使我们免于重复造轮子。',
            highlightPhrases: ['systematic theories', 'reinventing the wheel'],
          },
          {
            en: 'Yet real-world problems are seldom as tidy as textbook exercises.',
            zh: '然而，现实世界的问题很少像课本习题那样规整清晰。',
            highlightPhrases: ['seldom as tidy as'],
          },
          {
            en: 'Only when students step out of the ivory tower—through internships, field research, or community volunteering—do they test hypotheses against reality, sharpen interpersonal communication, and gain first-hand insight into societal needs.',
            zh: '唯有当学生走出象牙塔——通过实习、田野调研或社区志愿服务——他们才能在现实中检验假设、锤炼人际沟通并获得对社会需求的一手洞察。',
            highlightPhrases: ['step out of the ivory tower', 'first-hand insight'],
          },
        ],
      },
      {
        role: '第三段：知行合一结语',
        sentences: [
          {
            en: 'In short, theory without practice risks becoming hollow, while practice without theory often lacks direction.',
            zh: '简言之，脱离实践的理论容易流于空洞，而缺乏理论的实践往往迷失方向。',
            highlightPhrases: ['theory without practice risks becoming hollow'],
          },
          {
            en: 'By uniting diligent study with purposeful action, young scholars can fully realize their potential and make meaningful contributions to society.',
            zh: '通过将勤奋治学与务实行动融为一体，青年学子定能充分释放潜能，为社会做出有意义的贡献。',
            highlightPhrases: ['purposeful action', 'meaningful contributions'],
          },
        ],
      },
    ],
    vocabHighlights: [
      { phrase: 'age-old Chinese proverb', meaning: '古老的中国谚语' },
      { phrase: 'hands-on social practice', meaning: '亲身参与的社会实践' },
      { phrase: 'reinventing the wheel', meaning: '重复造轮子（地道习语）' },
      { phrase: 'step out of the ivory tower', meaning: '走出象牙塔' },
      { phrase: 'first-hand insight', meaning: '第一手洞察' },
    ],
    clozeTargets: [
      'hands-on social practice',
      'authentic competence',
      'reinventing the wheel',
      'step out of the ivory tower',
      'first-hand insight',
      'purposeful action',
    ],
  },
];

export const ESSAY_TEMPLATES: EssayTemplate[] = [
  // 开头破题 (6)
  {
    id: 'et01',
    category: '开头破题',
    level: '稳妥高频',
    en: 'In recent years, [topic] has become virtually ubiquitous in modern society, sparking widespread discussion over [core issue].',
    zh: '近年来，[话题]在现代社会几乎无处不在，引发了关于[核心问题]的广泛讨论。',
    usage: '适用于科技产品、消费现象、生活方式变化等绝大多数现象类/观点类开头。',
  },
  {
    id: 'et02',
    category: '开头破题',
    level: '惊艳提分',
    en: 'There is a growing consensus that [A] is no longer an optional pursuit, but an indispensable prerequisite for [B].',
    zh: '人们日益形成共识：[A]不再是可有可无的追求，而是实现[B]不可或缺的前提。',
    usage: '适用于终身学习、数字素养、环保意识、诚信与责任等强调重要性的命题。',
  },
  {
    id: 'et03',
    category: '开头破题',
    level: '稳妥高频',
    en: 'Whether [A] or [B] matters more for [goal] has long been a subject of spirited debate. From my perspective, the two are mutually reinforcing rather than mutually exclusive.',
    zh: '[A]与[B]究竟哪一个对[目标]更重要一直是热议焦点。在我看来，二者相辅相成而非相互排斥。',
    usage: '万能双元思辨开头（团队vs个人、理论vs实践、科技vs人文、竞争vs合作）。',
  },
  {
    id: 'et04',
    category: '开头破题',
    level: '惊艳提分',
    en: 'As an age-old saying wisely observes, “[proverb].” Nowhere is this timeless truth more vividly reflected than in [topic].',
    zh: '正如一句古语所精辟指出的：“[名言]。”这一历久弥新的真理在[话题]中体现得淋漓尽致。',
    usage: '名言哲理类题目高分破题，倒装结构 Nowhere is... 极易抓取阅卷眼球！',
  },
  {
    id: 'et05',
    category: '开头破题',
    level: '稳妥高频',
    en: 'While [phenomenon] brings undeniable convenience, it has inadvertently given rise to a thorny problem: [problem].',
    zh: '尽管[现象]带来了无可否认的便利，但它也在无意中引发了一个棘手问题：[问题]。',
    usage: '问题解决型作文开篇神器，自然由正面背景切入负面痛点。',
  },
  {
    id: 'et06',
    category: '开头破题',
    level: '惊艳提分',
    en: 'In an era marked by rapid [change], [topic] has emerged as a defining issue that warrants thoughtful reflection.',
    zh: '在一个以快速[变革]为特征的时代，[话题]已成为一个值得深思的时代议题。',
    usage: '百搭宏观引入句，几乎任何社会热点均可直接套用。',
  },

  // 展开论证 (6)
  {
    id: 'et07',
    category: '展开论证',
    level: '稳妥高频',
    en: 'First and foremost, [point 1] plays a pivotal role in [effect], thereby enabling individuals to [benefit].',
    zh: '首先，[论点1]在[效果]中发挥着关键作用，从而使个体能够[获益]。',
    usage: '主体段首句总起，thereby + 分词结果状语流畅自然。',
  },
  {
    id: 'et08',
    category: '展开论证',
    level: '惊艳提分',
    en: 'Equally vital is the fact that [point 2], which serves as a powerful catalyst for [positive outcome].',
    zh: '同样关键的是[论点2]，它充当着推动[积极结果]的强大催化剂。',
    usage: '表语前置倒装（Equally vital is...）衔接第二分论点，高级替换 Secondly。',
  },
  {
    id: 'et09',
    category: '展开论证',
    level: '稳妥高频',
    en: 'Addressing this dilemma requires coordinated efforts across society, ranging from [actor A] to [actor B].',
    zh: '解决这一困境需要全社会从[主体A]到[主体B]的协同努力。',
    usage: '措施类主体段总起句，后接政府/学校/企业/个人分点展开。',
  },
  {
    id: 'et10',
    category: '展开论证',
    level: '惊艳提分',
    en: 'On a deeper level, overindulgence in [negative habit] gradually erodes [value] and undermines our capacity for [ability].',
    zh: '在更深层次上，过度沉迷于[不良习惯]会逐渐侵蚀[价值]，并削弱我们[某项能力]。',
    usage: '剖析负面危害（如短视频成瘾、过度依赖AI、焦虑内卷）的黄金句式。',
  },
  {
    id: 'et11',
    category: '展开论证',
    level: '稳妥高频',
    en: 'Without [essential factor], even the most ambitious plan may degenerate into [bad result].',
    zh: '缺乏[关键要素]，即便最宏伟的计划也可能沦为[不良后果]。',
    usage: '反面假设论证法，让主体段论证更有说服力和纵深感。',
  },
  {
    id: 'et12',
    category: '展开论证',
    level: '惊艳提分',
    en: 'What makes [topic] truly transformative is not merely [surface effect], but its profound capacity to [deeper value].',
    zh: '使[话题]真正具有变革意义的不仅是[表层效果]，更是其[深层价值]的深远能力。',
    usage: 'What 引导的主语从句 + not merely... but... 递进句，极具学术张力。',
  },

  // 举例与数据 (5)
  {
    id: 'et13',
    category: '举例与数据',
    level: '稳妥高频',
    en: 'A compelling case in point is [example], which vividly illustrates how [point] translates into tangible benefits.',
    zh: '一个极具说服力的例证便是[例子]，它生动展示了[论点]如何转化为切实益处。',
    usage: '高级替换 For example，引出具体事例或社会案例。',
  },
  {
    id: 'et14',
    category: '举例与数据',
    level: '惊艳提分',
    en: 'Take [example] for instance: by combining [A] with [B], it has breathed fresh life into [field].',
    zh: '以[例子]为例：通过将[A]与[B]相结合，它为[领域]注入了新生命。',
    usage: '文化创新、科技赋能类作文的绝佳举例句型。',
  },
  {
    id: 'et15',
    category: '举例与数据',
    level: '稳妥高频',
    en: 'Recent surveys indicate that an increasing proportion of college students are inclined to [behavior].',
    zh: '近期调查表明，越来越高比例的大学生倾向于[某种行为]。',
    usage: '客观引出校园普遍趋势，比 Many students think... 更具说服力。',
  },
  {
    id: 'et16',
    category: '举例与数据',
    level: '惊艳提分',
    en: 'History abounds with examples proving that [virtue / effort] triumphs where mere [shortcut] falls short.',
    zh: '历史上不乏例证表明，在单纯依靠[捷径]行不通的地方，[品格/努力]终将取胜。',
    usage: '名言哲理类与成长品格类通用举例框架，无需死记复杂人物年份。',
  },
  {
    id: 'et17',
    category: '举例与数据',
    level: '稳妥高频',
    en: 'This trend is particularly evident in fields ranging from [field A] to [field B].',
    zh: '这一趋势在从[领域A]到[领域B]的众多领域中尤为明显。',
    usage: '快速举例扩展句，2秒钟扩充字数且提升表达丰富度。',
  },

  // 让步与辩证 (6)
  {
    id: 'et18',
    category: '让步与辩证',
    level: '惊艳提分',
    en: 'Admittedly, [opposing view] holds a grain of truth; nevertheless, it overlooks the decisive role of [your view].',
    zh: '诚然，[对方观点]有一定道理；然而，它忽视了[己方观点]的决定性作用。',
    usage: '六级高分辩证核心模板！先让步再转折，立刻体现批判性思维。',
  },
  {
    id: 'et19',
    category: '让步与辩证',
    level: '稳妥高频',
    en: 'While [A] undeniably offers [advantage], excessive reliance on it may come at the expense of [cost].',
    zh: '虽然[A]无可否认地提供了[优势]，但对其过度依赖可能会以牺牲[代价]为成本。',
    usage: '科技/网络/AI/效率类双刃剑议题最稳妥的辩证句。',
  },
  {
    id: 'et20',
    category: '让步与辩证',
    level: '惊艳提分',
    en: 'Rather than viewing [A] and [B] as opposing forces, we ought to strike a prudent balance between them.',
    zh: '与其将[A]和[B]视为对立力量，我们更应当在二者之间求得审慎平衡。',
    usage: '化解二元对立的黄金金句，主体段或结尾段均适用。',
  },
  {
    id: 'et21',
    category: '让步与辩证',
    level: '稳妥高频',
    en: 'Despite its apparent allure, [phenomenon] is not without inherent risks that demand our vigilance.',
    zh: '尽管表面极具吸引力，但[现象]并非没有需要我们保持警惕的固有风险。',
    usage: '双重否定 not without 凸显行文地道老练。',
  },
  {
    id: 'et22',
    category: '让步与辩证',
    level: '惊艳提分',
    en: 'Convenience should never be pursued at the cost of compromising [core principle, e.g. privacy / integrity].',
    zh: '便利绝不应以损害[核心原则，如隐私/诚信]为代价去追求。',
    usage: '亮出底线原则的铿锵短句，极大增强论证力度。',
  },
  {
    id: 'et23',
    category: '让步与辩证',
    level: '稳妥高频',
    en: 'It would be shortsighted to dismiss [A] altogether, just as it would be naive to ignore [B].',
    zh: '全盘否定[A]是短视的，正如忽视[B]同样天真一样。',
    usage: '整齐对称的平行句式，瞬间拉高作文结构分。',
  },

  // 结尾升华 (7)
  {
    id: 'et24',
    category: '结尾升华',
    level: '惊艳提分',
    en: 'Only by [action 1] and [action 2] can we harness [opportunity] and build a more [adjective] future.',
    zh: '唯有通过[行动1]与[行动2]，我们才能驾驭[机遇]，共建更加[美好]的未来。',
    usage: '六级作文收尾必背倒装压轴句，百试百灵！',
  },
  {
    id: 'et25',
    category: '结尾升华',
    level: '稳妥高频',
    en: 'In conclusion, it is imperative that we [core action] rather than passively waiting for change to happen.',
    zh: '总之，我们迫切需要[核心行动]，而不是被动等待变化发生。',
    usage: '虚拟语气 it is imperative that + (should) do，稳拿语法亮点分。',
  },
  {
    id: 'et26',
    category: '结尾升华',
    level: '惊艳提分',
    en: 'In essence, the true measure of progress lies not in [material metric], but in [humanistic value].',
    zh: '本质上，衡量进步的真正尺度不在于[物质指标]，而在于[人文价值]。',
    usage: '科技、社会、教育、老龄化议题的升华封神句！',
  },
  {
    id: 'et27',
    category: '结尾升华',
    level: '稳妥高频',
    en: 'As contemporary youth, we bear both the privilege and the responsibility to [mission].',
    zh: '作为当代青年，我们既享有[使命]的荣幸，也肩负着相应的责任。',
    usage: '青年担当类结尾，适合环保、文化传承、学习成长等几乎所有话题。',
  },
  {
    id: 'et28',
    category: '结尾升华',
    level: '惊艳提分',
    en: 'By honoring [tradition / foundation] while embracing [innovation], we can unlock limitless possibilities ahead.',
    zh: '在尊重[根基]的同时拥抱[创新]，我们便能开启前方的无限可能。',
    usage: '文化创新与时代变革类作文点睛结尾。',
  },
  {
    id: 'et29',
    category: '结尾升华',
    level: '稳妥高频',
    en: 'All things considered, fostering [quality] will not only enrich our personal lives, but also contribute to a healthier society.',
    zh: '综合来看，培养[品质]不仅将丰盈我们的个人生活，也将助力构建更健康的社会。',
    usage: '由个人升华至社会层面，安全稳妥的满分收尾模板。',
  },
  {
    id: 'et30',
    category: '结尾升华',
    level: '惊艳提分',
    en: 'Though individual efforts may appear modest, sustained collective action will ultimately yield far-reaching rewards.',
    zh: '尽管个人努力看似微小，但持续的集体行动终将结出深远硕果。',
    usage: '环保、公益、阅读习惯等倡导行动类作文完美收束。',
  },
];
