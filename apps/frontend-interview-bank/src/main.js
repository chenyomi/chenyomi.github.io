import './style.css';
import { categories, TRACKS, categoryTrack, questions } from './data/index.js';

const LEVELS = ['全部难度', '初级', '中级', '中高级', '高级'];

const trackCounts = TRACKS.reduce((acc, track) => {
  acc[track.id] = questions.filter((item) => categoryTrack(item.category) === track.id).length;
  return acc;
}, /** @type {Record<string, number>} */ ({}));

const app = document.querySelector('#app');

app.innerHTML = `
  <main class="page">
    <section class="hero">
      <p class="eyebrow">Interview Bank · 2025–2026</p>
      <h1>面试题完整库</h1>
      <p class="subtitle">
        前端与 Java 分区整理：先选方向，再按分类 / 难度 / 关键词检索。每题附口述向参考答法。
      </p>
      <p class="sources">
        前端：框架、工程化、性能、系统设计；Java：数组链表/树、集合、主键类型与索引、JVM、并发、Spring。
      </p>
      <div class="stat-card">
        <strong id="totalCount">0</strong>
        <span id="totalLabel">道精选题</span>
      </div>
    </section>

    <div class="track-bar" id="tracks" role="tablist" aria-label="题目方向"></div>

    <div class="toolbar">
      <input id="searchInput" class="search" type="search" placeholder="搜索题目 / 标签 / 答案关键词" />
      <div id="filters" class="filters"></div>
      <button id="randomBtn" class="action" type="button">随机抽题</button>
    </div>

    <div id="levels" class="levels"></div>

    <div class="tip" id="tipText"></div>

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
  track: 'frontend',
  category: '全部',
  level: '全部难度',
  keyword: '',
};

const tracksEl = document.querySelector('#tracks');
const filtersEl = document.querySelector('#filters');
const levelsEl = document.querySelector('#levels');
const cardsEl = document.querySelector('#cards');
const searchInput = document.querySelector('#searchInput');
const totalCount = document.querySelector('#totalCount');
const totalLabel = document.querySelector('#totalLabel');
const currentCategory = document.querySelector('#currentCategory');
const categoryDesc = document.querySelector('#categoryDesc');
const empty = document.querySelector('#empty');
const randomBtn = document.querySelector('#randomBtn');
const toast = document.querySelector('#toast');
const tipText = document.querySelector('#tipText');

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function trackCategories() {
  return categories.filter(
    (item) => item.track === 'all' || item.track === state.track,
  );
}

function inCurrentTrack(item) {
  return categoryTrack(item.category) === state.track;
}

function renderTracks() {
  tracksEl.innerHTML = TRACKS.map((track) => {
    const active = track.id === state.track ? ' active' : '';
    const count = trackCounts[track.id] || 0;
    return `
      <button class="track-btn${active}" data-track="${track.id}" type="button" role="tab" aria-selected="${track.id === state.track}">
        <span class="track-name">${track.name}</span>
        <span class="track-count">${count}</span>
      </button>
    `;
  }).join('');
}

function renderFilters() {
  const visible = trackCategories();
  filtersEl.innerHTML = visible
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
  if (!inCurrentTrack(item)) return false;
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
  const trackTotal = trackCounts[state.track] || 0;
  const trackMeta = TRACKS.find((item) => item.id === state.track);
  const current = trackCategories().find((item) => item.name === state.category) || trackCategories()[0];

  totalCount.textContent = String(trackTotal);
  totalLabel.textContent = state.track === 'java' ? '道 Java 题' : '道前端题';
  tipText.textContent =
    state.track === 'java'
      ? 'Java 口述建议：先给结论 → 原理/数据结构 → 场景取舍 → 坑点与排查手段。并发与 JVM 题尽量结合线上案例。'
      : '前端口述建议：一句话定义 → 场景/风险 → 方案对比 → 坑点与项目例子。系统设计先澄清需求与指标。';

  currentCategory.textContent =
    state.category === '全部' ? `${trackMeta?.name || ''} · 全部` : current.name;
  categoryDesc.textContent = `${current.desc} 当前显示 ${list.length} / ${trackTotal} 道。`;
  empty.style.display = list.length ? 'none' : 'block';
  cardsEl.innerHTML = list
    .map((item, index) => {
      const tags = item.tags
        .map((tag) => `<span class="badge">${escapeHtml(tag)}</span>`)
        .join('');
      const trackBadge = state.track === 'java' ? 'Java' : '前端';
      return `
        <article class="question-card" id="q-${index}">
          <div class="card-head">
            <div>
              <h3 class="question-title">${escapeHtml(item.title)}</h3>
              <div class="badges">
                <span class="badge track-badge">${trackBadge}</span>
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
  renderTracks();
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

tracksEl.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-track]');
  if (!button) return;
  const next = button.dataset.track;
  if (!next || next === state.track) return;
  state.track = next;
  state.category = '全部';
  state.keyword = '';
  searchInput.value = '';
  render();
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
    if (!inCurrentTrack(item)) return false;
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
