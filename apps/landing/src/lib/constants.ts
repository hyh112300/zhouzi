import type { Experience, Project, Skill } from '@/types'

export const SITE = {
  title: '肘子',
  description:
    '前端开发工程师 — 深耕 Vue 生态与移动端跨端工程，专注 AI 智能体应用落地与复杂业务架构。',
  url: 'https://zhouzi.icu',
  author: 'Zhouzi',
  icp: '京ICP备2026025149号 | 京公网安备11011202101828号',
} as const

export const SOCIAL = {
  github: 'https://github.com/hyh112300',
  email: 'mailto:hyh112300@163.com',
  emailAddress: 'hyh112300@163.com',
} as const

export const NAV_ITEMS = [
  { label: '关于', href: '/#about' },
  { label: '技能', href: '/#skills' },
  { label: '经历', href: '/#experience' },
  { label: '项目', href: '/#projects' },
  { label: '在线简历', href: '/resume' },
  { label: '知识库', href: '/blog/' },
  { label: '联系', href: '/#contact' },
] as const

export const SKILLS: Skill[] = [
  // Frontend
  { name: 'Vue 2 / Vue 3', category: 'frontend' },
  { name: 'JavaScript (ES6+)', category: 'frontend' },
  { name: 'React / Next.js', category: 'frontend' },
  { name: 'TypeScript', category: 'frontend' },
  { name: 'Tailwind CSS', category: 'frontend' },
  { name: 'Vant / Element UI', category: 'frontend' },
  { name: 'Ant Design', category: 'frontend' },
  { name: 'ECharts', category: 'frontend' },
  // Cross-platform
  { name: '移动端 H5 适配', category: 'cross-platform' },
  { name: 'uni-App', category: 'cross-platform' },
  { name: '微信 H5 / JS-SDK', category: 'cross-platform' },
  { name: 'App WebView 桥接', category: 'cross-platform' },
  { name: 'iframe postMessage', category: 'cross-platform' },
  // AI & Engineering
  { name: 'SSE 流式渲染', category: 'ai-engineering' },
  { name: 'Markdown 防闪烁', category: 'ai-engineering' },
  { name: 'LangGraph SDK', category: 'ai-engineering' },
  { name: 'DOM 截图导出', category: 'ai-engineering' },
  { name: '状态机与流程重构', category: 'ai-engineering' },
  // Tools
  { name: 'Vite / Webpack', category: 'tools' },
  { name: 'pnpm Monorepo', category: 'tools' },
  { name: 'Nginx (SSE/子路径)', category: 'tools' },
  { name: 'Docker / CI/CD', category: 'tools' },
  { name: 'Git / Linux', category: 'tools' },
]

export const EXPERIENCES: Experience[] = [
  {
    company: '某金融科技公司（大前端研发部）',
    role: '前端开发工程师',
    period: '2025.07 — 2026.11',
    description:
      '负责多端 App 内嵌 H5 主站迭代与核心模块重构，同时承担 AI 智能体工作台及深度研究 Web 应用的前端落地。',
    highlights: [
      '从 0 到 1 主导深度研究智能体 Web 二开上线（Next.js + LangGraph SDK），重构轮次/步骤消息流并解决流式 Markdown 闪烁与滚动锚定',
      '设计 iframe postMessage 宿主桥接与一次性授权码免密登录方案，完成 Nginx（SSE 长连接）与 Docker 容器化部署',
      '双端 AI 工作台改用前端 DOM 截图替代后端 PDF 导出，单份报告耗时约 1 秒并修复 iOS 白图与宽屏折行问题',
      '主导重构 App H5 实名认证流程（细粒度步骤拆解 + 回退时 Vuex 下游状态清理），图片资源从 72KB 压缩至 19KB',
    ],
  },
  {
    company: '某上市金融科技软件企业（银行项目组）',
    role: '前端开发工程师',
    period: '2022.07 — 2025.06',
    description:
      '派驻国有大行与城商行一线研发团队，承担微信银行信贷模块与银行协同平台开发及前后端分离重构。',
    highlights: [
      '城商行一体化工作平台（PC + uni-App）：重构通话结束监听逻辑，彻底解决 30% 外呼记录丢失问题',
      '抽离公共表单与校验逻辑至 mixin，报表开发效率提升约 40%；调优大数据量 ECharts 渲染卡顿',
      '国有大行微信银行信贷模块：独立交付额度预测、激活绑卡、支用与还款全流程（OCR + 人脸识别）',
      '推进传统 JSP 向 Vue + Spring 前后端分离迁移，使用嵌套路由与导航守卫管控多步骤状态流',
    ],
  },
]

export const PROJECTS: Project[] = [
  {
    title: 'AI 深度研究智能体 Web',
    description:
      '基于开源框架 deer-flow 二开的深度研究子应用，iframe 嵌入主站与桌面端；实现轮次/步骤消息流重构、流式防闪烁、长图分享与免密登录闭环。',
    tags: ['Next.js', 'React', 'LangGraph SDK', 'SSE', 'iframe'],
  },
  {
    title: 'PC + H5 双端 AI 智能体工作台',
    description:
      '面向业务顾问的双端工作台，支持分段流式报告渲染、前端 DOM 截图约 1 秒导出、配置化卡片注册表与 VisualViewport 软键盘适配。',
    tags: ['React', 'Vite', 'Ant Design', 'DOM 截图', 'H5 适配'],
  },
  {
    title: '多端 App 内嵌 H5 主站',
    description:
      '一套代码支撑多品牌与 iOS / Android / 鸿蒙容器的核心 H5 主站；主导实名认证拆分重构、多端 WebView 桥接兼容与路由栈治理。',
    tags: ['Vue 2', 'Vuex', 'mand-mobile', 'WebView Bridge'],
  },
  {
    title: '某城商行理财经理工作平台',
    description:
      '覆盖客户画像、资产分析、外呼任务与资质审核的双端平台（PC + uni-App），服务超 3000 名银行职员日常业务协同。',
    tags: ['Vue', 'Element UI', 'ECharts', 'uni-App', 'WebSocket'],
  },
  {
    title: '某国有大行微信银行信贷系统',
    description:
      '微信公众号一站式金融服务平台核心信贷模块，完成从老 JSP 向 Vue 前后端分离架构重构与首屏加载优化。',
    tags: ['Vue', 'Vue Router', 'Vant', '微信 H5'],
  },
  {
    title: 'Zhouzi.icu & 技术知识沉淀站',
    description:
      '基于 Next.js 15 + Rspress 2 构建的 pnpm Monorepo 个人主页与前端/AI 工程知识库，集成在线简历与人机验证下载保护。',
    tags: ['Next.js 15', 'Rspress 2', 'pnpm Monorepo', 'Docker'],
    href: 'https://zhouzi.icu/blog/',
    github: 'https://github.com/hyh112300/zhouzi',
  },
]

export const BREAKPOINTS = {
  mobile: 768,
  tablet: 1024,
} as const
