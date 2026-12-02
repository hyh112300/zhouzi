export interface ResumeProjectItem {
  name: string
  role: string
  period: string
  stack: string[]
  summary: string
  highlights: string[]
}

export interface ResumeWorkItem {
  company: string
  department: string
  role: string
  period: string
  summary: string
  projects: ResumeProjectItem[]
}

export const RESUME_PROFILE = {
  name: '肘子（Zhouzi）',
  title: '前端开发工程师',
  meta: '4 年+ 前端经验 · 本科 · 电子信息工程 · 南京 / 苏州 / 杭州',
  email: 'hyh112300@163.com',
  github: 'https://github.com/hyh112300',
  githubHandle: 'github.com/hyh112300',
  site: 'https://zhouzi.icu',
  education: {
    school: '沈阳理工大学',
    major: '电子信息工程',
    degree: '本科',
    period: '2018.09 – 2022.06',
  },
  summary:
    '4 年以上前端开发经验，主力深耕 Vue 2/3 生态与移动端 H5 / 跨端开发，具备金融与银行类高合规、多步骤复杂业务的前端交付经验；近一年深度参与 AI 智能体与深度研究类 Web 产品落地，承担过流式交互渲染、iframe 宿主集成与客户端报告导出等工程链路。注重代码可维护性与线上稳定性，持续关注前沿 AI 资讯与开源项目实践。',
  skillGroups: [
    {
      label: '核心框架',
      items:
        '熟练掌握 Vue 2 / Vue 3 全家桶（Options / Composition API、Vue Router、Vuex / Pinia），具备存量系统维护与架构重构经验；具备 React / Next.js 实际项目开发与上线交付经验。',
    },
    {
      label: '前端基础',
      items:
        '扎实掌握 JavaScript（ES6+）、HTML5 / CSS3（Flex / Grid、Sass / Stylus / Tailwind CSS），熟悉移动端 H5 适配（安全区、软键盘遮挡、多屏响应）与浏览器兼容处理；了解 TypeScript 基础开发。',
    },
    {
      label: 'UI 与跨端',
      items:
        '熟练使用 Vant、Element UI、mand-mobile、Ant Design 等组件库及二次封装；具备 uni-App、微信 H5、App 内嵌 WebView（iOS / Android / 鸿蒙）原生桥接与 iframe 跨站通信（postMessage）经验。',
    },
    {
      label: 'AI 与可视化',
      items:
        '具备 AI 对话产品落地经验（SSE 流式渲染、多轮消息状态治理、Markdown 防闪烁、前端截图导出报告）；熟悉 ECharts 数据可视化及大数据量渲染性能优化。',
    },
    {
      label: '工程与部署',
      items:
        '熟练使用 Git、Vite / Webpack、pnpm Monorepo；熟悉 Nginx 反向代理（含 SSE 与子路径配置），了解 Docker、CI/CD 发布流程及基础 Linux 协同联调。',
    },
  ],
  experiences: [
    {
      company: '某金融科技公司',
      department: '大前端研发部',
      role: '前端开发工程师',
      period: '2025.07 – 2026.11',
      summary:
        '大前端团队核心成员，负责公司核心 App H5 主站日常迭代与重构，同时承担 AI 智能体工作台及深度研究 Web 应用的前端落地。',
      projects: [
        {
          name: 'AI 深度研究智能体 Web',
          role: '从 0 到 1 主导前端二开与上线',
          period: '2026.07 – 2026.11',
          stack: ['Next.js', 'React', 'Tailwind CSS', 'LangGraph SDK'],
          summary:
            '基于开源深度研究框架 deer-flow 二开，面向业务顾问的 AI 深度研究子应用，以 iframe 嵌入主站与桌面端，支持多轮研究对话、文件上下文解析与结果分享。',
          highlights: [
            '消息流与历史数据重构：将扁平消息列表重构为按「轮次 / 执行步骤」聚合的分组模型，统一管理思考过程、工具步骤、正文与产物卡片；解决流式 Markdown 闪烁、Key 冲突、滚动锚定及历史/实时状态同步问题。',
            '交互闭环与结果分享：完善回答中断与继续（含执行计时延续）、人工确认卡片回填等交互；独立实现按轮次勾选生成分享长图与免登录分享落地页（含超长轮次拦截与上传文件对齐）。',
            '宿主集成与双环境部署：设计 postMessage 宿主桥接与一次性授权码免密登录方案，解决跨站登录态失效与刷新会话恢复问题；完成子路径适配、Nginx（SSE 长连接）与 Docker 容器化上线。',
          ],
        },
        {
          name: 'PC + H5 双端 AI 智能体工作台',
          role: '核心前端开发',
          period: '2026.03 – 2026.07',
          stack: ['React', 'Vite', 'Ant Design', 'Ant Design Mobile'],
          summary:
            '面向业务顾问的双端 AI 智能体工作台，覆盖家庭保障分析、资产配置、方案书与销售助理等高频业务场景。',
          highlights: [
            '报告模板与前端高速导出：负责 PC / H5 双端报告模板与分段流式渲染；针对后端 PDF 导出慢、并发稳定性不足问题，改用前端 DOM 截图方案实现客户端导出，单份耗时约 1 秒，并解决 iOS 旧系统白图、字重异常及宽屏折行问题。',
            '业务卡片与移动端兼容：参与搭建销售助理卡片配置化注册表机制，统一管理多类业务卡片动态切换与输入框状态联动；解决移动端 H5 软键盘遮挡与 VisualViewport 高度适配问题。',
          ],
        },
        {
          name: '核心 App 内嵌 H5 主站',
          role: '主力维护与核心模块重构',
          period: '2025.07 – 2026.11',
          stack: ['Vue 2', 'Vue Router', 'Vuex', 'mand-mobile', 'Stylus'],
          summary:
            '一套代码支撑多品牌与 iOS / Android / 鸿蒙多端容器的 App 内嵌 H5 主站，承载客户实名认证、业务办理及个人中心等高频核心流程。',
          highlights: [
            '主导重构实名认证流程：针对老流程分支耦合、状态易残留问题，按角色与证件类型拆分为高内聚独立步骤（OCR 上传、信息快照确认、银行卡识别、人脸核验、授权确认），沉淀公共校验组件并设计回退时 Vuex 下游状态清理机制。',
            '核验链路收敛与多端桥接：参与重构账号找回与多场景人脸核验（通用流程外壳 + 策略配置），落地验证码防连点锁与一键登录降级；排查解决协议预览原生白屏及多端 WebView 桥接差异。',
            '版本交付与资源优化：承担十余个版本迭代与线上维护，推进认证流程图片资源压缩（72KB 优化至 19KB）及路由 replace 栈治理，降低多步流程异常报错率。',
          ],
        },
      ],
    },
    {
      company: '某上市金融科技软件企业',
      department: '银行项目组',
      role: '前端开发工程师',
      period: '2022.07 – 2025.06',
      summary:
        '派驻国有大行与城商行一线研发团队，承担微信银行与内部协同平台的前端开发、缺陷攻坚及前后端分离架构升级。',
      projects: [
        {
          name: '北京银行「掌上银行家」一体化工作平台',
          role: '核心前端开发',
          period: '2024.12 – 2025.06',
          stack: ['Vue', 'Element UI', 'ECharts', 'uni-App', 'WebSocket'],
          summary:
            '面向银行管理者与理财经理的一体化工作平台（PC 管理端 + uni-App 移动端），涵盖客户画像、资产分析、外呼任务与资质审核，支撑超 3000 名职员日常使用。',
          highlights: [
            '资质中心全流程开发：基于 Element UI 实现证书上传、人工审批队列分发及多状态可视化看板（待审核 / 通过 / 驳回），并与移动端实时同步审批进度。',
            '外呼模块缺陷攻坚：针对外呼记录丢失痛点，重构通话状态监听逻辑（精准监听通话结束事件后触发后端落库），彻底解决 30% 外呼记录丢失问题。',
            '组件抽离与图表调优：抽离公共表单与校验逻辑至 mixin，使报表功能开发效率提升约 40%；维护资产分布环形图与趋势折线图，解决大数据量渲染卡顿问题。',
          ],
        },
        {
          name: '某国有大行微信银行信贷模块',
          role: '老系统维护与前后端分离重构',
          period: '2022.07 – 2024.12',
          stack: ['Vue', 'Vue Router', 'Vant', 'JSP'],
          summary:
            '基于银行微信公众号构建的一站式线上金融服务平台，负责核心信贷模块日常迭代及从传统 JSP 向 Vue + Spring 前后端分离架构升级。',
          highlights: [
            '核心信贷链路交付：负责额度预测、申请与激活绑卡、支用及还款提交全流程，覆盖登录、身份证 OCR 上传与人脸识别等关键功能。',
            'JSP → Vue 前后端分离重构：同时维护老 JSP 系统与推进 Vue 架构迁移，使用 Vue Router 嵌套路由与导航守卫管控多步骤流程，封装跨页状态共享方案。',
            '加载体验与可维护性优化：通过页面组件化拆分、路由懒加载与资源精简，重构后明显缩短首屏打开时间，降低多步骤信贷流程维护成本。',
          ],
        },
      ],
    },
  ] satisfies ResumeWorkItem[],
  advantages: [
    '复杂业务与边界兜底：4 年以上金融与企业级系统前端实战经验，擅长将多角色、多异常分支的冗长流程拆解为高内聚步骤与清晰状态流，能独立定位线上疑难问题。',
    '跨端兼容与全链路交付：覆盖微信 H5、uni-App、多端 App WebView 桥接及 iframe 跨站集成，具备从页面交互、接口联调到 Nginx / 容器化上线的问题排查能力。',
    '持续关注前沿技术与 AI 生态：日常跟踪前沿 AI 资讯与开源项目实践，具备将流式输出、Agent 卡片等不确定性能力转化为稳健工程体验的实际落地经验。',
  ],
} as const
