export interface MarginNoteItem {
  id: string;
  label: string;
  triggerText: string;
  heading: string;
  body: string;
}

export interface MonthArchiveItem {
  month: number;
  zhLabel: string;
  enShort: string;
  tone: 'prelude' | 'spring' | 'machine' | 'glimmer';
  lifeCount: number;
  workLogCount: number;
  summary: string;
  machineStamp: string;
  excerpt: string;
}

export interface FebruaryMemory {
  id: string;
  indexZh: string;
  dateTag: string;
  title: string;
  teaser: string;
  accent: 'terracotta' | 'mist' | 'amber' | 'slate' | 'dusk';
  paragraphs: string[];
  postscript: string;
}

export interface PlayfulDetail {
  id: string;
  tag: string;
  title: string;
  description: string;
}

export interface ToolVsOutcomeCard {
  id: string;
  index: string;
  frontLabel: string;
  frontTitle: string;
  frontBody: string;
  backLabel: string;
  backTitle: string;
  backBody: string;
}

export interface StarWish {
  id: number;
  tag: string;
  text: string;
  subtext: string;
}

export interface YearCoupletItem {
  id: string;
  label: string;
  line: string;
}

export const CHAPTER_META = [
  { id: 'chapter-1', roman: 'I', shortTitle: '边界碎裂', title: '边界是如何悄悄碎掉的' },
  { id: 'chapter-2', roman: 'II', shortTitle: '停在春天', title: '停在春天的生活记录' },
  { id: 'chapter-3', roman: 'III', shortTitle: '轻轻反驳', title: '一句轻轻的反驳' },
  { id: 'chapter-4', roman: 'IV', shortTitle: '清醒人味', title: '没被喧嚣磨掉的清醒与人味' },
  { id: 'chapter-5', roman: 'V', shortTitle: '抬头看星', title: '尾声：2027 与县城夜空' },
] as const;

export const CHAPTER_ONE_NOTES: Record<string, MarginNoteItem> = {
  companies: {
    id: 'companies',
    label: '注 ①',
    triggerText: '经历过几家公司的起起落落',
    heading: '十年里的潮汐',
    body: '从满怀热忱的新手，到见过组织扩张、收缩、转向与散场的人。三十岁这年，你不再轻易被宏大口号点燃，却也学会了在潮水退去前，把真正属于自己的手艺留在身上。',
  },
  hardware: {
    id: 'hardware',
    label: '注 ②',
    triggerText: '拿起电烙铁、接上排线、反复烧录固件',
    heading: '当代码长出温度与触感',
    body: '从前所有的故障都藏在屏幕里的日志行间；今年你开始面对真实的电平、接触不良的接口和一块块沉默的电路板。跨过软硬件的墙以后，世界忽然变得比编辑器更宽阔。',
  },
  multiMachine: {
    id: 'multiMachine',
    label: '注 ③',
    triggerText: '同时调度几台机器协同工作',
    heading: '从独奏到指挥',
    body: '你不再只守着一块屏幕逐行敲击。几台设备各司其职，像一支安静运转的小型工作室——而你站在指挥台前，负责辨别哪条路走得通、哪里已经偏离了初衷。',
  },
};

export const FLIP_COMPARISON = {
  past: {
    badge: '过去十年 · 手工编码时代',
    ratioLabel: '80% 敲键盘执行 · 20% 判断与取舍',
    leftPercent: 80,
    rightPercent: 20,
    leftTitle: '敲键盘、拼样板、查语法、修琐碎报错',
    rightTitle: '判断力',
    caption:
      '从前，你大部分白天都消耗在把想法翻译成逐行字符的体力活里。真正决定成败的那两成判断力，常常被埋在无休止的细节下面，显得不那么起眼。',
  },
  now: {
    badge: '2026 · 边界消融之后',
    ratioLabel: '80% 交由 AI 承接 · 20% 浮出水面成为核心',
    leftPercent: 20,
    rightPercent: 80,
    leftTitle: '由 AI 接走的八成敲键盘与体力执行',
    rightTitle: '十年攒下的两成判断力，终于成了主角',
    caption:
      '当八成键盘上的苦差事被接走，剩下的全是最难被替代的东西：该不该做、边界画在哪里、怎么拆解陌生领域。也是从这一刻起，软件与硬件、单兵与多机之间的墙，一堵接一堵地碎掉了。',
  },
};

export const YEAR_ARCHIVE_MONTHS: MonthArchiveItem[] = [
  {
    month: 1,
    zhLabel: '一月',
    enShort: 'JAN',
    tone: 'prelude',
    lifeCount: 2,
    workLogCount: 14,
    summary: '旧岁刚翻页，还在整理新一年的线索与节奏。',
    machineStamp: 'ARCHIVE_2026_01 // 14 WORK_LOGS · 2 PERSONAL_NOTES',
    excerpt: '零星记下几句年终整理后的余念，生活与工作的天平尚未彻底倾斜。',
  },
  {
    month: 2,
    zhLabel: '二月',
    enShort: 'FEB',
    tone: 'spring',
    lifeCount: 5,
    workLogCount: 19,
    summary: '这一年最滚烫的一页：炖排骨的香气、高架桥的白雾、早到的鸟鸣、服务区两小时与县城夜空。',
    machineStamp: 'HANDWRITTEN_MEMORY // 5 LIFE_STORIES · WARM_INK',
    excerpt: '这是全年唯一被认真留住气息的月份——所有值得反复回味的细节，几乎都停在了春天到来之前。',
  },
  {
    month: 3,
    zhLabel: '三月',
    enShort: 'MAR',
    tone: 'machine',
    lifeCount: 0,
    workLogCount: 46,
    summary: '自动复盘流水线悄然接管了日历，手写生活页第一次完全留白。',
    machineStamp: 'LOG_2026_03 // 46 AUTO_DIGESTS · LIFE_ENTRIES: 0',
    excerpt: '每日工作提纲精准、密集、井然有序，却找不到一句关于晚饭吃什么或窗外天气的话。',
  },
  {
    month: 4,
    zhLabel: '四月',
    enShort: 'APR',
    tone: 'machine',
    lifeCount: 0,
    workLogCount: 54,
    summary: '跨界探索加速，多条技术支线同时铺开。',
    machineStamp: 'LOG_2026_04 // 54 AUTO_DIGESTS · LIFE_ENTRIES: 0',
    excerpt: '自动化记录忠实记下了每一次调试与推进，而你的私人情绪被折叠在屏幕之外。',
  },
  {
    month: 5,
    zhLabel: '五月',
    enShort: 'MAY',
    tone: 'machine',
    lifeCount: 0,
    workLogCount: 62,
    summary: '项目并行的密度不断攀升，工作日志越积越厚。',
    machineStamp: 'LOG_2026_05 // 62 AUTO_DIGESTS · LIFE_ENTRIES: 0',
    excerpt: '春末夏初的风吹过窗台，记录库里留下的只有任务状态与构建耗时。',
  },
  {
    month: 6,
    zhLabel: '六月',
    enShort: 'JUN',
    tone: 'machine',
    lifeCount: 1,
    workLogCount: 59,
    summary: '年中一次疲惫而诚实的停顿：发现太多项目半打开。',
    machineStamp: 'LOG_2026_06 // 59 AUTO_DIGESTS · MIDYEAR_CHECK',
    excerpt: '写下那句清醒的自省：“不是不够努力，而是太多项目半打开。”',
  },
  {
    month: 7,
    zhLabel: '七月',
    enShort: 'JUL',
    tone: 'machine',
    lifeCount: 0,
    workLogCount: 64,
    summary: '盛夏在风扇声与自动摘要里一晃而过。',
    machineStamp: 'LOG_2026_07 // 64 AUTO_DIGESTS · LIFE_ENTRIES: 0',
    excerpt: '整个月没有一篇个人生活短记，仿佛日子只剩下键盘敲击和进度条。',
  },
  {
    month: 8,
    zhLabel: '八月',
    enShort: 'AUG',
    tone: 'machine',
    lifeCount: 0,
    workLogCount: 61,
    summary: '继续修枝剪叶，却又忍不住冒出新点子与新脚手架。',
    machineStamp: 'LOG_2026_08 // 61 AUTO_DIGESTS · LIFE_ENTRIES: 0',
    excerpt: '自动化日志精密得像一份工厂日报，却照不见你此刻是否疲惫。',
  },
  {
    month: 9,
    zhLabel: '九月',
    enShort: 'SEP',
    tone: 'machine',
    lifeCount: 0,
    workLogCount: 58,
    summary: '秋意渐凉，多机协作越来越顺手，生活页依然空白。',
    machineStamp: 'LOG_2026_09 // 58 AUTO_DIGESTS · LIFE_ENTRIES: 0',
    excerpt: '产出越来越多，可回头翻看这一页时，竟说不出这三十天里最开心的一件小事。',
  },
  {
    month: 10,
    zhLabel: '十月',
    enShort: 'OCT',
    tone: 'machine',
    lifeCount: 0,
    workLogCount: 52,
    summary: '长假过后再次进入高密度的开发与折腾。',
    machineStamp: 'LOG_2026_10 // 52 AUTO_DIGESTS · LIFE_ENTRIES: 0',
    excerpt: '超过五百份自动复盘的版图在此成形——精密、高效、毫无遗漏，也几乎没有体温。',
  },
  {
    month: 11,
    zhLabel: '十一月',
    enShort: 'NOV',
    tone: 'machine',
    lifeCount: 0,
    workLogCount: 55,
    summary: '岁末冲刺里，你一边忙得飞起，一边在缝隙里藏了些好玩的小念头。',
    machineStamp: 'LOG_2026_11 // 55 AUTO_DIGESTS · LIFE_ENTRIES: 0',
    excerpt: '正式的生活记录仍旧空着，但拼积木与幻想水族馆的小火苗在角落悄悄亮着。',
  },
  {
    month: 12,
    zhLabel: '十二月',
    enShort: 'DEC',
    tone: 'glimmer',
    lifeCount: 1,
    workLogCount: 41,
    summary: '十二月末，在满屏工程记录的尽头，重新亮起一星只关乎“个人生活”的微光。',
    machineStamp: 'DEC_END // +1 PERSONAL_SPARK · SIGNAL_RESTORED',
    excerpt: '你终于在岁末停了一下笔，重新记下一条不谈效率、不谈交付，只关心自己怎么过日子的念头。',
  },
];

export const FEBRUARY_MEMORIES: FebruaryMemory[] = [
  {
    id: 'apple-ribs',
    indexZh: '零一',
    dateTag: '二月 · 厨房灯下',
    title: '半颗苹果与一瓶果酒',
    teaser: '一锅排骨豆角，换来一句认真又笃定的夸奖。',
    accent: 'terracotta',
    paragraphs: [
      '那天晚上炖一锅排骨豆角，你临时起意，切了半颗苹果扔进锅里，又顺手淋了一点果酒。不是照着什么严苛的食谱，只是凭着直觉想让这锅菜多一点温润的果香。',
      '掀开锅盖时热气扑了一脸。伴侣夹起一块尝了尝，很认真地夸了一句：“有肉味了，更香，不那么柴。”',
      '写代码十年，你听过很多关于性能、架构与交付的认可；可那一刻，厨房里飘着淡淡的苹果甜香，那句关于排骨不柴的评价，比任何赞美都更实在。',
    ],
    postscript: '原来把日子过得有滋有味，并不需要什么复杂的配方。',
  },
  {
    id: 'viaduct-mist',
    indexZh: '零二',
    dateTag: '二月 · 清晨车窗',
    title: '高架桥下流动的白雾',
    teaser: '曾经最讨厌的北方冬雾，忽然不再让你烦躁。',
    accent: 'mist',
    paragraphs: [
      '二月的一个大清早，你开车送伴侣去医院。车子驶过长长的高架桥下，一层低低的白雾正沿着路面缓慢流动，把远处的楼影和车灯都晕成柔和的灰白。',
      '你忽然想起北方童年里最讨厌的冬雾——天没亮透，空气湿冷刺骨，能见度低得让人心慌，总觉得前路被一团灰蒙蒙的东西堵住了。',
      '可握着方向盘的那几分钟里，你惊讶地发现，心里没有一点从前的焦躁。雾还是那样的雾，只是三十岁的你，已经学会在看不清远方的时候，先稳稳开好眼前这一段路。',
    ],
    postscript: '心态的松弛，往往是在最普通的清晨悄然显形的。',
  },
  {
    id: 'early-spring',
    indexZh: '零三',
    dateTag: '二月 · 节前清晨',
    title: '抢在日历前面来的春天',
    teaser: '还没到春节，阳台外的鸟叫和路边小白花先报了信。',
    accent: 'amber',
    paragraphs: [
      '明明距离春节还有好几天，冬衣也还没脱下。某个清晨刚醒来，阳台外头忽然热闹起来，一群鸟雀在枝头你一句我一句地叫着，清亮得像把一整冬的沉闷都敲开了缝。',
      '下楼散步时，你低头瞥见路边草丛里不知什么时候已经钻出了几朵不起眼的小白花。它们没等节气通知，也没等谁批准，就这么安静地开了。',
      '你在备忘里记下这一幕——大约是潜意识里也在提醒自己：美好的东西从来不按排期表到来，抬头看一眼，才能接住它。',
    ],
    postscript: '春天从不翻日历，它只管按自己的时辰悄悄抵达。',
  },
  {
    id: 'service-area',
    indexZh: '零四',
    dateTag: '二月 · 返乡凌晨',
    title: '服务区里的两个小时',
    teaser: '自己并不困，却舍不得发动车子吵醒副驾的人。',
    accent: 'slate',
    paragraphs: [
      '凌晨启程返乡，驶进一处安静的高速服务区歇脚。其实你一点都不困，精神好得很，随时可以踩下油门趁着车少一路往前赶。',
      '可转头一看，副驾上的伴侣已经歪着头沉沉睡着了。你怕点火发动时的震动与声响把她吵醒，便干脆把车安安静静停在原地，调暗屏幕，在车厢微光里看了整整两个小时小说。',
      '你心里很清楚，这一停，后半程八成要堵到中午。可你还是愿意拿那段顺畅的路况，换她两个小时安稳的睡眠。',
    ],
    postscript: '效率至上的世界里，你仍旧保留着甘愿“慢两小时”的温柔。',
  },
  {
    id: 'county-stars',
    indexZh: '零五',
    dateTag: '二月 · 老家夜晚',
    title: '老家夜空里的十几颗星',
    teaser: '没有霓虹与光污染的县城，抬头就看见了另一个世界。',
    accent: 'dusk',
    paragraphs: [
      '回到老家的小县城，夜色沉下来以后，街灯稀落，没有大城市彻夜不眠的霓虹与光污染。晚饭后推门走出去，冷空气清冽干净。',
      '你不经意抬起头，竟在深靛蓝的天幕上，清清楚楚数出了十几颗亮晶晶的星星。它们并不急着炫耀，只是安静地挂在那里，像从小就认识你的老朋友。',
      '就在那一刻，一个有点天真又格外动人的念头冒了出来：以后要买一台天文望远镜，找个晴朗的夜里架起来，把它们的名字一颗一颗认出来。',
    ],
    postscript: '愿你始终记得抬头看天，也记得把这件小事放进明年。',
  },
];

export const PLAYFUL_DETAILS: PlayfulDetail[] = [
  {
    id: 'bricks',
    tag: '手边积木',
    title: '用闲散积木拼出一只小黄人',
    description:
      '哪怕日程排得满满当当，手边一堆零散的小积木还是被你一块块拼出了圆滚滚的小黄人——不需要商业价值，只图指尖落定那一刻的乐呵。',
  },
  {
    id: 'aquarium',
    tag: '白日梦',
    title: '从一条鱼和一块礁石养起深海水族馆',
    description:
      '冒出一个极浪漫的念头：在网页里放进一条小鱼、一块礁石，让它随着时间慢慢长成一座静谧的深海水族馆，不催促，也不设指标。',
  },
  {
    id: 'idle-game',
    tag: '严格指令',
    title: '让 AI 代玩放置小游戏，且立下铁律',
    description:
      '忙里偷闲测试智能体去玩一款放置类小游戏，临走前还像叮嘱孩子一样郑重写下一句红线：“绝不允许产生任何消费。”',
  },
  {
    id: 'pelican',
    tag: '保留考题',
    title: '每逢新模型必考“骑自行车的鹈鹕”',
    description:
      '再严肃的技术迭代，到了你这里总要过一道充满童心的入门测试——让它画一只骑自行车的鹈鹕，看看这回轮子圆不圆、鸟嘴歪不歪。',
  },
  {
    id: 'screen-joke',
    tag: '深夜自语',
    title: '对着屏幕随口开一句玩笑',
    description:
      '加班或折腾到深夜时，偶尔会对着冰冷的对话窗口随口抛一句只有自己笑得出来的冷笑话。你没有把自己活成一台机器，真好。',
  },
];

export const TOOL_VS_OUTCOME_CARDS: ToolVsOutcomeCard[] = [
  {
    id: 'course-outline',
    index: '01',
    frontLabel: '你搭好的漂亮前厅',
    frontTitle: '工整的入门分享与陪跑大纲',
    frontBody:
      '结构严密、循序渐进，连每一节的节奏、练习与答疑环节都规划得井井有条，像一份随时可以上架的体面方案。',
    backLabel: '门外安静的现实',
    backTitle: '却停在了真正开营的前一步',
    backBody:
      '大纲已经足够好了，可只要还没按下“开始招人”的那一格，就永远不必面对“万一没人报名怎么办”的轻微窘迫。',
  },
  {
    id: 'growth-folder',
    index: '02',
    frontLabel: '你搭好的漂亮前厅',
    frontTitle: '“从练招数到练内功”的成长目录',
    frontBody:
      '你郑重其事地建好文件夹与层级目录，命名克制而有章法，仿佛只要骨架立起来，沉淀就会自然而然长满枝丫。',
    backLabel: '门外安静的现实',
    backTitle: '半年过去，里面依然空着',
    backBody:
      '建目录只需要五分钟，却能给大脑发放一整晚“我正在系统成长”的宽慰；而写下第一篇略显粗糙的笔记，总比整理目录更费心力。',
  },
  {
    id: 'cold-start',
    index: '03',
    frontLabel: '你搭好的漂亮前厅',
    frontTitle: '先造内容工具、数据看板与精致动效',
    frontBody:
      '面对寥寥无几的关注与冷清的起步反馈，工程师的本能立刻接管了方向盘——先写一套顺手的辅助工具，再做一个漂亮的数据面板。',
    backLabel: '门外安静的现实',
    backTitle: '用造工具的热闹，避开了粗糙起步的尴尬',
    backBody:
      '写工具是你最擅长、最有确定性的舒适区；但真正能打破冷清的，往往不是更精致的脚手架，而是多发几条没那么完美、却真实敞开的表达。',
  },
];

export const BREATH_QUESTION =
  '这是真的卡住了，还是我又在躲避那个有点尴尬的起步阶段？';

export const STAR_WISHES: StarWish[] = [
  {
    id: 1,
    tag: '其一 · 留白',
    text: '少开几个半截的坑，把最清醒的精力，留给真正想走到终点的那两三件事。',
    subtext: '每个项目只留一个下一版，也给自己留一点喘息的空地。',
  },
  {
    id: 2,
    tag: '其二 · 走出门',
    text: '把已经长好的东西，大大方方推给真实的世界，不怕起步时那一点点冷清。',
    subtext: '朴素的小册子本身就有重量，不必等到脚手架雕满花纹。',
  },
  {
    id: 3,
    tag: '其三 · 仰望',
    text: '去买那台念叨了一整年的天文望远镜，在一个晴朗的夜里，认出十几颗星星的名字。',
    subtext: '把二月老家夜空里动过的心念，变成手边看得见的星图。',
  },
  {
    id: 4,
    tag: '其四 · 烟火',
    text: '找个不赶时间的周末，再去厨房炖一锅放了半颗苹果与一点果酒的排骨。',
    subtext: '让房间里重新飘起热气腾腾的肉香，也把日子一笔一画记回纸上。',
  },
];

export const YEAR_COUPLET: YearCoupletItem[] = [
  {
    id: 'to-2026',
    label: '给 2026',
    line: '一人破界成山海，心底还留桥头雾、锅中香。',
  },
  {
    id: 'to-2027',
    label: '给 2027',
    line: '莫为远行再筑台，推门见人，抬头见星。',
  },
];
