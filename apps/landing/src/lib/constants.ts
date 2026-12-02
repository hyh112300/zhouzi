import type { Experience, NavItem, Project, SectionChapter, Skill } from '@/types'

export const SITE = {
  title: '肘子',
  description:
    '前端开发工程师 — 深耕 Vue 生态与移动端跨端工程，专注复杂业务状态治理与 AI 智能体应用落地。',
  url: 'https://zhouzi.icu',
  author: 'Zhouzi',
  icp: '京ICP备2026025149号 | 京公网安备11011202101828号',
} as const

export const SOCIAL = {
  github: 'https://github.com/hyh112300',
  email: 'mailto:hyh112300@163.com',
  emailAddress: 'hyh112300@163.com',
} as const

export const SECTION_CHAPTERS: SectionChapter[] = [
  { id: 'intro', index: '01', code: 'INTRO', label: '简介' },
  { id: 'about', index: '02', code: 'ABOUT', label: '关于' },
  { id: 'skills', index: '03', code: 'STACK', label: '技术栈' },
  { id: 'experience', index: '04', code: 'CAREER', label: '经历' },
  { id: 'projects', index: '05', code: 'WORKS', label: '项目' },
  { id: 'blog', index: '06', code: 'BLOG', label: '知识库' },
  { id: 'contact', index: '07', code: 'CONTACT', label: '联系' },
]

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: '关于', href: '/#about' },
  { id: 'skills', label: '技能', href: '/#skills' },
  { id: 'experience', label: '经历', href: '/#experience' },
  { id: 'projects', label: '项目', href: '/#projects' },
  { label: '在线简历', href: '/resume' },
  { label: '知识库', href: '/blog/' },
  { id: 'contact', label: '联系', href: '/#contact' },
]

export const SKILLS: Skill[] = [
  // Frontend
  {
    name: 'Vue 2 / Vue 3',
    category: 'frontend',
    summary: '4 年+ 主力栈，涵盖存量金融系统重构、Vuex 下游状态清理与 Pinia / Composition API 迁移。',
    projectIds: ['app-h5', 'bank-workstation', 'wechat-loan'],
  },
  {
    name: 'React / Next.js',
    category: 'frontend',
    summary: '主导 AI 深度研究子应用与双端工作台上线交付，熟悉 App Router 与客户端流式渲染调优。',
    projectIds: ['deer-flow', 'ai-workbench', 'zhouzi-monorepo'],
  },
  {
    name: 'TypeScript',
    category: 'frontend',
    summary: '强类型约束业务协议模型、配置化卡片注册表与跨端 Bridge 参数契约。',
    projectIds: ['deer-flow', 'ai-workbench', 'zhouzi-monorepo'],
  },
  {
    name: 'Tailwind CSS',
    category: 'frontend',
    summary: '基于 Design Token 构建多主题与响应式界面，兼顾打印样式与移动端紧凑排版。',
    projectIds: ['deer-flow', 'zhouzi-monorepo'],
  },
  {
    name: 'Vant / Element / AntD',
    category: 'frontend',
    summary: '多代金融与中后台组件库深度二开，沉淀公共表单校验与高复用业务容器。',
    projectIds: ['ai-workbench', 'bank-workstation', 'wechat-loan'],
  },
  {
    name: 'ECharts 性能调优',
    category: 'frontend',
    summary: '解决银行资产分布环形图与大数据量趋势折线图渲染卡顿与动态 Resize 问题。',
    projectIds: ['bank-workstation'],
  },

  // Cross-platform
  {
    name: '移动端 H5 适配',
    category: 'cross-platform',
    summary: '处理 iOS / Android 安全区、VisualViewport 软键盘遮挡、不同 DPR 截图清晰度问题。',
    projectIds: ['ai-workbench', 'app-h5', 'wechat-loan'],
  },
  {
    name: 'App WebView 桥接',
    category: 'cross-platform',
    summary: '一套 H5 主站兼容多品牌与 iOS / Android / 鸿蒙容器，排查协议白屏与桥接差异。',
    projectIds: ['app-h5'],
  },
  {
    name: 'iframe postMessage',
    category: 'cross-platform',
    summary: '设计跨站宿主桥接与一次性授权码免密登录方案，打通主站、桌面端与子应用登录态。',
    projectIds: ['deer-flow'],
  },
  {
    name: 'uni-App / 微信 JS-SDK',
    category: 'cross-platform',
    summary: '交付理财经理移动端外呼协同与微信银行信贷 OCR + 人脸识别全流程。',
    projectIds: ['bank-workstation', 'wechat-loan'],
  },

  // AI & Engineering
  {
    name: 'SSE 流式渲染',
    category: 'ai-engineering',
    summary: '重构轮次/步骤聚合模型，实现高并发推流下的中断继续、计时延续与历史实时同步。',
    projectIds: ['deer-flow', 'ai-workbench'],
  },
  {
    name: 'Markdown 防闪烁',
    category: 'ai-engineering',
    summary: '消除流式增量解析时的节点重建抖动与 Key 冲突，配合阅读态智能滚动锚定。',
    projectIds: ['deer-flow', 'ai-workbench'],
  },
  {
    name: 'LangGraph SDK',
    category: 'ai-engineering',
    summary: '对接智能体执行流状态，支持工具调用过程可视化与人工确认（HITL）卡片回填。',
    projectIds: ['deer-flow'],
  },
  {
    name: '前端 DOM 截图导出',
    category: 'ai-engineering',
    summary: '替代慢速后端 PDF 服务，客户端约 1 秒导出长报告并解决 iOS 白图与宽屏折行。',
    projectIds: ['deer-flow', 'ai-workbench'],
  },
  {
    name: '多步状态机重构',
    category: 'ai-engineering',
    summary: '拆解高耦合实名认证与信贷链路，落地路由 replace 栈治理与回退下游状态清理。',
    projectIds: ['app-h5', 'wechat-loan'],
  },

  // Tools
  {
    name: 'Vite / Webpack',
    category: 'tools',
    summary: '推动构建配置治理、按需懒加载与认证图片资源体积大幅压降（72KB → 19KB）。',
    projectIds: ['ai-workbench', 'app-h5', 'wechat-loan'],
  },
  {
    name: 'pnpm Monorepo',
    category: 'tools',
    summary: '统一管理 Next.js 主站与 Rspress 2 知识库，共享配置与工程规范。',
    projectIds: ['zhouzi-monorepo'],
  },
  {
    name: 'Nginx (SSE / 子路径)',
    category: 'tools',
    summary: '配置 SSE 禁用缓冲长连接、子路径重写与同源反向代理联调链路。',
    projectIds: ['deer-flow', 'zhouzi-monorepo'],
  },
  {
    name: 'Docker / CI/CD',
    category: 'tools',
    summary: '独立完成应用多阶段容器化打包与双环境部署上线排查。',
    projectIds: ['deer-flow', 'zhouzi-monorepo'],
  },
]

export const EXPERIENCES: Experience[] = [
  {
    id: 'stage-03',
    stage: '多端基建与 AI 落地',
    company: '某金融科技公司',
    department: '大前端研发部',
    role: '前端开发工程师',
    period: '2025.07 — 2026.11',
    description:
      '主力负责多品牌 App 内嵌 H5 主站重构，并从 0 到 1 主导 AI 智能体工作台及深度研究 Web 应用的前端工程化上线。',
    metrics: [
      { label: '报告前端导出', value: '~1s' },
      { label: '认证图片压缩', value: '72→19KB' },
      { label: '跨端容器兼容', value: '3 端' },
    ],
    highlights: [
      '从 0 到 1 主导深度研究智能体 Web 二开上线（Next.js + LangGraph SDK），重构轮次消息流并消除流式 Markdown 闪烁。',
      '设计 iframe postMessage 宿主桥接与一次性授权码免密登录，完成 Nginx（SSE 长连接）与 Docker 容器化部署。',
      '双端 AI 工作台改用前端 DOM 截图替代后端 PDF 导出，修复 iOS 旧系统白图、字重异常与宽屏折行。',
      '主导重构 App H5 实名认证（细粒度步骤拆解 + 回退时 Vuex 下游状态清理），兼容 iOS / Android / 鸿蒙容器。',
    ],
  },
  {
    id: 'stage-02',
    stage: '北京银行 · 理财经理平台',
    company: '某上市金融科技软件企业',
    department: '北京银行项目组',
    role: '前端开发工程师',
    period: '2024.12 — 2025.06',
    description:
      '负责理财经理一体化工作平台（PC 管理端 + uni-App 移动端）核心交付，覆盖客户画像、资产分析、外呼任务与资质审核，支撑超 3000 名职员协同。',
    metrics: [
      { label: '外呼丢单率', value: '30% → 0%' },
      { label: '报表开发提效', value: '+40%' },
      { label: '覆盖银行职员', value: '3,000+' },
    ],
    highlights: [
      '重构移动端外呼通话结束监听逻辑，精准捕获挂断事件后触发落库，彻底解决 30% 外呼记录丢失问题。',
      '基于 Element UI 搭建资质中心全流程，实现证书上传、审批队列分发及多状态看板与移动端实时同步。',
      '抽离公共表单与校验逻辑至 mixin，使报表功能开发效率提升约 40%。',
      '维护资产分布环形图与趋势折线图，调优大数据量场景下的 ECharts 渲染卡顿问题。',
    ],
  },
  {
    id: 'stage-01',
    stage: '国有大行 · 微信银行信贷',
    company: '某上市金融科技软件企业',
    department: '国有大行微信银行项目组',
    role: '前端开发工程师',
    period: '2022.07 — 2024.12',
    description:
      '派驻国有大行一线研发团队，承担微信公众号一站式金融平台核心信贷模块交付，并推进传统 JSP 向 Vue + Spring 前后端分离迁移。',
    metrics: [
      { label: '核心链路', value: '全流程交付' },
      { label: '架构升级', value: 'JSP → Vue' },
      { label: '端型', value: '微信 H5' },
    ],
    highlights: [
      '独立交付信贷额度预测、激活绑卡、支用及还款全链路，覆盖身份证 OCR 上传与人脸识别等关键节点。',
      '同步维护老 JSP 系统并推进 Vue 架构迁移，使用 Vue Router 嵌套路由与导航守卫管控多步状态流。',
      '封装跨页状态共享方案，降低多步骤信贷表单的耦合度与后期维护成本。',
      '通过页面组件化拆分、路由懒加载与资源精简，重构后明显缩短微信 H5 首屏打开时间。',
    ],
  },
]

export const PROJECTS: Project[] = [
  {
    id: 'deer-flow',
    title: 'AI 深度研究智能体 Web',
    role: '从 0 到 1 主导二开与上线',
    period: '2026.07 — 2026.11',
    featured: true,
    description:
      '基于开源框架 deer-flow 二开的深度研究子应用，iframe 嵌入主站与桌面端；实现轮次/步骤消息流重构、流式防闪烁、长图分享与免密登录闭环。',
    tags: ['Next.js', 'React', 'LangGraph SDK', 'SSE', 'iframe'],
    metrics: [
      { label: '核心体验', value: '零闪烁流式' },
      { label: '宿主集成', value: '免密闭环' },
      { label: '部署链路', value: 'Nginx + Docker' },
    ],
    architecture: {
      flowLabel: 'HOST BRIDGE & STREAMING PIPELINE',
      nodes: [
        { label: 'Host App', sub: 'postMessage Auth' },
        { label: 'Next.js SubApp', sub: 'Turn/Step Store' },
        { label: 'Nginx SSE', sub: 'No-Buffer Stream' },
        { label: 'LangGraph', sub: 'Agent Runtime' },
      ],
    },
    deepDive: {
      problem:
        '原开源列表为扁平消息结构，多轮深度研究时思考过程、工具调用与产物卡片混杂；流式推送 Markdown 频繁全量重渲染闪烁，且作为 iframe 子应用嵌入主站后存在跨站登录态失效与刷新会话丢失问题。',
      solution:
        '将消息流重构为「轮次 / 执行步骤」分组模型并固定节点 Key；实现智能滚动锚定与中断继续计时延续；设计 postMessage + 一次性授权码免密换签与子路径 Nginx SSE 代理配置。',
      pitfalls: [
        '修复流式未闭合代码块引起的 AST 抖动与容器高度跳变',
        '解决用户主动上滑回看历史时被自动滚底劫持的冲突',
        '实现按轮次勾选生成长图分享及超长轮次体积拦截',
      ],
      blogHref: '/blog/interview/ai-streaming',
      blogLabel: '查看专栏复盘：AI 流式对话与防闪烁',
    },
  },
  {
    id: 'ai-workbench',
    title: 'PC + H5 双端 AI 智能体工作台',
    role: '核心前端开发',
    period: '2026.03 — 2026.07',
    featured: true,
    description:
      '面向业务顾问的双端工作台，覆盖家庭保障分析、资产配置与方案书生成；实现分段流式报告、约 1 秒前端 DOM 截图导出与配置化卡片注册表。',
    tags: ['React', 'Vite', 'Ant Design', 'DOM 截图', 'H5 适配'],
    metrics: [
      { label: '单份报告导出', value: '~1s' },
      { label: '覆盖端型', value: 'PC + H5' },
      { label: '软键盘兼容', value: 'VisualViewport' },
    ],
    architecture: {
      flowLabel: 'CARD REGISTRY & CLIENT EXPORT',
      nodes: [
        { label: 'SSE Chunks', sub: '分段报告流' },
        { label: 'Card Registry', sub: '配置化渲染' },
        { label: 'Offscreen DOM', sub: '版式冻结' },
        { label: 'Client Export', sub: '~1s 成图' },
      ],
    },
    deepDive: {
      problem:
        '后端无头浏览器生成 PDF 报告并发稳定性不足且耗时较长；同时销售助理需承载多类结构化业务卡片，移动端软键盘弹出极易遮挡底部输入区。',
      solution:
        '改用前端 DOM 截图导出方案将单份报告耗时压缩至约 1 秒；搭建配置化业务卡片注册表解耦动态卡片与输入框状态联动；基于 VisualViewport 监听精准校正 H5 视口高度。',
      pitfalls: [
        '排查并解决 iOS 低版本系统 Canvas 内存上限导致的导出白图问题',
        '处理宽屏下克隆节点缺失约束宽度引起的异常折行与字重回退',
        '统一 PC 侧边抽屉与 H5 底部弹出层的双端交互语义',
      ],
      blogHref: '/blog/posts/ai-coding-roadmap',
      blogLabel: '查看 AI 工程化落地路线',
    },
  },
  {
    id: 'app-h5',
    title: '多端 App 内嵌 H5 主站',
    role: '主力维护与核心重构',
    period: '2025.07 — 2026.11',
    description:
      '一套代码支撑多品牌与 iOS / Android / 鸿蒙容器的核心 H5 主站；主导实名认证拆分重构、回退下游状态清理、多端 WebView 桥接兼容与路由栈治理。',
    tags: ['Vue 2', 'Vuex', 'mand-mobile', 'WebView Bridge'],
    metrics: [
      { label: '资源压缩', value: '72→19KB' },
      { label: '兼容容器', value: '3 端' },
    ],
  },
  {
    id: 'bank-workstation',
    title: '北京银行理财经理工作平台',
    role: '核心前端开发',
    period: '2024.12 — 2025.06',
    description:
      '覆盖客户画像、资产分析、外呼任务与资质审核的双端平台（PC + uni-App），服务超 3000 名银行职员；彻底修复 30% 外呼丢失与大图表卡顿。',
    tags: ['Vue', 'Element UI', 'ECharts', 'uni-App', 'WebSocket'],
    metrics: [
      { label: '外呼丢单', value: '0%' },
      { label: '开发提效', value: '+40%' },
    ],
  },
  {
    id: 'wechat-loan',
    title: '某国有大行微信银行信贷系统',
    role: '架构升级与核心交付',
    period: '2022.07 — 2024.12',
    description:
      '微信公众号一站式金融服务平台核心信贷模块，完成从老 JSP 向 Vue 前后端分离重构，通过嵌套路由与导航守卫管控多步骤信贷链路。',
    tags: ['Vue', 'Vue Router', 'Vant', '微信 H5'],
  },
  {
    id: 'zhouzi-monorepo',
    title: 'Zhouzi.icu & 技术知识沉淀站',
    role: '独立设计与工程构建',
    period: '2026',
    description:
      '基于 Next.js 15 + Rspress 2 构建的 pnpm Monorepo 个人主页与前端/AI 工程知识库，集成 WebGL 2 光学透视装置、在线简历与人机验证下载保护。',
    tags: ['Next.js 15', 'WebGL 2', 'Rspress 2', 'pnpm Monorepo'],
    href: 'https://zhouzi.icu/blog/',
    github: 'https://github.com/hyh112300/zhouzi',
  },
]

export const BREAKPOINTS = {
  mobile: 768,
  tablet: 1024,
} as const
