import './style.css';
import { categories, questions } from './data/index.js';

const LEVELS = ['全部难度', '初级', '中级', '中高级', '高级'];

const app = document.querySelector('#app');

app.innerHTML = `
  <main class="page">
    <section class="hero">
      <p class="eyebrow">Interview Bank · 2025–2026</p>
      <h1>面试题完整库</h1>
      <p class="subtitle">
        按社区与大厂近一年高频讨论整理：前端覆盖 HTML/CSS/JS、TypeScript、React/Vue/Next、工程化与系统设计；
        另含 Java 基础、集合、JVM、并发、Spring、MySQL/Redis/Kafka 与后端场景题。每题附参考答法，可检索。
      </p>
      <p class="sources">
        参考脉络：前端高频题 / React Fiber 与 RSC、Vue3&amp;Nuxt、Web Vitals(INP)；Java 侧集合与并发、JVM/GC、
        Spring Boot 事务与循环依赖、缓存三连、分布式事务与秒杀。非抄录你现有 SciPixa 业务题。
      </p>
      <div class="stat-card">
        <strong id="totalCount">0</strong>
        <span>道精选题</span>
      </div>
    </section>

    <div class="toolbar">
      <input id="searchInput" class="search" type="search" placeholder="搜索题目 / 标签 / 答案关键词" />
      <div id="filters" class="filters"></div>
      <button id="randomBtn" class="action" type="button">随机抽题</button>
    </div>

    <div id="levels" class="levels"></div>

    <div class="tip">
      答题顺序建议：一句话定义 → 场景/风险 → 方案对比 → 坑点与项目例子。系统设计题先澄清需求与指标，再拆状态、接口、性能、无障碍与降级。
    </div>

    <div class="meta">
      <div>
        <h2 id="currentCategory">全部</h2>
        <p id="categoryDesc"></p>
      </div>
    </div>

    <div id="empty" class="empty">没有匹配题目，换个关键词或分类试试。</div>
    <div id="cards" class="cards"></div>
  </main>
  <div id="toast" class="toast">已抽到一题</div>
`;

const state = {
  category: '全部',
  level: '全部难度',
  keyword: '',
};

const filtersEl = document.querySelector('#filters');
const levelsEl = document.querySelector('#levels');
const cardsEl = document.querySelector('#cards');
const searchInput = document.querySelector('#searchInput');
const totalCount = document.querySelector('#totalCount');
const currentCategory = document.querySelector('#currentCategory');
const categoryDesc = document.querySelector('#categoryDesc');
const empty = document.querySelector('#empty');
const randomBtn = document.querySelector('#randomBtn');
const toast = document.querySelector('#toast');

totalCount.textContent = String(questions.length);

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function renderFilters() {
  filtersEl.innerHTML = categories
    .map((item) => {
      const active = item.name === state.category ? ' active' : '';
      return `<button class="chip${active}" data-category="${item.name}" type="button">${item.name}</button>`;
    })
    .join('');

  levelsEl.innerHTML = LEVELS.map((level) => {
    const active = level === state.level ? ' active' : '';
    return `<button class="chip${active}" data-level="${level}" type="button">${level}</button>`;
  }).join('');
}

function matchQuestion(item) {
  const keyword = state.keyword.trim().toLowerCase();
  const inCategory = state.category === '全部' || item.category === state.category;
  const inLevel = state.level === '全部难度' || item.level === state.level;
  if (!inCategory || !inLevel) return false;
  if (!keyword) return true;
  const source = [item.title, item.answer, item.category, item.level, ...item.tags]
    .join(' ')
    .toLowerCase();
  return source.includes(keyword);
}

function renderCards() {
  const list = questions.filter(matchQuestion);
  const current = categories.find((item) => item.name === state.category) || categories[0];
  currentCategory.textContent = state.category === '全部' ? '全部' : current.name;
  categoryDesc.textContent = `${current.desc} 当前显示 ${list.length} / ${questions.length} 道。`;
  empty.style.display = list.length ? 'none' : 'block';
  cardsEl.innerHTML = list
    .map((item, index) => {
      const tags = item.tags
        .map((tag) => `<span class="badge">${escapeHtml(tag)}</span>`)
        .join('');
      return `
        <article class="question-card" id="q-${index}">
          <div class="card-head">
            <div>
              <h3 class="question-title">${escapeHtml(item.title)}</h3>
              <div class="badges">
                <span class="badge">${escapeHtml(item.category)}</span>
                ${tags}
              </div>
            </div>
            <span class="level ${escapeHtml(item.level)}">${escapeHtml(item.level)}</span>
          </div>
          <div class="answer">
            <button class="answer-toggle" type="button" aria-expanded="false">
              查看参考答案 / 追问方向
            </button>
            <div class="answer-body" hidden>${escapeHtml(item.answer)}</div>
          </div>
        </article>
      `;
    })
    .join('');
}

function render() {
  renderFilters();
  renderCards();
}

cardsEl.addEventListener('click', (event) => {
  const toggle = event.target.closest('.answer-toggle');
  if (!toggle) return;
  const body = toggle.nextElementSibling;
  if (!(body instanceof HTMLElement)) return;
  const open = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', open ? 'false' : 'true');
  body.hidden = open;
  toggle.textContent = open ? '查看参考答案 / 追问方向' : '收起参考答案';
});

filtersEl.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-category]');
  if (!button) return;
  state.category = button.dataset.category;
  render();
});

levelsEl.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-level]');
  if (!button) return;
  state.level = button.dataset.level;
  render();
});

searchInput.addEventListener('input', (event) => {
  state.keyword = event.target.value;
  renderCards();
});

randomBtn.addEventListener('click', () => {
  const pool = questions.filter((item) => {
    const inCategory = state.category === '全部' || item.category === state.category;
    const inLevel = state.level === '全部难度' || item.level === state.level;
    return inCategory && inLevel;
  });
  if (!pool.length) return;
  const random = pool[Math.floor(Math.random() * pool.length)];
  state.category = random.category;
  state.keyword = '';
  searchInput.value = '';
  render();
  const first = document.querySelector('.question-card');
  first?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  const toggle = first?.querySelector('.answer-toggle');
  if (toggle instanceof HTMLElement) toggle.click();
  toast.style.display = 'block';
  window.clearTimeout(window.__toastTimer);
  window.__toastTimer = window.setTimeout(() => {
    toast.style.display = 'none';
  }, 1400);
});

render();
