# Java 面试题完整库（2025–2026）

可检索的 Java 后端面试题库站点，按社区与大厂近一年高频讨论整理，由浅入深覆盖：

- Java 基础、集合、泛型与常用 API
- 并发、锁、线程池、JUC
- JVM：内存、GC、类加载、调优排查
- Spring / Spring Boot / Spring Cloud
- MySQL、Redis、消息队列
- 分布式、微服务、系统设计
- 设计模式、算法手写、工程实践

## 本地运行

```bash
npm install
npm run dev
```

默认开发地址：`http://127.0.0.1:3848`

在线地址（GitHub Pages）：https://chenyomi.github.io/java-interview-bank/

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

1. 顶部按分类筛选，或按难度过滤。
2. 搜索框支持题目、标签、答案关键词。
3. 点「随机抽题」在当前筛选范围内抽一题并展开参考答案。
4. 每题先自己答，再点开「查看参考答案 / 追问方向」。

## 说明

- 题库面向通用 Java 后端面试，不是某个业务项目的私有题。
- 答案偏「可口述模板」：定义 → 原理 → 场景 → 坑点。
- 数据在 `src/data/`，可继续追加题目模块后在 `src/data/index.js` 汇总。
