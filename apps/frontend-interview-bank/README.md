# 面试题完整库（2025–2026）

可检索的面试题库站点，按社区与大厂近一年高频讨论整理，由浅入深覆盖：

- HTML / CSS / JavaScript 基础与进阶
- 浏览器、网络、现代 CSS
- TypeScript
- React / Vue3 / Nuxt / Next.js / SSR / RSC
- 工程化、性能（含 INP）、安全
- 状态与数据请求、前端系统设计
- 手写题、可访问性、监控排查、测试、AI 协同
- Java 基础、集合框架、JVM、并发编程
- Spring / Spring Boot、MySQL / Redis / Kafka
- Java 侧系统设计（幂等、秒杀、熔断限流等）

## 本地运行

```bash
npm install
npm run dev
```

默认开发地址：`http://127.0.0.1:3847`

在线地址：https://blog.chenyomi.top/frontend-interview-bank/

源码（已推到 GitHub）：https://github.com/chenyomi/chenyomi.github.io/tree/gh-pages/apps/frontend-interview-bank

生产构建：

```bash
npm run build
npm run preview
```

本地预览若不用 Pages 子路径，可临时：

```bash
VITE_BASE=/ npm run build
```

## 使用方式

1. 先选方向：**前端** / **Java**（分类与题量按方向隔离）。
2. 再按分类筛选，或按难度过滤。
3. 搜索框支持题目、标签、答案关键词。
4. 点「随机抽题」在当前方向与筛选范围内抽一题并展开参考答案。
5. 每题先自己答，再点开「查看参考答案 / 追问方向」。

## 说明

- 题库面向通用前端面试，不是某个业务项目的私有题。
- 答案偏「可口述模板」：定义 → 场景 → 方案 → 坑点。
- 数据在 `src/data/`，可继续追加题目模块后在 `src/data/index.js` 汇总。
