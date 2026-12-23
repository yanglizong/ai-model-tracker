/* =====================================================================
 * 应用逻辑 —— AI 模型观测站
 * 8 大模块：总览 / 最新发布 / 厂商图鉴 / 模型库 / 发布时间线 / 模型对比 / 价格榜 / 性能榜
 * 纯原生 JS，无任何依赖，支持 file:// 直接打开
 * ===================================================================== */

'use strict';

/* ---------- 工具函数 ---------- */

// 解析松散日期为可排序时间戳："YYYY"→年中，"YYYY-MM"→当月1日
function parseDate(str) {
  const p = String(str).split('-');
  if (p.length === 3) return new Date(+p[0], +p[1] - 1, +p[2]);
  if (p.length === 2) return new Date(+p[0], +p[1] - 1, 1);
  return new Date(+p[0], 5, 30); // 仅年份 → 排在年中
}

function fmtDate(str) {
  const p = String(str).split('-');
  if (p.length === 1) return `${p[0]} 年`;
  if (p.length === 2) return `${p[0]} 年 ${+p[1]} 月`;
  return `${p[0]}-${+p[1]}-${+p[2]}`;
}

const companyById = {};
COMPANIES.forEach(c => { companyById[c.id] = c; });
// 合并结构化定价表 → 模型 price 字段；合并技术原理库 → 模型 tech 字段
(Object.keys(PRICES || {})).forEach(id => {
  const m = MODELS.find(x => x.id === id);
  if (m) m.price = PRICES[id];
});
(Object.keys(TECH || {})).forEach(id => {
  const m = MODELS.find(x => x.id === id);
  if (m) m.tech = TECH[id];
});
// 合并基准测试库 → 模型 bench 字段
(Object.keys(BENCH || {})).forEach(id => {
  const m = MODELS.find(x => x.id === id);
  if (m) m.bench = BENCH[id];
});
// 合并评测排名库 → 模型 rank 字段
(Object.keys(RANK || {})).forEach(id => {
  const m = MODELS.find(x => x.id === id);
  if (m) m.rank = RANK[id];
});
const modelsSorted = [...MODELS].sort((a, b) => parseDate(b.date) - parseDate(a.date));
const OPEN_LABEL = { true: '开源', false: '闭源', undefined: '—' };
const CONF_LABEL = { official: '', media: '媒体', community: '待证实' };
const STATUS_LABEL = { preview: '训练中/预告', rumor: '传闻' };

function modelsOf(companyId) {
  return MODELS.filter(m => m.companyId === companyId).sort((a, b) => parseDate(a.date) - parseDate(b.date));
}

function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, ch =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

function chips(list, cls = '') {
  return (list || []).map(t => `<span class="chip ${cls}">${esc(t)}</span>`).join(' ');
}

function confidenceChip(m) {
  if (m.status && STATUS_LABEL[m.status]) return `<span class="chip chip-preview">${STATUS_LABEL[m.status]}</span>`;
  const c = CONF_LABEL[m.confidence];
  return c ? `<span class="chip chip-${m.confidence}">${c}</span>` : '';
}

function openChip(m) {
  if (m.open === true) return '<span class="chip chip-os">开源</span>';
  if (m.open === false) return '<span class="chip chip-cs">闭源</span>';
  return '<span class="chip chip-gray">开放性未明确</span>';
}

// 评测排名徽标（数据来自 js/rank.js，无数据的模型返回空串）
function rankChips(m) {
  if (!m.rank || !RANK_SOURCES) return '';
  return Object.keys(m.rank).map(srcId => {
    const def = RANK_SOURCES.find(s => s.id === srcId);
    if (!def) return '';
    const e = m.rank[srcId];
    return `<span class="rank-chip" title="${esc(def.desc)}">${esc(def.name)} ${esc(def.unit)} ${e.v}${e.note ? `<i>${esc(e.note)}</i>` : ''}</span>`;
  }).join(' ');
}

// 性能榜成绩徽标（数据来自 js/bench.js 的 BENCH，无成绩返回空串）
function benchChips(m) {
  if (!m.bench) return '';
  return Object.entries(m.bench).map(([bid, e]) => {
    const def = BENCHMARKS.find(b => b.id === bid);
    if (!def) return '';
    return `<span class="score-chip" title="${esc(def.desc)}">${esc(def.name)}：${e.v}%${e.note ? `<i style="font-style:normal;opacity:.7">（${esc(e.note)}）</i>` : ''}</span>`;
  }).join(' ');
}

function companyLogo(c, size = 38) {
  return `<div class="company-logo" style="background:${c.color}22;color:${c.color};border:1px solid ${c.color}55">${c.logo}</div>`;
}

/* ---------- 价格工具 ----------
 * 单位：每百万 tokens；人民币按 1 USD ≈ 7.2 CNY 折算后参与排序 */
const CNY_PER_USD = 7.2;

function usdValue(m, kind) {
  if (!m.price || m.price[kind] == null) return null;
  const v = m.price[kind];
  return m.price.cur === 'CNY' ? v / CNY_PER_USD : v;
}

function fmtPriceVal(m, kind) {
  if (!m.price || m.price[kind] == null) return '—';
  const v = m.price[kind];
  const sym = m.price.cur === 'CNY' ? '¥' : '$';
  return sym + (Number.isInteger(v) ? String(v) : String(+v.toFixed(3)));
}

function relName(m) {
  const c = companyById[m.companyId];
  return `<span class="rel-name">${esc(m.name)}</span>
    <div class="rel-meta">${esc(c.name)} · ${esc(c.region)} · ${fmtDate(m.date)} · ${esc(m.params)} · 上下文 ${esc(m.context)}</div>
    <div class="rel-tags">${openChip(m)} ${confidenceChip(m)} ${chips(m.tags, 'chip-gray')}</div>`;
}

/* ---------- 全局状态 ---------- */

const state = {
  view: 'overview',
  vendorId: null,
  filters: { q: '', region: 'all', company: 'all', open: 'all' },
  timelineRegion: 'all',
  latestSort: 'time',      // 最新发布：'time' 按时间顺序 | 'company' 按模型厂商
  priceMetric: 'output',   // 'output' | 'input'
  priceRegion: 'all',
  priceCompare: ['gpt-5-6', 'claude-4-5-opus', 'deepseek-v4-pro', 'kimi-k3'],  // 价格对比预选
  bench: 'swe',            // 性能榜当前选中的基准 id
  authTab: 'sms',          // 登录页当前标签：sms | pass | reg
  authCaptcha: '',         // 登录页图形验证码答案
  compare: [],          // 选中的模型 id，最多 4 个
  expanded: new Set(),  // 模型库中展开的行
};

/* ---------- 状态持久化（localStorage） ---------- */
const STORE_KEY = 'aims-state-v1';

function loadState() {
  try {
    const s = JSON.parse(localStorage.getItem(STORE_KEY) || '{}');
    if (!s || typeof s !== 'object') return;
    if (s.filters && typeof s.filters === 'object') Object.assign(state.filters, s.filters);
    const validId = id => MODELS.some(m => m.id === id);
    if (Array.isArray(s.compare)) state.compare = s.compare.filter(validId);
    if (Array.isArray(s.priceCompare)) state.priceCompare = s.priceCompare.filter(validId);
    if (Array.isArray(s.expanded)) state.expanded = new Set(s.expanded.filter(validId));
    if (s.bench && BENCHMARKS.some(b => b.id === s.bench)) state.bench = s.bench;
    if (s.priceMetric === 'input' || s.priceMetric === 'output') state.priceMetric = s.priceMetric;
    if (['all', 'us', 'cn'].includes(s.priceRegion)) state.priceRegion = s.priceRegion;
    if (['all', 'us', 'cn'].includes(s.timelineRegion)) state.timelineRegion = s.timelineRegion;
    if (['time', 'company'].includes(s.latestSort)) state.latestSort = s.latestSort;
  } catch (e) { /* 存储损坏时静默忽略，用默认状态 */ }
}

function saveState() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify({
      filters: state.filters,
      compare: state.compare,
      priceCompare: state.priceCompare,
      expanded: [...state.expanded],
      bench: state.bench,
      priceMetric: state.priceMetric,
      priceRegion: state.priceRegion,
      timelineRegion: state.timelineRegion,
      latestSort: state.latestSort,
    }));
  } catch (e) { /* 隐私模式 / 配额不足时忽略 */ }
}

/* ---------- 路由 ---------- */

const VIEWS = ['overview', 'latest', 'vendors', 'models', 'timeline', 'compare', 'pricing', 'bench', 'arch', 'login'];

function router() {
  const hash = location.hash.replace('#', '') || 'overview';
  const [view, param] = hash.split('/');
  state.view = VIEWS.includes(view) ? view : 'overview';
  state.vendorId = param || null;
  state.expanded.clear();
  render();
  document.getElementById('main').scrollTop = 0;
  window.scrollTo(0, 0);
}

function render() {
  document.querySelectorAll('.nav-item').forEach(el =>
    el.classList.toggle('active', el.dataset.view === state.view));

  const el = document.getElementById('view');
  switch (state.view) {
    case 'overview': el.innerHTML = viewOverview(); break;
    case 'latest':   el.innerHTML = viewLatest();   break;
    case 'vendors':  el.innerHTML = state.vendorId ? viewVendorDetail(state.vendorId) : viewVendors(); break;
    case 'models':   el.innerHTML = viewModels();   bindModels();  break;
    case 'timeline': el.innerHTML = viewTimeline(); bindTimeline(); break;
    case 'compare':  el.innerHTML = viewCompare();  bindCompare(); break;
    case 'pricing':  el.innerHTML = viewPricing();  bindPricing(); break;
    case 'bench':    el.innerHTML = viewBench();    bindBench();   break;
    case 'arch':     el.innerHTML = viewArch();                    break;
    case 'login':    el.innerHTML = viewLogin();    bindLogin();   break;
  }
  renderAuthBox();
  saveState();  // 状态变化后持久化（视图切换也一并保存，成本可忽略）
}

/* ============================================================
 * 模块一：总览
 * ============================================================ */
function viewOverview() {
  const cn = COMPANIES.filter(c => c.region === '国内');
  const us = COMPANIES.filter(c => c.region === '国外');
  const latest8 = modelsSorted.filter(m => m.status !== 'rumor').slice(0, 8);
  const y2026 = MODELS.filter(m => parseDate(m.date).getFullYear() === 2026).length;

  const flagship = id => {
    const c = companyById[id];
    const all = modelsOf(id);
    // 现役旗舰：排除传闻与训练中（preview）条目，避免把预告模型当旗舰
    const arr = all.filter(x => x.status !== 'rumor' && x.status !== 'preview');
    const m = arr.length ? arr[arr.length - 1] : all[0];
    return `<div class="flagship-row">
      ${companyLogo(c)}
      <div style="flex:1;min-width:0">
        <div style="font-weight:600;font-size:13.5px">${esc(m.name)}</div>
        <div style="color:var(--text-3);font-size:11.5px;margin-top:2px">${fmtDate(m.date)} · ${esc(m.context)} 上下文</div>
      </div>
      <div style="text-align:right;color:var(--text-3);font-size:11px">${esc(c.name)}</div>
    </div>`;
  };

  const cnLatest = cn.map(c => c.id).sort((a, b) => parseDate(latestModel(b).date) - parseDate(latestModel(a).date));
  const usLatest = us.map(c => c.id).sort((a, b) => parseDate(latestModel(b).date) - parseDate(latestModel(a).date));
  function latestModel(id) {
    const arr = modelsOf(id).filter(x => x.status !== 'rumor' && x.status !== 'preview');
    return arr.length ? arr[arr.length - 1] : modelsOf(id)[modelsOf(id).length - 1];
  }

  return `
  <div class="view-head">
    <div class="view-title">📡 总览</div>
    <div class="view-desc">追踪 ${COMPANIES.length} 家国内外顶尖大模型厂商、${MODELS.length} 个模型条目的发布节奏、参数规格与能力演进。</div>
  </div>

  <div class="hero">
    <h2>2026：Agent 与超级开源之年</h2>
    <p>国内阵营进入万亿参数开源竞赛（Kimi K3 2.8T、Qwen3.8-2.4T），DeepSeek V4.1-Flash 与 GLM-5.3 在长上下文与编程上快速逼近国际前沿，小米 MiMo V2.6 Pro 更创下开源权重智能指数新高；
      国外阵营 9 月集体跨入 GPT-6 代际（Astra / Sol / Luna），Claude Fable 5.1 与 Opus 5.5 同月连发、Grok 4.7 特化编程，主战场已转向 Agent 执行与安全可控。</p>
  </div>

  <div class="stat-grid">
    <div class="stat"><div class="num">${COMPANIES.length}</div><div class="lbl">追踪厂商（国外 ${us.length} / 国内 ${cn.length}）</div></div>
    <div class="stat"><div class="num">${MODELS.length}</div><div class="lbl">模型条目</div></div>
    <div class="stat"><div class="num">${y2026}</div><div class="lbl">2026 年新发布</div></div>
    <div class="stat"><div class="num">${MODELS.filter(m => m.open === true).length}</div><div class="lbl">开源 / 开放权重模型</div></div>
  </div>

  <div class="card">
    <div class="card-title">🔥 最近发布 <span style="color:var(--text-3);font-weight:400;font-size:12px">点击查看详情</span></div>
    ${latest8.map(m => `<div class="rel-item" data-model="${m.id}"><div class="rel-date">${fmtDate(m.date)}</div><div style="flex:1;min-width:0">${relName(m)}</div></div>`).join('')}
  </div>

  <div class="grid-2" style="margin-top:16px">
    <div class="card">
      <div class="card-title">国内厂商 · 现役旗舰</div>
      ${cnLatest.map(flagship).join('')}
    </div>
    <div class="card">
      <div class="card-title">国外厂商 · 现役旗舰</div>
      ${usLatest.map(flagship).join('')}
    </div>
  </div>`;
}

/* ============================================================
 * 模块二：最新发布
 * ============================================================ */
// 按模型厂商浏览时的优先顺序：指定的厂商排在最前面，其余厂商仍按最近发布时间倒序
const LATEST_VENDOR_PRIORITY = {
  '国外': ['openai', 'anthropic', 'google'],
  '国内': ['deepseek', 'moonshot', 'zhipu'],
};

function viewLatest() {
  const list = modelsSorted.filter(m => m.status !== 'rumor');
  const mode = state.latestSort === 'company' ? 'company' : 'time';

  const rowHtml = m => `
    <div class="rel-item" data-model="${m.id}">
      <div class="rel-date">${fmtDate(m.date)}</div>
      <div style="flex:1;min-width:0">${relName(m)}</div>
      <div class="rel-desc-hidden" style="max-width:340px;color:var(--text-2);font-size:12.5px;line-height:1.7">${esc(m.desc)}</div>
    </div>`;

  const companyCount = new Set(list.map(m => m.companyId)).size;

  // 国外模型始终在上，国内模型在下；每个板块内再按所选方式展示
  const regionHtml = region => {
    const regionList = list.filter(m => companyById[m.companyId].region === region);
    if (!regionList.length) return '';
    const regionCompanies = [...new Set(regionList.map(m => m.companyId))];
    const flag = region === '国外' ? '🌍' : '🇨🇳';
    let body = '';

    if (mode === 'company') {
      // 按模型厂商分组：板块内厂商按各自最新发布的时间倒序，组内同样按发布时间倒序（modelsSorted 已排好）
      const groups = {};
      regionList.forEach(m => { (groups[m.companyId] = groups[m.companyId] || []).push(m); });
      const priority = LATEST_VENDOR_PRIORITY[region] || [];
      const priorityRank = id => {
        const i = priority.indexOf(id);
        return i === -1 ? priority.length : i;
      };
      const vendors = COMPANIES.filter(c => c.region === region && groups[c.id] && groups[c.id].length)
        .sort((a, b) => {
          const ra = priorityRank(a.id), rb = priorityRank(b.id);
          if (ra !== rb) return ra - rb;
          // 未指定优先顺序的厂商，按各自最新发布时间倒序
          return parseDate(groups[b.id][0].date) - parseDate(groups[a.id][0].date);
        });

      body = vendors.map(c => {
        const ms = groups[c.id];
        return `
        <div class="card latest-vendor-group" style="--vc:${c.color}">
          <div class="latest-vendor-head">
            ${companyLogo(c, 34)}
            <div style="flex:1;min-width:0">
              <div class="latest-vendor-name">${esc(c.name)} <span class="chip chip-gray">${esc(c.region)}</span></div>
              <div class="latest-vendor-meta">${ms.length} 条发布记录 · 最新：${fmtDate(ms[0].date)}</div>
            </div>
          </div>
          <div class="latest-vendor-list">${ms.map(rowHtml).join('')}</div>
        </div>`;
      }).join('');
    } else {
      let lastMonth = '';
      body = `<div class="card">${regionList.map(m => {
        const month = String(m.date).slice(0, 7);
        const showMonth = month !== lastMonth;
        lastMonth = month;
        const [my, mm] = month.split('-');
        return `
        ${showMonth ? `<div class="stage-year" style="font-size:14px;padding:16px 0 6px">${my} 年 ${+mm} 月</div>` : ''}
        ${rowHtml(m)}`;
      }).join('')}</div>`;
    }

    return `
    <section class="latest-region" aria-label="${region}模型">
      <div class="stage-year latest-region-title">${flag} ${region}模型
        <span class="stage-note">（${regionCompanies.length} 家厂商 · ${regionList.length} 条发布记录）</span>
      </div>
      ${body}
    </section>`;
  };

  const body = regionHtml('国外') + regionHtml('国内');

  return `
  <div class="view-head">
    <div class="view-title">🔥 最新发布</div>
    <div class="view-desc">全部 ${list.length} 条发布记录，${mode === 'company'
      ? `按模型厂商分组浏览：国外模型在上、国内模型在下。厂商优先顺序：国外 OpenAI（GPT）→ Anthropic（Claude）→ Google（Gemini）；国内 DeepSeek → Kimi → GLM，其余厂商按最近发布时间倒序，组内按时间倒序（共 ${companyCount} 家）。`
      : `按时间顺序倒序浏览：国外模型在上、国内模型在下，各板块内按发布时间从新到旧。观察 ${COMPANIES.length} 家厂商的发布节奏。`}</div>
  </div>
  <div class="toolbar latest-toolbar">
    <span class="latest-sort-label">浏览方式</span>
    <div class="latest-sort-tabs" role="group" aria-label="最新发布排列方式">
      <button class="btn ${mode === 'time' ? 'primary' : ''}" data-latest-sort="time" aria-pressed="${mode === 'time'}">🕒 按时间顺序</button>
      <button class="btn ${mode === 'company' ? 'primary' : ''}" data-latest-sort="company" aria-pressed="${mode === 'company'}">🏢 按模型厂商</button>
    </div>
    <span class="result-count">共 ${list.length} 条发布记录 · ${companyCount} 家厂商</span>
  </div>
  ${body}`;
}

/* ============================================================
 * 模块三：厂商图鉴（列表 + 详情）
 * ============================================================ */
function viewVendors() {
  const regionBtn = r => `
    <button class="btn ${state.filters.region === r ? 'primary' : ''}" data-region="${r}">
      ${r === 'all' ? '全部厂商' : r === 'us' ? '国外' : '国内'}
    </button>`;

  const list = COMPANIES.filter(c =>
    state.filters.region === 'all' || c.region === (state.filters.region === 'us' ? '国外' : '国内'));

  const cards = list.map(c => {
    const ms = modelsOf(c.id);
    const latest = [...ms].reverse().find(m => m.status === 'released') || ms[ms.length - 1];
    return `
    <div class="vendor-card" style="--vc:${c.color}" data-vendor="${c.id}">
      <div class="vendor-head">
        ${companyLogo(c, 44)}
        <div>
          <div class="vendor-name">${esc(c.name)} <span class="chip chip-gray">${esc(c.region)}</span></div>
          <div class="vendor-region">${esc(c.fullName)}</div>
        </div>
      </div>
      <p class="vendor-desc">${esc(c.desc)}</p>
      <div class="vendor-stat">
        <span>收录模型 <b>${ms.length}</b> 个</span>
        <span>最新：<b>${esc(latest.name)}</b></span>
      </div>
    </div>`;
  }).join('');

  return `
  <div class="view-head">
    <div class="view-title">🏢 厂商图鉴</div>
    <div class="view-desc">${COMPANIES.length} 家厂商的档案卡。点击任意厂商，可查看它从起步到今天<b>每个阶段的模型演进史</b>。</div>
  </div>
  <div class="toolbar" style="margin-bottom:18px">
    ${regionBtn('all')}${regionBtn('us')}${regionBtn('cn')}
  </div>
  <div class="vendor-grid">${cards}</div>`;
}

function viewVendorDetail(id) {
  const c = companyById[id];
  if (!c) return viewVendors();
  const ms = modelsOf(c.id);

  // 按年份分组 = 演进阶段
  const groups = {};
  ms.forEach(m => {
    const y = String(m.date).slice(0, 4);
    (groups[y] = groups[y] || []).push(m);
  });

  const eraNote = {
    '2018': '萌芽期', '2019': '早期探索', '2020': '规模验证', '2022': '对话爆发',
    '2023': '起步冲刺', '2024': '多模态竞速', '2025': '推理革命', '2026': 'Agent 与超级开源',
  };

  const openCount = ms.filter(m => m.open === true).length;

  // 年份倒序（最新年份在最上），同年内按发布时间倒序（最新模型在最前）
  const stageHtml = Object.keys(groups).sort((a, b) => b - a).map(y => `
    <div class="stage-year">${y} 年 · ${eraNote[y] || '持续演进'}<span class="stage-note">（${groups[y].length} 个模型）</span></div>
    <div class="card">
      ${[...groups[y]].reverse().map(m => `
        <div class="rel-item" data-model="${m.id}">
          <div class="rel-date">${fmtDate(m.date)}</div>
          <div style="flex:1;min-width:0">${relName(m)}</div>
          <div style="max-width:340px;color:var(--text-2);font-size:12.5px;line-height:1.7">${esc(m.desc)}</div>
        </div>`).join('')}
    </div>`).join('');

  return `
  <a href="#vendors" class="link" style="font-size:13px">← 返回厂商图鉴</a>
  <div class="view-head" style="margin-top:14px">
    <div class="view-title">${companyLogo(c, 46)} <span>${esc(c.name)} <span class="chip chip-gray">${esc(c.region)}</span></span></div>
    <div class="view-desc">${esc(c.desc)}</div>
  </div>

  <div class="stat-grid" style="grid-template-columns:repeat(4,1fr)">
    <div class="stat"><div class="num" style="color:${c.color}">${ms.length}</div><div class="lbl">收录模型</div></div>
    <div class="stat"><div class="num">${openCount}</div><div class="lbl">开源模型</div></div>
    <div class="stat"><div class="num">${fmtDate(ms[0].date).replace(/ 年.*/, '')}</div><div class="lbl">首次发布</div></div>
    <div class="stat"><div class="num"><a class="link" href="${c.website}" target="_blank" rel="noopener">官网 ↗</a></div><div class="lbl">${esc(c.website.replace('https://', ''))}</div></div>
  </div>

  <div class="view-title" style="font-size:17px;margin-top:10px">🧬 模型演进史（从最新到早期）</div>
  ${stageHtml}`;
}

/* ============================================================
 * 模块四：模型库
 * ============================================================ */
/* ---------- 模型库行渲染（国内/国外板块共用） ---------- */
function modelRowsHtml(list) {
  return list.map(m => {
    const c = companyById[m.companyId];
    const isCmp = state.compare.includes(m.id);
    const isOpen = state.expanded.has(m.id);
    const detail = isOpen ? `
      <tr><td colspan="7" class="detail-cell"><div class="detail-inner">
        <p style="color:var(--text-2);font-size:13px;line-height:1.8">${esc(m.desc)}</p>
        ${m.tech ? `<div class="kv" style="margin-top:10px"><b>🔧 原理组成：</b>${esc(m.tech.arch)}</div>
        <div class="kv" style="margin-top:8px"><b>💡 模型特点：</b></div>
        <ul class="hl-list" style="margin-top:2px">${(m.tech.traits || []).map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
        <div class="kv" style="margin-top:8px"><b>✨ 核心优势：</b></div>
        <ul class="hl-list" style="margin-top:2px">${(m.highlights || []).map(h => `<li>${esc(h)}</li>`).join('')}</ul>
        ${(m.scores || []).length ? `<div class="score-chips">${m.scores.map(s => `<span class="score-chip">${esc(s.name)}：${esc(s.value)}</span>`).join('')}</div>` : ''}
        <div class="kv"><b>参数规模：</b>${esc(m.params)}　<b>上下文：</b>${esc(m.context)}　<b>模态：</b>${(m.modalities || []).join(' / ')}</div>
        ${m.price ? `<div class="kv"><b>API 单价：</b>${fmtPriceVal(m, 'input')} 输入 / ${fmtPriceVal(m, 'output')} 输出（每百万 tokens）${m.price.note ? `<span style="color:var(--text-3)"> · ${esc(m.price.note)}</span>` : ''}</div>` : ''}
        ${m.pricing ? `<div class="kv"><b>定价说明：</b>${esc(m.pricing)}</div>` : ''}
        <div class="kv"><b>🏆 评测排名：</b>${rankChips(m) || '<span style="color:var(--text-3)">暂无公开榜单数据</span>'}</div>
        ${m.bench ? `<div class="kv"><b>📊 性能榜：</b>${benchChips(m)}</div>` : ''}
        <div class="kv">
          <b>开放性：</b>${OPEN_LABEL[m.open === undefined ? 'undefined' : m.open]}
          ${m.source ? `　<b>来源：</b><a class="link" href="${m.source}" target="_blank" rel="noopener">官方发布 ↗</a>` : ''}
          　<button class="btn" style="padding:4px 10px;font-size:12px" data-cmp="${m.id}">${isCmp ? '✓ 移出对比' : '＋ 加入对比'}</button>
        </div>
      </div></td></tr>` : '';

    return `
    <tr class="row ${isOpen ? 'open-row' : ''}" data-expand="${m.id}">
      <td><div class="m-name">${esc(m.name)} ${confidenceChip(m)}</div>
          <div class="m-sub">${esc(c.name)} · ${esc(c.region)}</div></td>
      <td class="m-date">${fmtDate(m.date)}</td>
      <td>${esc(m.params)}</td>
      <td class="m-ctx">${esc(m.context)}</td>
      <td>${chips(m.tags, 'chip-gray')}</td>
      <td>${openChip(m)}</td>
      <td>${isCmp ? '<span class="chip chip-green">对比中</span>' : ''}</td>
    </tr>${detail}`;
  }).join('');
}

/* ============================================================
 * 模块四：模型库（国内 / 国外两大板块，各自按发布时间倒序）
 * ============================================================ */
function viewModels() {
  const f = state.filters;
  // 过滤：搜索 / 厂商 / 开放性（地区由两大板块承载）
  const match = m => {
    const c = companyById[m.companyId];
    if (f.company !== 'all' && m.companyId !== f.company) return false;
    if (f.open === 'os' && m.open !== true) return false;
    if (f.open === 'cs' && m.open !== false) return false;
    if (f.q) {
      const hay = `${m.name} ${m.desc} ${m.params} ${m.context} ${c.name} ${(m.tags || []).join(' ')} ${(m.highlights || []).join(' ')}`.toLowerCase();
      if (!hay.includes(f.q.toLowerCase())) return false;
    }
    return true;
  };
  const desc = (a, b) => parseDate(b.date) - parseDate(a.date);
  const cnList = MODELS.filter(m => companyById[m.companyId].region === '国内' && match(m)).sort(desc);
  const usList = MODELS.filter(m => companyById[m.companyId].region === '国外' && match(m)).sort(desc);

  const section = (title, flag, color, list) => {
    const latest = list[0];
    return `
    <div class="section-block" style="--sc:${color}">
      <div class="section-head">
        <div class="section-title">${flag} ${title}<span class="chip chip-gray" style="margin-left:8px">${list.length} 个模型</span></div>
        <div class="section-sub">${latest ? `最新置顶：<b>${esc(latest.name)}</b> · ${fmtDate(latest.date)}` : '暂无符合条件的模型'}</div>
      </div>
      <table class="models">
        <thead><tr>
          <th>模型</th><th>发布时间</th><th>参数规模</th><th>上下文</th><th>定位</th><th>开放性</th><th></th>
        </tr></thead>
        <tbody>${modelRowsHtml(list) || '<tr><td colspan="7" style="text-align:center;color:var(--text-3);padding:30px">没有符合条件的模型</td></tr>'}</tbody>
      </table>
    </div>`;
  };

  const companyOpts = COMPANIES.map(c =>
    `<option value="${c.id}" ${f.company === c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('');

  return `
  <div class="view-head">
    <div class="view-title">🗂️ 模型库</div>
    <div class="view-desc">全部 ${MODELS.length} 个模型，按<b>国内 / 国外</b>两大板块陈列，每个板块内按发布时间<b>倒序（最新置顶）</b>。点击行展开参数、优势、基准与评测排名；勾选加入对比。</div>
  </div>

  <div class="toolbar">
    <input type="text" id="f-q" placeholder="搜索模型名 / 特性 / 优势…" value="${esc(f.q)}">
    <select id="f-company">
      <option value="all">全部厂商</option>${companyOpts}
    </select>
    <select id="f-open">
      <option value="all" ${f.open === 'all' ? 'selected' : ''}>全部开放性</option>
      <option value="os" ${f.open === 'os' ? 'selected' : ''}>开源</option>
      <option value="cs" ${f.open === 'cs' ? 'selected' : ''}>闭源</option>
    </select>
    <span class="result-count">命中 ${cnList.length + usList.length} 个模型</span>
  </div>

  ${section('国内模型', '🇨🇳', '#22d3a7', cnList)}
  ${section('国外模型', '🇺🇸', '#5b8cff', usList)}`;
}

function bindModels() {
  const f = state.filters;
  const q = document.getElementById('f-q');
  q.addEventListener('input', () => { f.q = q.value; rerenderKeepFocus('f-q'); });
  ['f-company', 'f-open'].forEach(id => {
    document.getElementById(id).addEventListener('change', e => {
      if (id === 'f-company') f.company = e.target.value;
      if (id === 'f-open') f.open = e.target.value;
      rerenderKeepFocus(id);
    });
  });

  document.querySelectorAll('tr.row[data-expand]').forEach(tr => {
    tr.addEventListener('click', e => {
      if (e.target.closest('button') || e.target.closest('a')) return;
      const id = tr.dataset.expand;
      state.expanded.has(id) ? state.expanded.delete(id) : state.expanded.add(id);
      render();
    });
  });

  document.querySelectorAll('[data-cmp]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      toggleCompare(btn.dataset.cmp);
    });
  });
}

function rerenderKeepFocus(focusId) {
  render();
  const el = document.getElementById(focusId);
  if (el) { el.focus(); if (focusId === 'f-q') el.selectionStart = el.value.length; }
}

/* ============================================================
 * 模块五：发布时间线
 * ============================================================ */
function viewTimeline() {
  const region = state.timelineRegion;
  const list = modelsSorted.filter(m => m.status !== 'rumor')
    .filter(m => region === 'all' || companyById[m.companyId].region === (region === 'us' ? '国外' : '国内'));

  const groups = {};
  list.forEach(m => {
    const y = String(m.date).slice(0, 4);
    (groups[y] = groups[y] || []).push(m);
  });

  const html = Object.keys(groups).sort((a, b) => b - a).map(y => `
    <div class="timeline-group">
      <div class="timeline-year">${y}</div>
      ${groups[y].map(m => {
        const c = companyById[m.companyId];
        return `
        <div class="tl-item" style="--dot:${c.color}">
          <div class="tl-head">
            <span class="tl-date">${fmtDate(m.date)}</span>
            <span class="tl-name">${esc(m.name)}</span>
            ${openChip(m)} ${confidenceChip(m)}
          </div>
          <div class="tl-desc">${esc(m.desc)}</div>
          <div class="tl-desc" style="color:var(--text-3)">${esc(m.params)} · 上下文 ${esc(m.context)} · ${(m.modalities || []).join('/')} 模态</div>
        </div>`;
      }).join('')}
    </div>`).join('');

  return `
  <div class="view-head">
    <div class="view-title">📈 发布时间线</div>
    <div class="view-desc">把 ${list.length} 次发布放到同一条时间轴上：2018-2022 是 OpenAI 的独舞，2023 全员起跑，2024 卷多模态，2025 卷推理，2026 卷 Agent 与万亿开源。</div>
  </div>
  <div class="toolbar">
    <button class="btn ${region === 'all' ? 'primary' : ''}" data-tl="all">全部</button>
    <button class="btn ${region === 'us' ? 'primary' : ''}" data-tl="us">国外</button>
    <button class="btn ${region === 'cn' ? 'primary' : ''}" data-tl="cn">国内</button>
  </div>
  <div class="card" style="padding:26px">${html}</div>`;
}

function bindTimeline() {
  document.querySelectorAll('[data-tl]').forEach(btn => {
    btn.addEventListener('click', () => { state.timelineRegion = btn.dataset.tl; render(); });
  });
}

/* ============================================================
 * 模块六：模型对比
 * ============================================================ */
function toggleCompare(id) {
  const i = state.compare.indexOf(id);
  if (i >= 0) state.compare.splice(i, 1);
  else {
    if (state.compare.length >= 4) { alert('最多同时对比 4 个模型'); return; }
    state.compare.push(id);
  }
  render();
}

function viewCompare() {
  // 选择器厂商顺序：深度求索置顶，其余国内厂商在前、国外在后（组内保持原有顺序）
  const cmpRank = c => c.id === 'deepseek' ? 0 : (c.region === '国内' ? 1 : 2);
  const cmpCompanies = [...COMPANIES].sort((a, b) => cmpRank(a) - cmpRank(b));
  const pickerHtml = `
  <div class="card">
    <div class="card-title">选择要对比的模型 <span style="color:var(--text-3);font-weight:400;font-size:12px">最多 4 个 · 当前已选 ${state.compare.length} / 4 · 国内厂商在前</span></div>
    <div class="picker-grid">${cmpCompanies.map(c => `
      <div class="picker-company">
        <h4>${companyLogo(c, 26)} ${esc(c.name)}</h4>
        ${modelsOf(c.id).slice().reverse().map(m => `
          <label class="picker-model">
            <input type="checkbox" data-cmp="${m.id}" ${state.compare.includes(m.id) ? 'checked' : ''}>
            <span class="pk-name">${esc(m.name)}</span>
            <span class="pk-date">${fmtDate(m.date)}</span>
          </label>`).join('')}
      </div>`).join('')}
    </div>
  </div>`;

  if (state.compare.length < 2) {
    return `
    <div class="view-head">
      <div class="view-title">⚖️ 模型对比</div>
      <div class="view-desc">从下方勾选 2~4 个模型（也可在「模型库」中点击行的"加入对比"），横向比较它们的发布时间、参数、上下文与核心优势。${state.compare.length === 1 ? '已选 1 个，再勾选 1 个即可开始对比。' : ''}</div>
    </div>
    ${pickerHtml}`;
  }

  const ms = state.compare.map(id => MODELS.find(m => m.id === id));
  const row = (label, fn) => `<tr><td class="attr">${label}</td>${ms.map(fn).join('')}</tr>`;

  const table = `
  <table class="cmp">
    <tr>
      <th class="cmp-head" style="width:110px"></th>
      ${ms.map(m => {
        const c = companyById[m.companyId];
        return `<th class="cmp-head">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
            <span style="color:${c.color}">${esc(m.name)} ${confidenceChip(m)}</span>
            <span class="cmp-remove" data-cmp-remove="${m.id}">移除 ✕</span>
          </div>
        </th>`;
      }).join('')}
    </tr>
    ${row('厂商', m => { const c = companyById[m.companyId]; return `<td>${esc(c.fullName)}</td>`; })}
    ${row('发布时间', m => `<td class="m-date">${fmtDate(m.date)}</td>`)}
    ${row('参数规模', m => `<td>${esc(m.params)}</td>`)}
    ${row('上下文窗口', m => `<td class="m-ctx">${esc(m.context)}</td>`)}
    ${row('支持模态', m => `<td>${(m.modalities || []).join(' / ')}</td>`)}
    ${row('开放性', m => `<td>${openChip(m)}</td>`)}
    ${row('定位标签', m => `<td>${chips(m.tags, 'chip-gray') || '—'}</td>`)}
    ${row('简介', m => `<td style="color:var(--text-2);line-height:1.7">${esc(m.desc)}</td>`)}
    ${row('原理组成', m => `<td style="color:var(--text-2);line-height:1.7">${m.tech ? esc(m.tech.arch) : '—'}</td>`)}
    ${row('模型特点', m => `<td><ul class="hl-list" style="margin:0">${((m.tech && m.tech.traits) || []).map(t => `<li>${esc(t)}</li>`).join('')}</ul></td>`)}
    ${row('核心优势', m => `<td><ul class="hl-list" style="margin:0">${(m.highlights || []).map(h => `<li>${esc(h)}</li>`).join('')}</ul></td>`)}
    ${row('基准成绩', m => `<td>${(m.scores || []).map(s => `<span class="score-chip" style="display:inline-block;margin:2px 4px 2px 0">${esc(s.name)}：${esc(s.value)}</span>`).join('') || '—'}</td>`)}
    ${row('性能榜', m => `<td>${benchChips(m) || '—'}</td>`)}
    ${row('评测排名', m => `<td>${rankChips(m) || '—'}</td>`)}
    ${row('API 单价', m => `<td class="m-ctx">${m.price ? `${fmtPriceVal(m, 'input')} 输入 / ${fmtPriceVal(m, 'output')} 输出 · 每百万` : '—'}</td>`)}
    ${row('API 定价', m => `<td>${esc(m.pricing) || '—'}</td>`)}
  </table>`;

  return `
  <div class="view-head">
    <div class="view-title">⚖️ 模型对比</div>
    <div class="view-desc">正在对比 ${ms.length} 个模型。继续在下方勾选/取消可实时调整。</div>
  </div>
  <div class="card" style="overflow-x:auto">${table}</div>
  <div style="margin-top:14px"><button class="btn" id="btn-cmp-clear">🗑️ 清空对比</button></div>
  <div style="margin-top:18px">${pickerHtml}</div>`;
}

function bindCompare() {
  document.querySelectorAll('[data-cmp]').forEach(cb => {
    cb.addEventListener('change', () => toggleCompare(cb.dataset.cmp));
  });
  document.querySelectorAll('[data-cmp-remove]').forEach(btn => {
    btn.addEventListener('click', () => toggleCompare(btn.dataset.cmpRemove));
  });
  const clear = document.getElementById('btn-cmp-clear');
  if (clear) clear.addEventListener('click', () => { state.compare = []; render(); });
}

/* ---------- 价格对比（并排双条形图） ---------- */
function togglePriceCompare(id) {
  const i = state.priceCompare.indexOf(id);
  if (i >= 0) state.priceCompare.splice(i, 1);
  else {
    if (state.priceCompare.length >= 4) { alert('最多同时对比 4 个模型'); return; }
    state.priceCompare.push(id);
  }
  render();
}

function priceCompareHtml() {
  const ms = state.priceCompare.map(id => MODELS.find(m => m.id === id)).filter(m => m && m.price);
  if (ms.length === 0) {
    return `<div class="card" style="margin-top:16px">
      <div class="card-title">⚖️ 价格对比</div>
      <p style="color:var(--text-3);font-size:13px">在下方排名表中勾选 2~4 个模型，即可并排对比它们的输入/输出单价。</p>
    </div>`;
  }

  // 统一比例尺：取所有选中模型输入/输出折合美元的最大值
  const vals = ms.flatMap(m => [usdValue(m, 'input'), usdValue(m, 'output')]).filter(v => v != null);
  const maxV = vals.length ? Math.max(...vals) : 1;

  const barRow = (m, kind, label, color) => {
    const v = usdValue(m, kind);
    const w = v != null && maxV ? (v / maxV) * 100 : 0;
    return `
    <div style="display:flex;align-items:center;gap:8px;margin-top:5px">
      <span style="width:40px;flex-shrink:0;color:var(--text-3);font-size:11px">${label}</span>
      <div style="flex:1;background:var(--bg-soft);border-radius:5px;height:16px;overflow:hidden">
        <div style="height:100%;width:${w}%;border-radius:5px;background:linear-gradient(90deg,${color},${color}99);min-width:${v != null ? '2px' : '0'}"></div>
      </div>
      <span class="m-ctx" style="width:150px;text-align:right;flex-shrink:0">${fmtPriceVal(m, kind)}${v != null ? ` <span style="color:var(--text-3);font-size:10.5px">≈$${v < 0.1 ? v.toFixed(3) : v.toFixed(2)}</span>` : '<span style="color:var(--text-3);font-size:10.5px">未公开</span>'}</span>
    </div>`;
  };

  const cmpRows = ms.map(m => {
    const c = companyById[m.companyId];
    return `
    <div style="padding:14px 0;border-bottom:1px dashed var(--border-soft)">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <div style="font-weight:600;font-size:13.5px"><span style="display:inline-block;width:9px;height:9px;border-radius:3px;background:${c.color};margin-right:7px"></span>${esc(m.name)}</div>
        <span class="cmp-remove" data-pcmp-remove="${m.id}">移除 ✕</span>
      </div>
      ${barRow(m, 'input', '输入', '#5b8cff')}
      ${barRow(m, 'output', '输出', '#22d3a7')}
      ${m.price.note ? `<div style="color:var(--text-3);font-size:11px;margin-top:6px">ℹ️ ${esc(m.price.note)}</div>` : ''}
    </div>`;
  }).join('');

  return `
  <div class="card" style="margin-top:16px">
    <div class="card-title">⚖️ 价格对比
      <span style="display:flex;gap:12px;font-weight:400;font-size:11.5px;color:var(--text-3);margin-left:6px">
        <span><span style="display:inline-block;width:9px;height:9px;border-radius:3px;background:#5b8cff;margin-right:4px"></span>输入价</span>
        <span><span style="display:inline-block;width:9px;height:9px;border-radius:3px;background:#22d3a7;margin-right:4px"></span>输出价</span>
      </span>
      <button class="btn" id="btn-pcmp-clear" style="margin-left:auto;padding:3px 10px;font-size:11.5px">清空</button>
    </div>
    <div style="color:var(--text-3);font-size:11.5px;margin-bottom:4px">正在对比 ${ms.length} 个模型 · 每百万 tokens · 统一比例尺（折合美元）· 继续在下方表格勾选可增删（最多 4 个）</div>
    ${cmpRows}
  </div>`;
}

/* ============================================================
 * 模块七：价格榜
 * ============================================================ */
function viewPricing() {
  const metric = state.priceMetric, region = state.priceRegion;
  const metricName = metric === 'output' ? '输出价' : '输入价';

  const priced = MODELS.filter(m => m.price && usdValue(m, metric) != null)
    .filter(m => region === 'all' || companyById[m.companyId].region === (region === 'us' ? '国外' : '国内'))
    .sort((a, b) => usdValue(b, metric) - usdValue(a, metric));
  const maxV = priced.length ? usdValue(priced[0], metric) : 0;

  // 统计（输出价口径，不受筛选影响）
  const allOut = MODELS.filter(m => m.price && usdValue(m, 'output') != null)
    .map(m => ({ m, v: usdValue(m, 'output') })).sort((a, b) => a.v - b.v);
  const cheapest = allOut[0], dearest = allOut[allOut.length - 1];
  const median = allOut.length ? allOut[Math.floor(allOut.length / 2)].v : 0;
  const openFree = MODELS.filter(m => m.open === true && !m.price).length;

  const rows = priced.map((m, i) => {
    const c = companyById[m.companyId];
    const v = usdValue(m, metric);
    const w = maxV ? Math.sqrt(v / maxV) * 100 : 0;
    const inCmp = state.priceCompare.includes(m.id);
    return `
    <tr class="row" data-model="${m.id}" title="点击查看模型详情">
      <td style="color:var(--text-3);font-family:var(--mono);font-size:12px">${i + 1}</td>
      <td><div class="m-name">${esc(m.name)}</div>
          <div class="m-sub">${esc(c.name)} · ${esc(c.region)}</div></td>
      <td class="m-date">${fmtDate(m.date)}</td>
      <td class="m-ctx">${fmtPriceVal(m, 'input')}</td>
      <td class="m-ctx">${fmtPriceVal(m, 'output')}</td>
      <td style="min-width:170px">
        <div style="background:var(--bg-soft);border-radius:5px;height:12px;overflow:hidden">
          <div style="height:100%;width:${w}%;border-radius:5px;background:linear-gradient(90deg,${c.color},${c.color}88)"></div>
        </div>
        <div style="color:var(--text-3);font-size:10.5px;margin-top:3px;font-family:var(--mono)">≈ $${v < 0.1 ? v.toFixed(3) : v.toFixed(2)} / 百万 tokens</div>
      </td>
      <td style="text-align:center" title="加入/移出价格对比">
        <input type="checkbox" data-pcmp="${m.id}" ${inCmp ? 'checked' : ''} style="accent-color:var(--accent-2);cursor:pointer">
      </td>
    </tr>`;
  }).join('');

  return `
  <div class="view-head">
    <div class="view-title">💰 价格榜</div>
    <div class="view-desc">${priced.length} 个有公开 API 定价的模型，按${metricName}从高到低排名。单位为<b>每百万 tokens</b>（官方标准档）；人民币价格按 1 美元 ≈ 7.2 元折算参与排序。</div>
  </div>

  <div class="stat-grid">
    <div class="stat"><div class="num">${MODELS.filter(m => m.price).length}</div><div class="lbl">已收录官方定价模型</div></div>
    <div class="stat"><div class="num" style="font-size:20px;padding-top:6px">${fmtPriceVal(dearest.m, 'output')}</div><div class="lbl">输出价最高 · ${esc(dearest.m.name)}</div></div>
    <div class="stat"><div class="num" style="font-size:20px;padding-top:6px">${fmtPriceVal(cheapest.m, 'output')}</div><div class="lbl">输出价最低 · ${esc(cheapest.m.name)}</div></div>
    <div class="stat"><div class="num" style="font-size:20px;padding-top:6px">$${median.toFixed(2)}</div><div class="lbl">输出价中位数（折合美元）</div></div>
  </div>

  ${priceCompareHtml()}

  <div class="toolbar" style="margin-top:16px">
    <span style="color:var(--text-3);font-size:12px">排序维度</span>
    <button class="btn ${metric === 'output' ? 'primary' : ''}" data-pm="output">输出价</button>
    <button class="btn ${metric === 'input' ? 'primary' : ''}" data-pm="input">输入价</button>
    <span style="width:1px;height:20px;background:var(--border)"></span>
    <button class="btn ${region === 'all' ? 'primary' : ''}" data-pr="all">全部</button>
    <button class="btn ${region === 'us' ? 'primary' : ''}" data-pr="us">国外</button>
    <button class="btn ${region === 'cn' ? 'primary' : ''}" data-pr="cn">国内</button>
    <span class="result-count">条形图按平方根比例绘制 · 点击行查看详情</span>
  </div>

  <table class="models">
    <thead><tr>
      <th style="width:36px">#</th><th>模型</th><th>发布时间</th><th>输入价</th><th>输出价</th><th>相对水平（${metricName}）</th><th style="width:44px;text-align:center">对比</th>
    </tr></thead>
    <tbody>${rows || '<tr><td colspan="6" style="text-align:center;color:var(--text-3);padding:30px">暂无数据</td></tr>'}</tbody>
  </table>

  <div class="card" style="margin-top:16px">
    <div class="card-title">📌 定价说明</div>
    <ul class="hl-list" style="margin-top:0">
      <li>价格为各厂商<b>官方标准档 API 报价</b>（每百万 tokens）；缓存命中价、批量折扣、超长上下文阶梯价未计入。</li>
      <li>多档位家族按旗舰档收录（如 GPT-5.6 按 Sol $5/$30），变体价格见模型详情。</li>
      <li>另有 ${openFree} 个开源权重模型（Llama、Qwen 开源版、Kimi K2/K3、GLM 等）可<b>免费自部署</b>，未列入本榜；其托管 API 价格因平台而异。</li>
      <li>价格随厂商调价频繁变动（如 DeepSeek V4-Pro 已永久降价 75%），商用请以官方定价页为准。</li>
    </ul>
  </div>`;
}

function bindPricing() {
  document.querySelectorAll('[data-pm]').forEach(btn => {
    btn.addEventListener('click', () => { state.priceMetric = btn.dataset.pm; render(); });
  });
  document.querySelectorAll('[data-pr]').forEach(btn => {
    btn.addEventListener('click', () => { state.priceRegion = btn.dataset.pr; render(); });
  });
  document.querySelectorAll('tr.row[data-model]').forEach(tr => {
    tr.addEventListener('click', () => openModelModal(tr.dataset.model));
  });
  document.querySelectorAll('input[data-pcmp]').forEach(cb => {
    cb.addEventListener('click', e => e.stopPropagation());
    cb.addEventListener('change', () => togglePriceCompare(cb.dataset.pcmp));
  });
  document.querySelectorAll('[data-pcmp-remove]').forEach(btn => {
    btn.addEventListener('click', () => togglePriceCompare(btn.dataset.pcmpRemove));
  });
  const clear = document.getElementById('btn-pcmp-clear');
  if (clear) clear.addEventListener('click', () => { state.priceCompare = []; render(); });
}

/* ============================================================
 * 模块八：性能榜（各基准排行榜 + 多基准矩阵）
 * ============================================================ */
function benchEntries(benchId) {
  return MODELS
    .filter(m => m.bench && m.bench[benchId])
    .map(m => ({ m, e: m.bench[benchId] }))
    .sort((a, b) => b.e.v - a.e.v);
}

/* ---------- TOP 性能分数对比 ----------
 * 每个基准取分数最高的前 3 名模型，用统一比例尺的条形图并排对比；
 * 另统计各基准第一名（冠军）分布，观察国内外与厂商的领先格局。 */
function benchTopCompareHtml(curBenchId) {
  const N = 3;
  const topOf = benchId => benchEntries(benchId).slice(0, N);

  // 各基准冠军统计（第一名并列为同分时各计一次）
  const champCount = {};
  BENCHMARKS.forEach(b => {
    const top = topOf(b.id);
    if (!top.length) return;
    const bestV = top[0].e.v;
    top.filter(x => x.e.v === bestV).forEach(({ m }) => {
      champCount[m.companyId] = (champCount[m.companyId] || 0) + 1;
    });
  });
  const champs = Object.keys(champCount)
    .map(id => ({ c: companyById[id], n: champCount[id] }))
    .sort((a, b) => b.n - a.n);

  const cardFor = benchId => {
    const def = BENCHMARKS.find(b => b.id === benchId);
    const top = topOf(benchId);
    if (!top.length) return '';
    const bestV = top[0].e.v;
    const rows = top.map(({ m, e }, i) => {
      const c = companyById[m.companyId];
      const w = bestV ? (e.v / bestV) * 100 : 0;
      return `
      <div class="rel-item" data-model="${m.id}" style="padding:6px 0" title="点击查看模型详情">
        <span style="width:18px;text-align:center;flex-shrink:0">${['🥇', '🥈', '🥉'][i]}</span>
        <div style="flex:1;min-width:0">
          <div style="display:flex;justify-content:space-between;gap:8px">
            <span style="font-weight:600;font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(m.name)}</span>
            <span class="m-ctx" style="color:${c.color};font-weight:700;flex-shrink:0">${e.v}%</span>
          </div>
          <div style="background:var(--bg-soft);border-radius:4px;height:8px;overflow:hidden;margin-top:4px">
            <div style="height:100%;width:${w}%;border-radius:4px;background:linear-gradient(90deg,${c.color},${c.color}88)"></div>
          </div>
        </div>
      </div>`;
    }).join('');
    const active = benchId === curBenchId;
    return `
    <div class="top-card ${active ? 'top-card-active' : ''}" data-bench="${benchId}" style="--tc:${def.color || 'var(--accent)'};cursor:pointer" title="点击切换到 ${esc(def.name)} 排行榜">
      <div style="display:flex;justify-content:space-between;align-items:baseline;gap:6px">
        <div style="font-weight:700;font-size:13px">${esc(def.name)}</div>
        <span class="chip chip-gray" style="flex-shrink:0">${esc(def.cat)}</span>
      </div>
      <div style="color:var(--text-3);font-size:11px;margin:3px 0 6px">${esc(def.desc)}</div>
      ${rows}
    </div>`;
  };

  return `
  <div class="card" style="margin-bottom:16px">
    <div class="card-title">🥇 TOP 性能分数对比 <span style="color:var(--text-3);font-weight:400;font-size:12px">各基准前三名 · 统一比例尺（以各基准最高分为 100%）· 点击卡片下钻单基准排行榜</span></div>
    <div class="top-grid">${BENCHMARKS.map(b => cardFor(b.id)).join('')}</div>
  </div>
  ${champs.length ? `
  <div class="card" style="margin-bottom:16px">
    <div class="card-title">👑 冠军数统计 <span style="color:var(--text-3);font-weight:400;font-size:12px">各基准第一名的厂商分布（共 ${BENCHMARKS.filter(b => topOf(b.id).length).length} 个基准）</span></div>
    <div style="display:flex;flex-wrap:wrap;gap:10px">
      ${champs.map(({ c, n }) => `
      <div style="display:flex;align-items:center;gap:8px;padding:8px 14px;border:1px solid ${c.color}44;border-radius:10px;background:${c.color}11">
        ${companyLogo(c, 26)}
        <div>
          <div style="font-weight:600;font-size:12.5px">${esc(c.name)}</div>
          <div style="color:var(--text-3);font-size:11px">领跑 <b style="color:${c.color}">${n}</b> 个基准</div>
        </div>
      </div>`).join('')}
    </div>
  </div>` : ''}`;
}

function viewBench() {
  const cur = state.bench;
  const curDef = BENCHMARKS.find(b => b.id === cur) || BENCHMARKS[0];
  const list = benchEntries(cur);
  const topV = list.length ? list[0].e.v : 0;

  const tabs = BENCHMARKS.map(b => {
    const n = benchEntries(b.id).length;
    return `<button class="btn ${cur === b.id ? 'primary' : ''}" data-bench="${b.id}" ${n === 0 ? 'disabled' : ''} title="${esc(b.desc)}">
      ${esc(b.name)} <span style="opacity:.65;font-size:11px">${n}</span>
    </button>`;
  }).join('');

  const rows = list.map(({ m, e }, i) => {
    const c = companyById[m.companyId];
    const w = topV ? (e.v / topV) * 100 : 0;
    const medal = ['🥇', '🥈', '🥉'][i] || `<span style="color:var(--text-3);font-family:var(--mono);font-size:12px">${i + 1}</span>`;
    return `
    <tr class="row" data-model="${m.id}" title="点击查看模型详情">
      <td style="width:44px;text-align:center">${medal}</td>
      <td><div class="m-name">${esc(m.name)}</div>
          <div class="m-sub">${esc(c.name)} · ${esc(c.region)}</div></td>
      <td class="m-date">${fmtDate(m.date)}</td>
      <td style="min-width:200px">
        <div style="background:var(--bg-soft);border-radius:5px;height:14px;overflow:hidden">
          <div style="height:100%;width:${w}%;border-radius:5px;background:linear-gradient(90deg,${c.color},${c.color}88)"></div>
        </div>
        ${e.note ? `<div style="color:var(--text-3);font-size:10.5px;margin-top:3px">口径：${esc(e.note)}</div>` : ''}
      </td>
      <td class="m-ctx" style="font-weight:700;font-size:15px;color:${c.color}">${e.v}%</td>
    </tr>`;
  }).join('');

  /* 多基准矩阵：行 = 有任意成绩的模型。
   * 排序口径：先比收录基准数（覆盖度），再比各基准归一化（相对 100%）的平均分 ——
   * 避免把不同量纲的基准原始分直接相加（如 AIME 100 与 Terminal-Bench 28.3）。 */
  const benchModels = MODELS.filter(m => m.bench).sort((a, b) => {
    const key = m => {
      const entries = Object.values(m.bench);
      const cov = entries.length;
      const normAvg = entries.reduce((s, e) => s + Math.min(1, e.v / 100), 0) / cov;
      return { cov, normAvg };
    };
    const ka = key(a), kb = key(b);
    return (kb.cov - ka.cov) || (kb.normAvg - ka.normAvg);
  });
  const matrix = benchModels.map(m => {
    const c = companyById[m.companyId];
    const cells = BENCHMARKS.map(b => {
      const e = m.bench[b.id];
      if (!e) return '<td class="m-ctx" style="color:var(--text-3)">—</td>';
      const rel = Math.min(1, e.v / 100);
      return `<td class="m-ctx" style="background:${c.color}${Math.round(rel * 40 + 8).toString(16).padStart(2, '0')};color:#fff;font-weight:${rel > .7 ? 700 : 400}">${e.v}${e.note ? '<span style="opacity:.6;font-size:9.5px">*</span>' : ''}</td>`;
    }).join('');
    return `<tr class="row" data-model="${m.id}" title="点击查看模型详情">
      <td><div class="m-name" style="font-size:13px">${esc(m.name)}</div>
          <div class="m-sub">${esc(c.name)}</div></td>${cells}</tr>`;
  }).join('');

  return `
  <div class="view-head">
    <div class="view-title">🏆 性能榜</div>
    <div class="view-desc">各基准测试的模型成绩排行榜。数据来自厂商官方技术报告与公开报道（2026-12 整理）；不同模型评测口径可能不同（cons@64 / Heavy / Pro 等），已在条目下标注，跨模型对比请留意口径差异。</div>
  </div>

  <div class="toolbar" style="flex-wrap:wrap">
    ${tabs}
  </div>

  ${benchTopCompareHtml(cur)}

  <div class="card" style="padding:14px 20px;margin-bottom:16px">
    <div class="card-title">${esc(curDef.name)} <span class="chip chip-gray">${esc(curDef.cat)}</span>
      <span style="color:var(--text-3);font-weight:400;font-size:12px">${esc(curDef.desc)}</span>
    </div>
  </div>

  <table class="models">
    <thead><tr>
      <th>排名</th><th>模型</th><th>发布时间</th><th>成绩分布</th><th>得分</th>
    </tr></thead>
    <tbody>${rows || '<tr><td colspan="5" style="text-align:center;color:var(--text-3);padding:30px">暂无该基准的收录成绩</td></tr>'}</tbody>
  </table>

  <div class="card" style="margin-top:16px;overflow-x:auto">
    <div class="card-title">📊 多基准矩阵 · 全部收录成绩一览 <span style="color:var(--text-3);font-weight:400;font-size:12px">颜色越深得分越高（相对 100%），* 表示有口径备注</span></div>
    <table class="models" style="border:none">
      <thead><tr><th>模型</th>${BENCHMARKS.map(b => `<th style="white-space:nowrap">${esc(b.name)}</th>`).join('')}</tr></thead>
      <tbody>${matrix}</tbody>
    </table>
  </div>

  <div class="card" style="margin-top:16px">
    <div class="card-title">📌 口径说明</div>
    <ul class="hl-list" style="margin-top:0">
      <li>成绩均为厂商官方技术报告或权威媒体披露值；<b>未披露的成绩一律留空（—），不做估算</b>。</li>
      <li>同一基准不同代际（如 AIME 2024 / 2025、ARC-AGI / AGI-2）在口径备注中标注，严格对比请以同口径为准。</li>
      <li>SWE-bench Verified 为真实软件工程修复率；AIME 为数学竞赛；HLE / GPQA / MMLU 分别衡量极难综合题、科学推理与通识知识。</li>
      <li>2026 年新增基准（Terminal-Bench、DeepSWE、Z.ai Code Bench）样本较少，主要用于观察趋势。</li>
    </ul>
  </div>`;
}

function bindBench() {
  document.querySelectorAll('button[data-bench]').forEach(btn => {
    btn.addEventListener('click', () => { state.bench = btn.dataset.bench; render(); });
  });
  // TOP 对比卡片：点击卡片空白处下钻单基准排行榜（行内点击查看模型详情，见下方委托）
  document.querySelectorAll('.top-card[data-bench]').forEach(card => {
    card.addEventListener('click', e => {
      if (e.target.closest('[data-model]') || e.target.closest('a')) return;
      state.bench = card.dataset.bench;
      render();
      document.getElementById('main').scrollTop = 0;
    });
  });
  document.querySelectorAll('tr.row[data-model]').forEach(tr => {
    tr.addEventListener('click', () => openModelModal(tr.dataset.model));
  });
}

/* ============================================================
 * 模块九：登录 / 注册（纯前端演示，无真实短信与后端）
 * ============================================================
 * 账号保存在浏览器 localStorage（aims-accounts-v1），会话保存在
 * aims-session-v1。短信验证码与图形验证码均为本地模拟：
 * 真实上线时把 checkSmsCode / 图形校验 / 账号比对替换为后端接口即可。
 * ============================================================ */
const AUTH_KEYS = { accounts: 'aims-accounts-v1', session: 'aims-session-v1' };
const PHONE_RE = /^1[3-9]\d{9}$/;

function getAccounts() {
  try { return JSON.parse(localStorage.getItem(AUTH_KEYS.accounts) || '[]'); } catch (e) { return []; }
}
function saveAccounts(list) {
  try { localStorage.setItem(AUTH_KEYS.accounts, JSON.stringify(list)); } catch (e) { /* 隐私模式忽略 */ }
}
function getSession() {
  try { return JSON.parse(localStorage.getItem(AUTH_KEYS.session) || 'null'); } catch (e) { return null; }
}
function setSession(s) {
  try {
    if (s) localStorage.setItem(AUTH_KEYS.session, JSON.stringify(s));
    else localStorage.removeItem(AUTH_KEYS.session);
  } catch (e) { /* 忽略 */ }
}
function maskPhone(p) { return p ? p.slice(0, 3) + '****' + p.slice(7) : ''; }

// 演示用短信验证码状态（仅内存，10 分钟有效，60 秒重发）
const smsState = { phone: '', code: '', expireAt: 0, timer: null, left: 0 };

function newCaptcha() {
  const chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  return Array.from({ length: 4 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
}

function drawCaptcha(code) {
  const cv = document.getElementById('a-captcha');
  if (!cv) return;
  const ctx = cv.getContext('2d');
  const W = cv.width, H = cv.height;
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = '#eef2ff';
  ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 5; i++) {
    ctx.strokeStyle = `rgba(91,140,255,${0.15 + Math.random() * 0.25})`;
    ctx.beginPath();
    ctx.moveTo(Math.random() * W, Math.random() * H);
    ctx.lineTo(Math.random() * W, Math.random() * H);
    ctx.stroke();
  }
  code.split('').forEach((ch, i) => {
    ctx.save();
    ctx.font = `bold ${20 + Math.random() * 6}px monospace`;
    ctx.fillStyle = ['#3b5bdb', '#0ca678', '#e8590c', '#7048e8'][i % 4];
    ctx.translate(16 + i * 22, H / 2 + (Math.random() * 8 - 4));
    ctx.rotate((Math.random() - 0.5) * 0.5);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(ch, 0, 0);
    ctx.restore();
  });
}

function authMsg(text, ok) {
  const el = document.getElementById('a-msg');
  if (el) { el.textContent = text; el.className = 'auth-msg ' + (ok ? 'ok' : 'err'); }
}

function smsCodeValid(phone, code) {
  return !!smsState.code && smsState.phone === phone
    && smsState.code === String(code).trim()
    && Date.now() <= smsState.expireAt;
}

function startSmsCountdown(btn) {
  smsState.left = 60;
  btn.disabled = true;
  clearInterval(smsState.timer);
  const tick = () => {
    if (smsState.left <= 0) {
      btn.disabled = false;
      btn.textContent = '发送验证码';
      clearInterval(smsState.timer);
      return;
    }
    btn.textContent = `${smsState.left}s 后重发`;
    smsState.left--;
  };
  tick();
  smsState.timer = setInterval(tick, 1000);
}

function sendSmsCode(phone) {
  if (!PHONE_RE.test(phone)) { authMsg('请输入正确的 11 位手机号'); return false; }
  smsState.phone = phone;
  smsState.code = String(Math.floor(100000 + Math.random() * 900000));
  smsState.expireAt = Date.now() + 10 * 60 * 1000;
  const tip = document.getElementById('a-sms-tip');
  if (tip) tip.innerHTML = `📱 模拟短信已发送至 ${esc(maskPhone(phone))}：您的验证码是 <b>${smsState.code}</b>（演示环境，10 分钟内有效）`;
  return true;
}

function doLogin(account) {
  setSession({ phone: account.phone, nick: account.nick, loginAt: Date.now() });
  authMsg(`登录成功，欢迎 ${account.nick}`, true);
  setTimeout(() => { location.hash = '#overview'; }, 400);
}

function viewLogin() {
  if (!state.authCaptcha) state.authCaptcha = newCaptcha();
  const tab = state.authTab;
  const tabBtn = (id, label) =>
    `<button type="button" class="auth-tab ${tab === id ? 'active' : ''}" data-atab="${id}">${label}</button>`;
  const smsRow = (inId, btnId) => `
    <div class="auth-row">
      <label class="auth-field"><span>短信验证码</span><input type="text" id="${inId}" placeholder="6 位验证码" maxlength="6" inputmode="numeric"></label>
      <button type="button" class="btn code-btn" id="${btnId}">发送验证码</button>
    </div>`;
  const tip = `<div class="sms-tip" id="a-sms-tip" hidden></div>`;

  const forms = {
    sms: `
      <form id="a-form-sms" novalidate>
        <label class="auth-field"><span>手机号</span><input type="tel" id="a-phone-sms" placeholder="11 位手机号" maxlength="11" autocomplete="tel"></label>
        ${smsRow('a-code-sms', 'a-send-sms')}
        ${tip}
        <button type="submit" class="btn primary auth-btn">登 录</button>
      </form>`,
    pass: `
      <form id="a-form-pass" novalidate>
        <label class="auth-field"><span>手机号</span><input type="tel" id="a-phone-pass" placeholder="11 位手机号" maxlength="11" autocomplete="tel"></label>
        <label class="auth-field"><span>密码</span><input type="password" id="a-pass-pass" placeholder="登录密码（注册时设置，至少 6 位）" autocomplete="current-password"></label>
        <div class="auth-row">
          <label class="auth-field"><span>图形验证码</span><input type="text" id="a-cap-pass" placeholder="右侧字符，不区分大小写" maxlength="4" autocomplete="off"></label>
          <canvas id="a-captcha" class="captcha" width="96" height="38" title="看不清？点击刷新"></canvas>
        </div>
        <button type="submit" class="btn primary auth-btn">登 录</button>
      </form>`,
    reg: `
      <form id="a-form-reg" novalidate>
        <label class="auth-field"><span>手机号</span><input type="tel" id="a-phone-reg" placeholder="11 位手机号" maxlength="11" autocomplete="tel"></label>
        ${smsRow('a-code-reg', 'a-send-reg')}
        ${tip}
        <label class="auth-field"><span>设置密码（至少 6 位）</span><input type="password" id="a-pass-reg" placeholder="6~20 位密码" maxlength="20" autocomplete="new-password"></label>
        <label class="auth-field"><span>昵称（选填）</span><input type="text" id="a-nick-reg" placeholder="默认显示手机尾号" maxlength="16"></label>
        <button type="submit" class="btn primary auth-btn">注册并登录</button>
      </form>`,
  };

  return `
  <div class="auth-wrap">
    <div class="view-head" style="margin-bottom:0">
      <div class="view-title">🔐 登录 / 注册</div>
      <div class="view-desc">登录后可在侧栏查看账号并同步对比清单等偏好。演示环境：账号与验证码均在本机浏览器内完成校验，不发送真实短信。</div>
    </div>
    <div class="card auth-card" style="margin-top:14px">
      <div class="auth-tabs">
        ${tabBtn('sms', '验证码登录')}${tabBtn('pass', '密码登录')}${tabBtn('reg', '注册')}
      </div>
      ${forms[tab] || forms.sms}
      <div class="auth-msg" id="a-msg"></div>
      <div class="auth-foot">
        ${tab === 'reg' ? '已有账号？切换到「验证码登录」或「密码登录」' : '没有账号？切换到「注册」，10 秒完成'}
      </div>
    </div>
  </div>`;
}

function bindLogin() {
  document.querySelectorAll('[data-atab]').forEach(b => {
    b.addEventListener('click', () => { state.authTab = b.dataset.atab; render(); });
  });

  // 图形验证码：初始绘制 + 点击刷新
  drawCaptcha(state.authCaptcha);
  const cv = document.getElementById('a-captcha');
  if (cv) cv.addEventListener('click', () => {
    state.authCaptcha = newCaptcha();
    drawCaptcha(state.authCaptcha);
    const inp = document.getElementById('a-cap-pass');
    if (inp) inp.value = '';
  });

  // 发送验证码（验证码登录 / 注册两个表单共用一套验证码状态）
  ['a-send-sms', 'a-send-reg'].forEach(id => {
    const btn = document.getElementById(id);
    if (!btn) return;
    btn.addEventListener('click', () => {
      const phone = (document.getElementById(id === 'a-send-sms' ? 'a-phone-sms' : 'a-phone-reg') || {}).value || '';
      const tip = document.getElementById('a-sms-tip');
      if (tip) tip.hidden = false;
      if (sendSmsCode(phone)) startSmsCountdown(btn);
    });
  });

  // 验证码登录
  const fSms = document.getElementById('a-form-sms');
  if (fSms) fSms.addEventListener('submit', e => {
    e.preventDefault();
    const phone = document.getElementById('a-phone-sms').value.trim();
    const code = document.getElementById('a-code-sms').value.trim();
    if (!PHONE_RE.test(phone)) return authMsg('请输入正确的 11 位手机号');
    if (!smsCodeValid(phone, code)) return authMsg('验证码不正确或已过期，请重新获取');
    const acc = getAccounts().find(a => a.phone === phone);
    if (!acc) return authMsg('该手机号尚未注册，请切换到「注册」');
    doLogin(acc);
  });

  // 密码登录
  const fPass = document.getElementById('a-form-pass');
  if (fPass) fPass.addEventListener('submit', e => {
    e.preventDefault();
    const phone = document.getElementById('a-phone-pass').value.trim();
    const pass = document.getElementById('a-pass-pass').value;
    const cap = document.getElementById('a-cap-pass').value.trim().toUpperCase();
    if (!PHONE_RE.test(phone)) return authMsg('请输入正确的 11 位手机号');
    if (cap !== state.authCaptcha) {
      state.authCaptcha = newCaptcha();
      drawCaptcha(state.authCaptcha);
      document.getElementById('a-cap-pass').value = '';
      return authMsg('图形验证码不正确，已刷新，请重试');
    }
    const acc = getAccounts().find(a => a.phone === phone);
    if (!acc) return authMsg('该手机号尚未注册，请切换到「注册」');
    if (acc.pass !== pass) return authMsg('密码不正确，请重试');
    doLogin(acc);
  });

  // 注册
  const fReg = document.getElementById('a-form-reg');
  if (fReg) fReg.addEventListener('submit', e => {
    e.preventDefault();
    const phone = document.getElementById('a-phone-reg').value.trim();
    const code = document.getElementById('a-code-reg').value.trim();
    const pass = document.getElementById('a-pass-reg').value;
    const nick = document.getElementById('a-nick-reg').value.trim() || `用户${phone.slice(-4)}`;
    if (!PHONE_RE.test(phone)) return authMsg('请输入正确的 11 位手机号');
    if (!smsCodeValid(phone, code)) return authMsg('短信验证码不正确或已过期，请重新获取');
    if (pass.length < 6) return authMsg('密码至少 6 位');
    const list = getAccounts();
    if (list.some(a => a.phone === phone)) return authMsg('该手机号已注册，请直接登录');
    const acc = { phone, pass, nick, createdAt: Date.now() };
    list.push(acc);
    saveAccounts(list);
    doLogin(acc);
  });
}

/* ---------- 侧栏账号区（未登录：登录入口；已登录：用户信息 + 退出） ---------- */
function renderAuthBox() {
  const box = document.getElementById('auth-box');
  if (!box) return;
  const s = getSession();
  box.innerHTML = s
    ? `<div class="user-chip">
        <span style="font-size:16px">👤</span>
        <div style="min-width:0;flex:1">
          <div class="user-nick">${esc(s.nick)}</div>
          <div class="user-phone">${esc(maskPhone(s.phone))}</div>
        </div>
        <button class="btn" id="btn-logout" title="退出登录">退出</button>
      </div>`
    : `<button class="btn ghost" id="btn-login" style="width:100%;margin-bottom:10px">🔐 登录 / 注册</button>`;
  const l = document.getElementById('btn-login');
  if (l) l.addEventListener('click', () => { location.hash = '#login'; });
  const o = document.getElementById('btn-logout');
  if (o) o.addEventListener('click', () => {
    setSession(null);
    if (state.view === 'login') location.hash = '#overview';
    else render();
  });
}

/* ============================================================
 * 模块九：架构图解（DeepSeek 等，数据来自 js/arch.js）
 * ============================================================ */
/* ---------- 示意图渲染器（纯 CSS/HTML，无外部依赖） ---------- */
function archFlow(rows) {
  return `<div class="dg">${rows.map((r, i) =>
    `${i ? `<div class="dg-arrow">${r.arrow || '↓'}</div>` : ''}<div class="dg-node ${r.cls || ''}">${r.text}</div>`
  ).join('')}</div>`;
}

const ARCH_DIAGRAMS = {
  // 细粒度 MoE：路由 → 选 8/256 专家 + 1 共享专家 → 加权输出
  moe() {
    const ex = Array.from({ length: 15 }, (_, i) =>
      `<span class="dg-ex${i < 4 ? ' on' : ''}" title="${i < 4 ? '本 token 被选中' : '未激活'}"></span>`).join('');
    return `
    <div class="dg">
      <div class="dg-node dg-in">输入 Token</div>
      <div class="dg-arrow">↓</div>
      <div class="dg-node dg-router">路由器 Router：给每个专家打分</div>
      <div class="dg-arrow">↓ 选中 Top-8（共 256 个路由专家）+ 1 个共享专家</div>
      <div class="dg-grid">${ex}<span class="dg-ex dg-shared" title="共享专家（对所有 token 生效）"></span></div>
      <div class="dg-arrow">↓ 按路由权重加权求和</div>
      <div class="dg-node dg-out">输出（每 token 激活约 37B / 总参 671B）</div>
      <div class="dg-note">绝大多数专家不参与当前 token 计算 —— 这就是"总参很大、激活很小"的原因</div>
    </div>`;
  },
  // MLA：KV 缓存压缩对比
  mla() {
    return `
    <div class="dg">
      <div class="dg-bar-row"><span class="dg-bar-lbl">标准 MHA：完整 KV 缓存</span>
        <div class="dg-bar"><i style="width:100%"></i></div><b>100%</b></div>
      <div class="dg-bar-row"><span class="dg-bar-lbl">MLA：低维潜在向量缓存</span>
        <div class="dg-bar"><i class="ok" style="width:7%"></i></div><b>≈7%</b></div>
      <div class="dg-arrow">↓</div>
      <div class="dg-node">K / V → 压缩为低维潜在向量 c<sub>KV</sub> → 注意力计算时上投影还原</div>
      <div class="dg-note">KV 缓存压缩约 93%：长上下文显存占用与推理成本大幅下降（V2 引入）</div>
    </div>`;
  },
  // FP8 混合精度
  fp8() {
    return `
    <div class="dg">
      <div class="dg-row2">
        <div class="dg-node dg-hl">矩阵计算：FP8（E4M3 / E5M2）</div>
        <div class="dg-node">主权重 / 累加：BF16 高精度保留</div>
      </div>
      <div class="dg-arrow">↓ 混合精度协作</div>
      <div class="dg-node dg-out">几乎不掉点，显存带宽与通信开销大幅降低</div>
      <div class="dg-note">V3：大规模 FP8 训练的开创性实践，约 557 万美元级训练成本引发行业震动</div>
    </div>`;
  },
  // MTP 多 token 预测
  mtp() {
    return `
    <div class="dg">
      <div class="dg-toks"><span class="dg-tok">t₁</span><span class="dg-tok">t₂</span><span class="dg-tok">t₃</span><span class="dg-tok dg-tok-q">?</span></div>
      <div class="dg-arrow">↓</div>
      <div class="dg-row2">
        <div class="dg-node">主 Head：预测下一个 token（t₄）</div>
        <div class="dg-node dg-hl">MTP Head：同时预测下下个 token（t₅）</div>
      </div>
      <div class="dg-arrow">↓</div>
      <div class="dg-node dg-out">训练：每个位置的学习信号更密集；推理：可作投机解码草稿加速</div>
    </div>`;
  },
  // GRPO 纯强化学习
  grpo() {
    return `
    <div class="dg">
      <div class="dg-steps">
        <div class="dg-step">① 同一道题<br>采样一组回答</div>
        <div class="dg-step">② 组内相对打分<br>（无需 critic 价值网络）</div>
        <div class="dg-step">③ 策略更新<br>奖励高的回答概率↑</div>
        <div class="dg-step dg-hl">④ 涌现长思维链<br>反思 / 验证 / 回退</div>
      </div>
      <div class="dg-note">R1-Zero 完全跳过监督微调，纯 RL 就"涌现"出推理行为（R1，2025-01）</div>
    </div>`;
  },
  // DSA 动态稀疏注意力
  dsa() {
    const cell = (on) => `<span class="dg-cell${on ? ' on' : ''}"></span>`;
    const dense = Array.from({ length: 64 }, () => cell(true)).join('');
    const sparse = Array.from({ length: 64 }, (_, i) => cell([0, 9, 18, 27, 36, 45, 54, 63, 12, 30].includes(i))).join('');
    return `
    <div class="dg">
      <div class="dg-row2">
        <div><div class="dg-mat">${dense}</div><div class="dg-cap">稠密注意力：每个 token 看全序列 O(n²)</div></div>
        <div><div class="dg-mat">${sparse}</div><div class="dg-cap">DSA：索引器先筛出关键 token，只算它们</div></div>
      </div>
      <div class="dg-note">V3.2-Exp 引入，长上下文服务成本大降，上线即 API 价格减半</div>
    </div>`;
  },
  // V4.1-Flash：因果编码器-解码器（CED）+ CSA2 + FP4 KV
  ced() {
    return `
    <div class="dg">
      <div class="dg-node dg-in">输入：图像 + 文本（DeepSeek-ViT + 2 层 MLP 投影）</div>
      <div class="dg-arrow">↓</div>
      <div class="dg-node dg-router">编码器 20 层（因果编码器-解码器 CED）</div>
      <div class="dg-arrow">↓ 末层隐状态投影 → 解码器全局 KV 缓存</div>
      <div class="dg-node">解码器 20 层 · CSA2 稀疏注意力（Full / Reindex / Reuse）</div>
      <div class="dg-arrow">↓</div>
      <div class="dg-node dg-out">文本输出（全局 KV ≈ 890 bytes/token · FP4）</div>
      <div class="dg-note">KV 缓存约为 V4-Flash 的 1/4（对比 V4 初代约 1/437）；另有 Engram 条件记忆（196B）与 DSpark 推测解码</div>
    </div>`;
  },
  // 未公开架构占位
  pending() {
    return `
    <div class="dg">
      <div class="dg-node dg-pending">官方尚未完整公开 V4 / V4.1 架构细节</div>
      <div class="dg-note">已知方向：全新结构系列 · 原生多模态视觉理解 · 更高上限 / 更大吞吐 · 可扩展至更大参数规模。<br>本卡片不做任何推测，待官方技术报告发布后更新。</div>
    </div>`;
  },
};

/* ---------- 图文排版工具：转义后支持 **加粗** 行内标记 ---------- */
function mdInline(s) {
  return esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
}

function viewArch() {
  const a = ARCH.deepseek;
  const c = companyById[a.companyId];

  const evo = a.evolution.map((e, i) => `
    ${i ? '<span class="arch-evo-arrow">→</span>' : ''}
    <div class="arch-evo">
      <b>${esc(e.ver)}</b><span>${esc(e.date)}</span>
      <i>${esc(e.node)}</i><u>${esc(e.note)}</u>
    </div>`).join('');

  const mods = a.modules.map(m => {
    const dg = (ARCH_DIAGRAMS[m.diagram] || ARCH_DIAGRAMS.pending)();
    return `
    <div class="card arch-card">
      <div class="arch-head">
        <span class="arch-name">${esc(m.name)}</span>
        <span class="chip chip-gray">${esc(m.tag)}</span>
        <span class="arch-since">自 ${esc(m.since)}</span>
      </div>
      <p class="arch-desc">${mdInline(m.summary)}</p>
      <div class="arch-body">
        <div class="arch-text">
          <div class="arch-sub">🔍 原理详解</div>
          ${(m.detail || []).map(p => `<p class="arch-p">${mdInline(p)}</p>`).join('')}
          ${(m.math || []).length ? `
          <div class="arch-sub">🧮 关键公式（论文口径）</div>
          <div class="arch-math">
            ${m.math.map(f => `<div class="arch-f"><span>${esc(f.label)}</span><code class="arch-formula">${f.html}</code></div>`).join('')}
          </div>` : ''}
          ${(m.specs || []).length ? `
          <div class="arch-sub">📐 关键参数</div>
          <div class="arch-specs">
            ${m.specs.map(([k, v]) => `<div class="arch-spec"><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join('')}
          </div>` : ''}
          ${(m.points || []).length ? `
          <div class="arch-sub">🎯 意义与影响</div>
          <ul class="hl-list" style="margin-top:2px">${m.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul>` : ''}
          ${(m.refs || []).length ? `
          <div class="arch-refs">📚 ${m.refs.map(r => esc(r)).join(' ｜ ')}</div>` : ''}
        </div>
        <div class="arch-dg-wrap">
          <div class="arch-sub arch-sub-center">🖼️ 示意图</div>
          ${dg}
        </div>
      </div>
    </div>`;
  }).join('');

  return `
  <div class="view-head">
    <div class="view-title">🧠 ${esc(a.title)} <span class="chip chip-gray">${esc(c.name)}</span></div>
    <div class="view-desc">${esc(a.intro)}</div>
  </div>

  <div class="card" style="margin-bottom:18px;overflow-x:auto">
    <div class="card-title">🧬 架构演进脉络</div>
    <div class="arch-evo-strip">${evo}</div>
  </div>

  <div class="arch-grid">${mods}</div>

  <div class="card" style="margin-top:16px">
    <div class="card-title">📌 说明</div>
    <ul class="hl-list" style="margin-top:0">
      <li>以上图解基于 DeepSeek 公开技术报告与官方发布信息整理；<b>未公开部分不做推测</b>，标注"待披露"。</li>
      <li>示意图为讲解用途的简化表达，非严格结构图（如专家数量、层数等以官方论文为准）。</li>
      <li>相关模型的时间线与成绩可在「发布时间线」「性能榜」模块查看。</li>
    </ul>
  </div>`;
}

/* ============================================================
 * 弹窗：模型详情 / 数据说明
 * ============================================================ */
function openModelModal(id) {
  const m = MODELS.find(x => x.id === id);
  if (!m) return;
  const c = companyById[m.companyId];
  document.getElementById('modal-body').innerHTML = `
    <div style="display:flex;align-items:center;gap:12px;margin-bottom:6px">
      ${companyLogo(c, 44)}
      <div>
        <h3>${esc(m.name)} ${confidenceChip(m)}</h3>
        <p style="color:var(--text-3);font-size:12px">${esc(c.fullName)} · ${fmtDate(m.date)}</p>
      </div>
    </div>
    <p>${esc(m.desc)}</p>
    <h4>📋 规格参数</h4>
    <div class="kv"><b>参数规模：</b>${esc(m.params)}</div>
    <div class="kv"><b>上下文窗口：</b>${esc(m.context)}</div>
    <div class="kv"><b>支持模态：</b>${(m.modalities || []).join(' / ')}</div>
    <div class="kv"><b>开放性：</b>${OPEN_LABEL[m.open === undefined ? 'undefined' : m.open]}</div>
        ${m.price ? `<div class="kv"><b>API 单价：</b>${fmtPriceVal(m, 'input')} 输入 / ${fmtPriceVal(m, 'output')} 输出（每百万 tokens，${m.price.cur === 'CNY' ? '人民币' : '美元'}）${m.price.note ? `<span style="color:var(--text-3)"> · ${esc(m.price.note)}</span>` : ''}</div>` : ''}
        ${m.pricing ? `<div class="kv"><b>定价说明：</b>${esc(m.pricing)}</div>` : ''}
        ${m.tech ? `<h4>🔧 原理组成</h4><p>${esc(m.tech.arch)}</p><h4>💡 模型特点</h4><ul>${(m.tech.traits || []).map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
        <h4>✨ 核心优势</h4>
    <ul>${(m.highlights || []).map(h => `<li>${esc(h)}</li>`).join('')}</ul>
    ${(m.scores || []).length ? `<h4>🎯 基准成绩</h4><div class="score-chips">${m.scores.map(s => `<span class="score-chip">${esc(s.name)}：${esc(s.value)}</span>`).join('')}</div>` : ''}
    ${m.bench ? `<h4>📊 性能榜成绩</h4><p>${benchChips(m)}</p>` : ''}
    ${m.rank ? `<h4>🏆 评测排名</h4><p>${rankChips(m)}</p>` : ''}
    ${m.source ? `<h4>🔗 信息来源</h4><p><a class="link" href="${m.source}" target="_blank" rel="noopener">${esc(m.source)}</a></p>` : ''}
    <h4>⚖️ 加入对比</h4>
    <button class="btn primary" data-cmp="${m.id}">${state.compare.includes(m.id) ? '✓ 移出对比' : '＋ 加入对比'}</button>
  `;
  document.getElementById('modal-mask').hidden = false;
  document.querySelector('#modal-body [data-cmp]').addEventListener('click', function () {
    toggleCompare(this.dataset.cmp);
    closeModal();
  });
}

function openReadmeModal() {
  document.getElementById('modal-body').innerHTML = `
    <h3>📖 关于本应用与数据说明</h3>
    <p>这是一个<b>纯静态、零依赖</b>的大模型追踪应用：双击 <code>index.html</code> 即可运行，无需安装任何环境。</p>
    <h4>六大模块</h4>
    <ul>
      <li><b>总览</b>：行业格局速读 + 各厂商现役旗舰</li>
      <li><b>最新发布</b>：全部发布记录，可在「按时间顺序 / 按模型厂商」间切换；国外模型在上、国内模型在下</li>
      <li><b>厂商图鉴</b>：${COMPANIES.length} 家厂商档案 + 每个阶段的模型演进史</li>
      <li><b>模型库</b>：全量数据库，支持搜索/筛选/展开详情/加入对比</li>
      <li><b>发布时间线</b>：同一条时间轴上看国内外竞速</li>
      <li><b>模型对比</b>：最多 4 个模型横向对比</li>
      <li><b>价格榜</b>：按输入/输出 API 单价排名，支持国内外筛选</li>
      <li><b>性能榜</b>：SWE-bench / AIME / HLE 等基准排行榜 + 多基准矩阵</li>
      <li><b>DeepSeek 架构</b>：MLA / MoE / FP8 / MTP / GRPO / DSA 架构图解（纯 CSS 示意图）</li>
      <li><b>登录演示</b>：手机号 + 验证码/密码/图形验证码（纯前端模拟，账号存本地浏览器）</li>
    </ul>
    <h4>如何更新数据</h4>
    <p>编辑 <code>js/data.js</code>：每条模型记录包含发布时间、参数、上下文、模态、开放性、优势列表、基准成绩等字段，文件头部有完整注释模板。增删改后刷新页面即可生效。</p>
    <h4>数据置信度标注</h4>
    <ul>
      <li><b>无徽标</b>：官方渠道确认的信息</li>
      <li><span class="chip chip-media">媒体</span>：来自媒体报道，细节可能与最终官方口径有出入</li>
      <li><span class="chip chip-community">待证实</span>：社区/第三方消息，请以官方公告为准</li>
      <li><span class="chip chip-preview">训练中/预告</span>：尚未正式发布的模型</li>
    </ul>
    <h4>主要信息来源</h4>
    <ul>${DATA_SOURCES.map(s => `<li><a class="link" href="${s.url}" target="_blank" rel="noopener">${esc(s.label)} ↗</a></li>`).join('')}</ul>
    <p style="margin-top:12px;color:var(--text-3);font-size:12px">模型数据整理自各厂商官方渠道与公开报道（2026-12）。基准成绩与定价可能随时间变化，商用决策请以官方文档为准。</p>
  `;
  document.getElementById('modal-mask').hidden = false;
}

function closeModal() { document.getElementById('modal-mask').hidden = true; }

/* ============================================================
 * 全局事件绑定 & 启动
 * ============================================================ */
document.getElementById('view').addEventListener('click', e => {
  const vendor = e.target.closest('[data-vendor]');
  if (vendor) { location.hash = `vendors/${vendor.dataset.vendor}`; return; }

  const rel = e.target.closest('.rel-item[data-model]');
  if (rel && !e.target.closest('a')) openModelModal(rel.dataset.model);
});

document.getElementById('modal-mask').addEventListener('click', e => {
  if (e.target.id === 'modal-mask') closeModal();
});
document.getElementById('modal-close').addEventListener('click', closeModal);
document.getElementById('btn-open-readme').addEventListener('click', openReadmeModal);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// 厂商筛选按钮（事件委托，因筛选后 DOM 会重建）
document.getElementById('view').addEventListener('click', e => {
  const btn = e.target.closest('[data-region]');
  if (btn) { state.filters.region = btn.dataset.region; render(); }
});

// 最新发布：并列按钮切换浏览方式（按时间顺序 / 按模型厂商）
document.getElementById('view').addEventListener('click', e => {
  const btn = e.target.closest('[data-latest-sort]');
  if (btn) {
    state.latestSort = btn.dataset.latestSort === 'company' ? 'company' : 'time';
    render();
  }
});

window.addEventListener('hashchange', router);
loadState();  // 恢复上次的筛选 / 对比 / 展开状态
router();
