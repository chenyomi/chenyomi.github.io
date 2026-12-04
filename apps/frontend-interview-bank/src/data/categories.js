export const TRACKS = [
  {
    id: 'frontend',
    name: '前端',
    desc: 'HTML/CSS/JS、框架、工程化、性能、系统设计与 AI 协同。',
  },
  {
    id: 'java',
    name: 'Java',
    desc: '数据结构、Java 基础、集合、JVM、并发、Spring、主键/索引与系统设计。',
  },
];

/** @type {{ name: string, desc: string, track: 'frontend' | 'java' | 'all' }[]} */
export const categories = [
  { name: '全部', desc: '当前方向下的全部题目。', track: 'all' },
  { name: 'HTML / CSS 基础', desc: '语义化、盒模型、布局、选择器与现代 CSS 入门。', track: 'frontend' },
  { name: 'JavaScript 基础', desc: '类型、作用域、闭包、this、原型与常见坑。', track: 'frontend' },
  { name: 'JavaScript 进阶', desc: '事件循环、异步、模块、垃圾回收与并发控制。', track: 'frontend' },
  { name: '浏览器与网络', desc: '渲染管线、缓存、HTTP、跨域、存储与 Web API。', track: 'frontend' },
  { name: 'CSS 现代特性', desc: '容器查询、:has()、层叠、动画与布局进阶。', track: 'frontend' },
  { name: 'TypeScript', desc: '类型系统、泛型、类型守卫与工程化类型实践。', track: 'frontend' },
  { name: 'React', desc: 'Hooks、Fiber、并发特性、性能与 React 19 趋势。', track: 'frontend' },
  { name: 'Vue3 / Nuxt', desc: 'Proxy 响应式、Composition API、编译优化与 SSR。', track: 'frontend' },
  { name: 'Next.js / SSR', desc: 'SSR/SSG/ISR、App Router、RSC 与渲染选型。', track: 'frontend' },
  { name: '工程化', desc: 'Vite/Webpack、Monorepo、CI、模块联邦与发布。', track: 'frontend' },
  { name: '性能优化', desc: 'Web Vitals、虚拟列表、包体积、长任务与资源优化。', track: 'frontend' },
  { name: '安全', desc: 'XSS、CSRF、CSP、鉴权与供应链安全。', track: 'frontend' },
  { name: '状态与数据请求', desc: '服务端状态、缓存、乐观更新与实时通信。', track: 'frontend' },
  { name: '前端系统设计', desc: 'Feed、搜索、表格、表单、协同编辑等场景题。', track: 'frontend' },
  { name: '手写题', desc: 'Promise、深拷贝、防抖节流、虚拟列表等高频手撕。', track: 'frontend' },
  { name: '可访问性', desc: '语义、焦点、ARIA、键盘操作与无障碍体验。', track: 'frontend' },
  { name: '监控排查', desc: '白屏、错误上报、性能埋点与线上排障。', track: 'frontend' },
  { name: 'AI 协同', desc: 'Copilot/Cursor 使用、评审 AI 代码与 Prompt 工程。', track: 'frontend' },
  { name: '测试', desc: '单元测试、组件测试、E2E 与测试策略。', track: 'frontend' },
  { name: 'Java 基础', desc: '面向对象、集合入门、泛型、异常与常见语法陷阱。', track: 'java' },
  { name: '数据结构', desc: '数组链表、栈队列、哈希、二叉树/红黑树/B+Tree 等硬核基础。', track: 'java' },
  { name: '集合框架', desc: 'List/Map/Set 实现对比、HashMap 原理与迭代安全。', track: 'java' },
  { name: 'JVM', desc: '内存模型、GC、类加载、引用类型与线上排查。', track: 'java' },
  { name: '并发编程', desc: '锁、volatile、线程池、AQS 与并发容器。', track: 'java' },
  { name: 'Spring', desc: 'IoC/AOP、事务、Boot 自动配置与 Bean 生命周期。', track: 'java' },
  { name: '数据库与中间件', desc: '主键类型、索引事务、Redis、Kafka 与分布式事务。', track: 'java' },
  { name: 'Java 系统设计', desc: '幂等、秒杀、熔断限流与微服务拆分。', track: 'java' },
];

export function categoryTrack(name) {
  return categories.find((item) => item.name === name)?.track || 'frontend';
}
