export type ProjectCategory = '全部' | '产品设计' | '设计系统' | '创意前端' | '视觉摄影';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, '全部'>;
  year: string;
  role: string;
  client: string;
  featured?: boolean;
  image?: string;
  imageAlt?: string;
  visualType?: 'grid-specimen' | 'monograph-type';
  summary: string;
  challenge: string;
  outcome: string;
  metrics: { label: string; value: string }[];
  stack: string[];
  linkLabel: string;
}

export interface EssayItem {
  id: string;
  date: string;
  category: string;
  title: string;
  readTime: string;
  excerpt: string;
  paragraphs: string[];
}

export interface ExperienceItem {
  period: string;
  company: string;
  role: string;
  location: string;
  highlight: string;
}

export interface CapabilityItem {
  index: string;
  title: string;
  description: string;
}

export const HERO_PORTRAIT = '/src/assets/images/hero_portrait_1798506006381.jpg';

export const PROFILE = {
  name: '林知远',
  englishName: 'Lin Zhiyuan',
  kicker: '上海 · 产品设计与前端工程',
  headline: '打磨清晰、克制、经得起时间检验的数字产品。',
  lead: '过去八年，我专注于把复杂的业务系统转化为安静、直觉化的界面体验。从信息架构、设计系统到可落地的生产级代码，连接设计与工程的最后一公里。',
  email: 'hello@linzhiyuan.design',
  location: '中国 · 上海徐汇区',
  availability: '开放 2027 年 Q1 独立咨询与产品合作',
  metrics: [
    { value: '8 年+', label: '产品与工程实践' },
    { value: '32 个', label: '完整上线项目' },
    { value: '4 项', label: '红点与开源奖项' },
    { value: '60 万+', label: '文章与组件库读者' },
  ],
};

export const MARQUEE_ITEMS = [
  '产品与交互设计',
  '企业级设计系统',
  '创意前端开发',
  '排版与网格秩序',
  '城市建筑摄影',
  '长文写作与复盘',
];

export const CATEGORIES: ProjectCategory[] = ['全部', '产品设计', '设计系统', '创意前端', '视觉摄影'];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'arch-studio-platform',
    title: '筑境事务所数字档案',
    subtitle: '以瑞士网格与大留白重构建筑作品浏览与项目索引',
    category: '产品设计',
    year: '2026',
    role: '首席产品设计师 · 前端架构',
    client: 'Atelier ZJ 建筑事务所',
    featured: true,
    image: '/src/assets/images/work_arch_app_1798506006551.jpg',
    imageAlt: '极简笔记本电脑上展示的建筑事务所网格作品集界面',
    summary:
      '为上海与维也纳双城建筑事务所重新设计线上档案系统，将 180 余个历年建成的空间项目通过年份、结构材质与尺度关系串联，让媒体与业主能在 10 秒内定位参考案例。',
    challenge:
      '原有网站采用厚重的全屏轮播与嵌套弹窗，移动端加载超过 6 秒，图纸与实景照片无法对照阅读，编辑团队也难以自行更新项目节点。',
    outcome:
      '重构后的站点引入静态增量生成与响应式网格索引，首屏渲染时间压至 0.9 秒，半年内国际合作咨询量提升 46%，并入选当年亚洲数字设计年鉴。',
    metrics: [
      { label: '首屏加载耗时', value: '0.9 秒' },
      { label: '合作咨询增长', value: '+46%' },
      { label: '归档建筑项目', value: '184 个' },
    ],
    stack: ['Figma', 'React 19', 'TypeScript', 'Tailwind CSS', 'MDX'],
    linkLabel: '查看交互原型',
  },
  {
    id: 'clarity-design-system',
    title: '澄明多端设计系统',
    subtitle: '覆盖 Web、桌面与移动端的语义令牌与组件规范',
    category: '设计系统',
    year: '2025',
    role: '设计系统负责人',
    client: '云舟协作平台',
    image: '/src/assets/images/work_design_system_1798506005978.jpg',
    imageAlt: '俯拍设计系统纸质规范卡片、网格尺与钴蓝色色卡',
    summary:
      '从零建立跨 6 条产品线的统一设计语言，包含 72 个无障碍达标的基础组件、完整的间距排版阶梯与自动化令牌同步流水线，让设计与研发共用同一份事实来源。',
    challenge:
      '随着团队扩张至 90 余名工程师，后台控制台与协作文档出现了 4 套不一致的按钮样式和 11 种灰色变量，新功能验收成本居高不下。',
    outcome:
      '组件复用率在两个季度内达到 88%，界面还原评审往返减少 62%，全站核心表单与导航均通过 WCAG 2.1 AA 对比度验证。',
    metrics: [
      { label: '组件复用率', value: '88%' },
      { label: '评审返工减少', value: '-62%' },
      { label: '标准组件数量', value: '72 个' },
    ],
    stack: ['Design Tokens', 'Radix UI', 'Storybook', 'Style Dictionary', 'Figma Variables'],
    linkLabel: '浏览组件规范',
  },
  {
    id: 'prism-light-exhibition',
    title: '光束与折射：数字导览',
    subtitle: '配合美术馆空间装置的克制动效与时间线体验',
    category: '创意前端',
    year: '2025',
    role: '创意技术总监',
    client: '西岸当代艺术中心',
    image: '/src/assets/images/work_kinetic_type_1798506005534.jpg',
    imageAlt: '当代混凝土美术馆空间中的几何光线与钴蓝折射棱镜',
    summary:
      '为年度光影雕塑特展打造的移动端导览与网页专题，根据观众所在展厅的自然采光时段调整界面明暗层次，以极少的文字配合高帧率几何过渡呈现艺术家创作手记。',
    challenge:
      '美术馆地下展厅信号微弱，传统重型 WebGL 展厅方案经常卡顿或白屏，反而干扰观众面对原作的沉浸感。',
    outcome:
      '采用纯 CSS 合成层变换与轻量 SVG 光学路径，包体积控制在 140KB 以内，支持离线缓存阅读，展期内累计服务观众超过 7.2 万人次。',
    metrics: [
      { label: '展期使用人次', value: '7.2 万+' },
      { label: '静态资源体积', value: '138 KB' },
      { label: '平均停留时长', value: '4 分 18 秒' },
    ],
    stack: ['React', 'SVG Geometry', 'Service Worker', 'Web Animations API'],
    linkLabel: '预览导览体验',
  },
  {
    id: 'shanghai-morning-geometry',
    title: '晨雾与立面：上海摄影集',
    subtitle: '2023—2026 年清晨阴天拍摄的现代建筑几何记录',
    category: '视觉摄影',
    year: '2026',
    role: '摄影 · 编排设计',
    client: '个人独立出版',
    image: '/src/assets/images/work_photo_shanghai_1798506007402.jpg',
    imageAlt: '清晨薄雾中的上海现代混凝土建筑立面与宁静街道',
    summary:
      '利用三年里每个周末的清晨六点至八点，在行人尚未聚集的街道上记录上海混凝土与玻璃建筑的重复韵律。去除喧嚣霓虹后，城市呈现出接近素描般的秩序感。',
    challenge:
      '如何在高密度都市里避开杂乱招牌与强烈反光，建立一套在影调、透视与留白比例上都高度统一的视觉序列。',
    outcome:
      '精选 48 幅作品编纂为线上影像档案与限量 300 册的缝线画册，首印在三周内全部售罄，并受邀在苏州河畔独立书店展出。',
    metrics: [
      { label: '收录影像', value: '48 幅' },
      { label: '拍摄跨度', value: '36 个月' },
      { label: '首印画册', value: '300 册售罄' },
    ],
    stack: ['Leica M11', '35mm Summicron', 'Lightroom Classic', '胶版印刷'],
    linkLabel: '进入摄影目录',
  },
  {
    id: 'grid-notes-writer',
    title: '经纬笔记：长文阅读工具',
    subtitle: '回归纸书行距、段间距与页边批注的桌面编辑器',
    category: '设计系统',
    year: '2024',
    role: '独立设计与开发',
    client: '开源个人项目',
    visualType: 'grid-specimen',
    summary:
      '为写作者与研究人员设计的无干扰 Markdown 阅读与排版工具，内置中西文混排标点挤压规则、自动行宽约束（65—75 字符）以及侧栏文献索引。',
    challenge:
      '市面上多数笔记软件不断叠加看板、日历与插件生态，导致用户打开文档后注意力被工具栏分散，忽视了文字本身的节奏与可阅读性。',
    outcome:
      '开源上线后获得 4,800+ Star，被多家独立播客与技术博客采用为默认长文发布模板。',
    metrics: [
      { label: '开源社区关注', value: '4,800+ Star' },
      { label: '活跃月用户', value: '1.1 万+' },
      { label: '键盘操作覆盖', value: '100%' },
    ],
    stack: ['TypeScript', 'ProseMirror', 'CSS Grid', 'Vite'],
    linkLabel: '阅读技术说明',
  },
  {
    id: 'monograph-type-lab',
    title: '刊物字阶实验室',
    subtitle: '探索中文衬线体与西文等宽数字的屏显基线对齐',
    category: '创意前端',
    year: '2024',
    role: '字体排版研究 · 开发',
    client: '开放研究工具',
    visualType: 'monograph-type',
    summary:
      '一个面向数字出版编辑的浏览器实时排版对照工具，允许拖拽调节字号比例、字重对比与行高曲线，直观检验不同屏幕分辨率下中西文基线与数字对齐效果。',
    challenge:
      '中文方块字与拉丁字母的视觉重心天然不同，简单的等字号混排往往让页面显得松散或拥挤。',
    outcome:
      '整理出 6 套经过验证的网页排印预设方案，直接服务于包括本网站在内的多个出版与设计机构官网。',
    metrics: [
      { label: '内置排版预设', value: '6 套' },
      { label: '支持字体组合', value: '18 组' },
      { label: '设计师收藏', value: '9,200 次' },
    ],
    stack: ['CSS Custom Properties', 'OpenType Features', 'React', 'Canvas'],
    linkLabel: '查看排版实验',
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    index: '01.',
    title: '产品与交互设计',
    description: '从用户研究、信息架构到高保真交互原型，理清复杂业务背后的最短路径。',
  },
  {
    index: '02.',
    title: '设计系统搭建',
    description: '建立清晰的排版阶梯、色彩语义令牌与跨端组件库，降低团队长期协作摩擦。',
  },
  {
    index: '03.',
    title: '前端工程实现',
    description: '以 React 与 TypeScript 亲手交付像素精确、响应迅速、无障碍达标的生产代码。',
  },
  {
    index: '04.',
    title: '品牌视觉与摄影',
    description: '为设计团队、建筑事务所与文化机构提供统一的视觉指导与纪实影像记录。',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    period: '2023 — 至今',
    company: '独立设计顾问与前端开发者',
    role: 'Founder / Principal',
    location: '上海',
    highlight: '为建筑事务所、开发者工具及文化机构提供从品牌定位到前端落地的全流程合作。',
  },
  {
    period: '2020 — 2023',
    company: '云舟协作平台',
    role: '资深产品设计师 & 设计系统负责人',
    location: '上海',
    highlight: '带领 6 人设计系统小组，重构桌面与 Web 核心编辑器，服务超过 120 万企业用户。',
  },
  {
    period: '2018 — 2020',
    company: '素描实验室（Sketch Studio）',
    role: '交互设计师 / 前端工程师',
    location: '杭州',
    highlight: '负责数据可视化仪表盘与创意营销专题的原型设计与动效开发，三次获得行业年度奖项。',
  },
  {
    period: '2014 — 2018',
    company: '同济大学 · 设计创意学院',
    role: '工业与交互设计学士',
    location: '上海',
    highlight: '毕业设计聚焦低视力群体的阅读辅助排版，获学院年度优秀毕业作品。',
  },
];

export const ESSAYS: EssayItem[] = [
  {
    id: 'quiet-interfaces',
    date: '2026-11-12',
    category: '设计思考',
    title: '克制不是寡淡：为什么好的界面应该退到内容后面',
    readTime: '6 分钟阅读',
    excerpt: '当我们减少多余的边框、胶囊标签与彩色指示灯后，真正的排版层级与信息密度才会浮现出来。',
    paragraphs: [
      '打开许多现代软件界面时，第一眼感受到的往往不是效率，而是“被解释得太用力了”：每一个日期都套在圆角胶囊里，每一行标题前都有一只彩色圆点，卡片里还套着另一层带边框的卡片。',
      '真正耐看的界面遵循类似瑞士平面设计与建筑构造的纪律。结构不需要靠粗重的边框反复提醒自己存在，留白本身就是最有力的分隔线；字重、字号与对齐方式足以让读者在毫秒之间识别主次。',
      '在做个人产品或设计系统时，我通常会在评审末尾做一次“减法审计”：逐一遮住画面里的图标、背景色块与装饰圆点。如果遮住之后信息依然清晰，甚至更易读，那就毫不犹豫地把它们拿掉。',
    ],
  },
  {
    id: 'cjk-latin-typography',
    date: '2026-08-29',
    category: '排版笔记',
    title: '中西文混排在网页中的五个实用基线细节',
    readTime: '8 分钟阅读',
    excerpt: '从等宽表格数字、标题平衡断行到行宽控制，整理一套可直接落地的 CSS 排版准则。',
    paragraphs: [
      '英文排版教程常常推荐紧缩字距与极小的正文字号，但直接套用到中文界面上会显得拥挤压抑。中文方块字的笔画密度更高，正文行高通常需要保持在 1.6 至 1.75 之间，才能给眼睛留出呼吸通道。',
      '第二个容易忽略的细节是数字对齐。无论是在经历年表、项目指标还是报价清单里，开启 tabular-nums 或切换到等宽字体，都能让纵向扫描变得异常顺畅。',
      '最后，在多栏标题里加入 text-wrap: balance，并限制正文每行在 35—42 个汉字左右，可以立刻消灭孤立的单字换行，让阅读节奏像翻阅一本精心校对的纸质刊物。',
    ],
  },
  {
    id: 'morning-concrete',
    date: '2026-05-04',
    category: '摄影随笔',
    title: '清晨六点的上海，没有霓虹灯的几何秩序',
    readTime: '5 分钟阅读',
    excerpt: '阴天和蓝调时刻是最诚实的灯光。在城市苏醒前带着定焦镜头走过三条街，记录建筑最朴素的骨架。',
    paragraphs: [
      '许多人拍上海习惯等到夜晚，等待玻璃幕墙反射出斑斓的灯光。但对我来说，最动人的瞬间往往出现在雨后或薄雾散去的清晨六点。',
      '阴天的云层就像一只巨大的柔光箱，抹去了锐利且令人分心的阴影，混凝土墙面的接缝、铝框玻璃的节奏以及远处行人的剪影，全部归于冷静的灰蓝调子。',
      '拍建筑和做界面其实非常相像：都在有限的画幅里处理比例、秩序与留白。每一次按下快门，也是在训练自己对“多余元素”的敏感度。',
    ],
  },
  {
    id: 'design-engineer-bridge',
    date: '2025-12-18',
    category: '工程实践',
    title: '设计师写代码，并不是为了取代工程师',
    readTime: '7 分钟阅读',
    excerpt: '理解真实的布局约束、动画帧率与无障碍语义，能让设计稿在交付前就少走一半弯路。',
    paragraphs: [
      '静态设计软件里的一切都是理想化的：图片永远比例恰当，用户名永远只有三个字，数据永远不会出现空状态或错误提示。',
      '当我开始用 React 和 Tailwind 直接构建原型时，最先改变的不是交付速度，而是思考方式。我会在画第一条线的时候就同时考虑容器如何缩放、键盘焦点落在哪里、弱网下未加载出的图片应该展示什么样的占位面。',
      '当设计与工程使用同一种语言对话，团队的精力就不再消耗在“这里差 2px”的拉锯里，而是真正投入到产品的清晰度与质感上。',
    ],
  },
];
