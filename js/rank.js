/* =====================================================================
 * 评测排名库 —— 各主流评测网站的模型排名信息
 * ---------------------------------------------------------------------
 * RANK_SOURCES 定义评测来源；RANK 按模型 id 存各榜单成绩。
 * 展示位置：模型库展开行、模型详情弹窗、模型对比表（"评测排名"行）。
 *
 * 结构：{ 榜单id: { v: 数值, note: '口径备注' } }
 *   lmarena   LMArena：人类偏好对战 Elo 评分（文本竞技场）
 *   aa        Artificial Analysis：综合智能指数（Intelligence Index）
 *   compass   司南 OpenCompass：国内权威综合评测均分
 *
 * 数据纪律（与全站一致）：
 *   - 数值均为公开榜单/媒体报道的大致水平（截至 2025 年榜单有公开数据），
 *     一律在 note 中标注"约值/待核实"；2026 年新模型多未上榜，留空即可（页面显示 —）。
 *   - 拿不准的条目不要硬填 —— 页面不会报错，留空比编造更可信。
 *   - 更新方式：在 RANK 中按模型 id 增删对象，保存刷新即可，无需改逻辑代码。
 * ===================================================================== */

const RANK_SOURCES = [
  { id: 'lmarena', name: 'LMArena', desc: '人类偏好对战 Elo 评分（文本竞技场）', unit: 'Elo' },
  { id: 'aa', name: 'Artificial Analysis', desc: '综合智能指数（Intelligence Index）', unit: '指数' },
  { id: 'compass', name: '司南 OpenCompass', desc: '国内权威综合评测（客观 + 主观题均分）', unit: '均分' },
];

const RANK = {
  /* --- OpenAI --- */
  'gpt-4o':          { lmarena: { v: 1250, note: '2024 年榜单，约值' } },
  'o1':              { lmarena: { v: 1350, note: '2024-12 榜单，约值' } },
  'gpt-5':           { lmarena: { v: 1450, note: '2025-05 登顶，约值' }, aa: { v: 63, note: '2025-05 发布时，约值' } },
  'gpt-5-2':         { aa: { v: 66, note: '2025-12 报道值，待核实' } },

  /* --- Anthropic --- */
  'claude-3-5-sonnet': { lmarena: { v: 1310, note: '2024 年榜单，约值' } },
  'claude-4':          { lmarena: { v: 1360, note: '2025-05 榜单，Opus 档，约值' } },
  'claude-4-5-sonnet': { lmarena: { v: 1400, note: '2025-09 榜单，约值' } },
  'claude-4-5-opus':   { lmarena: { v: 1400, note: '2025-11 榜单，约值' }, aa: { v: 66, note: '2025-11 报道值，待核实' } },

  /* --- Google --- */
  'gemini-1-5':   { lmarena: { v: 1300, note: '2024 年榜单，约值' } },
  'gemini-2-5-pro': { lmarena: { v: 1420, note: '2025-03 登顶，约值' } },
  'gemini-3-pro':   { aa: { v: 70, note: '2025-11 发布时，约值' } },

  /* --- xAI --- */
  'grok-3': { lmarena: { v: 1360, note: '2025-02 榜单，约值' } },
  'grok-4': { lmarena: { v: 1400, note: '2025-07 榜单，约值' } },

  /* --- DeepSeek --- */
  'deepseek-v3':  { lmarena: { v: 1270, note: '2024-12 榜单，约值' } },
  'deepseek-r1':  { lmarena: { v: 1360, note: '2025-01 榜单，约值' } },
  'deepseek-v3-1': { lmarena: { v: 1390, note: '2025-08 榜单，约值' } },

  /* --- 月之暗面 --- */
  'kimi-k2':          { lmarena: { v: 1380, note: '2025-07 榜单，约值' } },
  'kimi-k2-thinking': { lmarena: { v: 1390, note: '2025-11 榜单，约值' } },

  /* --- 阿里巴巴 --- */
  'qwen-2-5': { lmarena: { v: 1320, note: '2024-09 榜单，72B 档，约值' } },
  'qwen3':    { lmarena: { v: 1370, note: '2025-04 榜单，235B 档，约值' } },

  /* --- Meta --- */
  'llama-3-1': { lmarena: { v: 1300, note: '2024-07 榜单，405B 档，约值' } },

  /* --- 智谱 --- */
  'glm-4-5': { lmarena: { v: 1310, note: '2025-07 榜单，约值' } },

  /* --- 2026-09 新增 --- */
  'claude-fable-5-1': { aa: { v: 66, note: 'AA 智能指数第一（2026-09 报道）' } },
  'mimo-v2-6-pro':    { aa: { v: 46, note: '开源权重历史新高（2026-09 报道）' } },

  /* --- MiniMax / 字节 / 腾讯：暂缺公开榜单数据，留空 --- */
};
