export const NAV_ITEMS = [
  { key: 'overview', label: '控制台概览', path: '/dashboard', icon: 'layout-dashboard' },
  { key: 'models', label: '模型中心', path: '#', icon: 'boxes' },
  { key: 'devtools', label: '开发工具', path: '#', icon: 'wrench' },
  { key: 'api', label: 'API与密钥管理', path: '#', icon: 'key' },
  { key: 'usage', label: '用量与观测分析', path: '#', icon: 'bar-chart-3' },
  { key: 'billing', label: '计费与财务管理', path: '#', icon: 'wallet' },
  { key: 'users', label: '用户与权限管理', path: '#', icon: 'users' },
  { key: 'security', label: '安全与合规管理', path: '#', icon: 'shield' },
  { key: 'docs', label: '文档', path: '#', icon: 'book-open' },
] as const

export const STAT_CARDS = [
  {
    title: '本月总调用量',
    value: '1,245,678',
    change: '12.5%',
    changeLabel: '较上月',
    positive: true,
    color: 'blue',
  },
  {
    title: '本月 Token 消耗',
    value: '89.2M',
    change: '18.3%',
    changeLabel: '较上月',
    positive: true,
    color: 'violet',
  },
  {
    title: '本月消费金额',
    value: '¥12,456.78',
    change: '5.2%',
    changeLabel: '较上月',
    positive: false,
    color: 'emerald',
  },
  {
    title: '可用模型数量',
    value: '32',
    change: '3',
    changeLabel: '本月新增',
    positive: true,
    color: 'amber',
  },
] as const

export const MODEL_USAGE = [
  { name: 'GPT-4o', percent: 45, color: '#60a5fa' },
  { name: 'Claude 3 Opus', percent: 22, color: '#c084fc' },
  { name: '通义千问 Plus', percent: 15, color: '#22d3ee' },
  { name: '文心一言 4.0', percent: 10, color: '#fb923c' },
  { name: '其他模型', percent: 8, color: '#cbd5e1' },
] as const

export const TREND_DATA = [
  { date: '6/1', calls: 280000 },
  { date: '6/6', calls: 320000 },
  { date: '6/11', calls: 410000 },
  { date: '6/16', calls: 380000 },
  { date: '6/21', calls: 450000 },
  { date: '6/26', calls: 420000 },
  { date: '7/1', calls: 480000 },
  { date: '7/6', calls: 460000 },
  { date: '7/10', calls: 500000 },
]

export const RECENT_CALLS = [
  {
    time: '2025-06-15 14:32:45',
    model: 'GPT-4o',
    caller: '开发部 - 李四',
    tokens: '1,245',
    status: 'success' as const,
  },
  {
    time: '2025-06-15 14:30:12',
    model: 'Claude 3 Opus',
    caller: '产品部 - 王五',
    tokens: '3,562',
    status: 'success' as const,
  },
  {
    time: '2025-06-15 14:25:33',
    model: '通义千问 Plus',
    caller: '运营部 - 赵六',
    tokens: '879',
    status: 'failed' as const,
  },
  {
    time: '2025-06-15 14:20:56',
    model: '文心一言 4.0',
    caller: '开发部 - 孙七',
    tokens: '2,145',
    status: 'success' as const,
  },
  {
    time: '2025-06-15 14:18:21',
    model: 'Gemini 1.5 Pro',
    caller: '测试部 - 周八',
    tokens: '5,678',
    status: 'success' as const,
  },
]

export const ANNOUNCEMENTS = [
  {
    title: '新模型上线：Gemini 1.5 Pro',
    tag: '最新',
    body: 'Google 最新 Gemini 1.5 Pro 模型现已上线，支持 1M 上下文窗口，欢迎体验。',
    date: '2025-06-10',
  },
  {
    title: '平台功能升级：用量分析功能优化',
    body: '用量分析模块现已支持多维度筛选和自定义报表导出，帮助您更好地管控成本。',
    date: '2025-06-05',
  },
  {
    title: '价格调整通知：部分模型价格下调',
    body: '为回馈广大用户，GPT-3.5 Turbo 等模型价格下调 20%，将于 6 月 20 日正式生效。',
    date: '2025-06-01',
  },
  {
    title: '系统维护通知：6 月 18 日凌晨停机维护',
    body: '平台将于 6 月 18 日 00:00-06:00 进行系统升级维护，期间服务可能短暂中断，请提前做好准备。',
    date: '2025-05-28',
  },
]

export const LOGIN_HERO_IMAGE = '/images/login-hero.png'
