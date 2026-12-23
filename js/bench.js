/* =====================================================================
 * 基准测试库 ——「性能榜」模块数据源
 * ---------------------------------------------------------------------
 * BENCHMARKS 定义各基准（id / 名称 / 类别 / 说明）；
 * BENCH 按"模型 id → 基准 id → 成绩"存放，v 为数值，note 为口径备注
 * （如 cons@64、Heavy 版、Pro 版）。成绩来自厂商官方技术报告与公开报道；
 * 未取得的分数一律不编造，留空即可（矩阵中以 — 显示）。
 * ===================================================================== */

const BENCHMARKS = [
  { id: 'swe',    name: 'SWE-bench Verified', cat: '编程',     desc: '真实 GitHub 仓库 Bug 自动修复通过率' },
  { id: 'aime',   name: 'AIME 数学竞赛',      cat: '数学',     desc: '美国数学邀请赛解题准确率' },
  { id: 'hle',    name: 'HLE 人类终极考试',   cat: '综合难题', desc: "Humanity's Last Exam 跨学科极难题" },
  { id: 'gpqa',   name: 'GPQA Diamond',       cat: '科学推理', desc: '博士级科学问题问答' },
  { id: 'mmlu',   name: 'MMLU',               cat: '知识问答', desc: '57 个学科的多任务语言理解' },
  { id: 'gdpval', name: 'GDPval',             cat: '知识工作', desc: '真实专业知识工作任务完成度' },
  { id: 'arcagi', name: 'ARC-AGI / AGI-2',    cat: '抽象推理', desc: '抽象图形推理（AGI-2 为加强版）' },
  { id: 'tbench', name: 'Terminal-Bench 3.0', cat: '终端编程', desc: '终端环境长程任务执行' },
  { id: 'deepswe',name: 'DeepSWE 1.1',        cat: '软件工程', desc: '长程软件工程任务智能体评估' },
  { id: 'zaicode',name: 'Z.ai Code Bench',    cat: '编程',     desc: '智谱官方长程编程基准' },
];

const BENCH = {
  /* --- SWE-bench Verified --- */
  'claude-4-5-opus':   { swe: { v: 80.9 } },
  'claude-4-5-sonnet': { swe: { v: 77.2 } },
  'gpt-5':             { swe: { v: 74.9 } },
  'claude-4':          { swe: { v: 72.5, note: 'Opus 档' } },
  'qwen3-max':         { swe: { v: 69.6 } },
  'claude-3-7':        { swe: { v: 62.3 } },
  'gpt-4-1':           { swe: { v: 54.6 } },
  'claude-3-5-sonnet': { swe: { v: 49.0 } },

  /* --- AIME --- */
  'gpt-5-2':      { aime: { v: 100, note: 'AIME 2025 · Pro 版' }, gdpval: { v: 74.1 } },
  'grok-3':       { aime: { v: 93, note: 'cons@64' } },
  'r1-0528':      { aime: { v: 87.5, note: 'AIME 2025' } },
  'o1':           { aime: { v: 83.3, note: 'cons@64' } },
  'deepseek-r1':  { aime: { v: 79.8 }, mmlu: { v: 90.8 } },
  'qwq-32b':      { aime: { v: 79.5 } },
  'kimi-k1-5':    { aime: { v: 77.5 } },

  /* --- HLE --- */
  'kimi-k2-thinking': { hle: { v: 44.9 } },
  'grok-4':           { hle: { v: 44.4, note: 'Heavy 多代理版' }, arcagi: { v: 15.9, note: 'ARC-AGI-2 · Heavy' } },

  /* --- GPQA / MMLU / GDPval --- */
  'gemini-2-5-pro': { gpqa: { v: 86.4 } },
  'gemini-1':       { mmlu: { v: 90.0, note: 'Ultra 档' } },
  'llama-3-1':      { mmlu: { v: 88.6, note: '405B 档' } },
  'deepseek-v3':    { mmlu: { v: 88.5 } },
  'gpt-4':          { mmlu: { v: 86.4 } },
  'claude-3':       { mmlu: { v: 86.8, note: 'Opus 档' } },

  /* --- ARC-AGI --- */
  'o3': { arcagi: { v: 75.7, note: 'ARC-AGI-1' } },

  /* --- 2026 新基准 --- */
  'glm-5-3': {
    tbench:  { v: 28.3, note: '开源最佳，超过 Kimi K3' },
    deepswe: { v: 66.9 },
    zaicode: { v: 34.5 },
  },
  'glm-5-2': {
    tbench:  { v: 4.6 },
    zaicode: { v: 23.4 },
  },
  'qwen3-8-flash-next': { deepswe: { v: 58.7, note: '官方模型卡披露' } },
  'deepseek-v4-1-flash': {
    gpqa:    { v: 90.9 },
    hle:     { v: 36.8, note: '纯文本子集 39.1；含工具 63.9' },
    deepswe: { v: 74.2, note: '官方模型卡披露' },
    tbench:  { v: 30.0, note: '官方模型卡；Terminal-Bench 2.1 为 90.6、4.0 为 31.2' },
  },
  'deepseek-v4-1-flash-1017': {
    hle:     { v: 42.6, note: '1017 更新版口径' },
    deepswe: { v: 77.0, note: '官方更新日志披露' },
  },
  'claude-fable-5-1': { tbench: { v: 55.8, note: 'Terminal-Bench 4.0；Mythos 5.1 档 60.9' } },
  'kimi-k3':          { gpqa: { v: 93.5, note: '开源权重最高（2026-09 报道）' } },
  'gemini-3-8-flash': { tbench: { v: 90.8, note: 'Terminal-Bench 2.1 口径；前代 81.6' } },
};
