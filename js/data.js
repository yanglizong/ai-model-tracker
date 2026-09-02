/* =====================================================================
 * 数据模块 —— AI 模型观测站
 * ---------------------------------------------------------------------
 * 所有厂商与模型数据集中在本文件。想更新数据，只需在下方数组中
 * 增删改对象即可，页面其余部分会自动适配，无需改动任何逻辑代码。
 *
 * 模型字段说明：
 *   id          唯一标识（英文）
 *   companyId   所属厂商，对应 COMPANIES 中的 id
 *   name        模型名称
 *   date        发布日期："YYYY-MM-DD" / "YYYY-MM" / "YYYY" 均可
 *   params      参数规模描述
 *   context     上下文窗口
 *   modalities  支持模态：["文本","图像","音频","视频"]
 *   open        true=开源/开放权重  false=闭源  undefined=未明确
 *   tags        定位标签，如 ["旗舰","推理"]
 *   desc        一句话简介
 *   highlights  核心优势列表
 *   scores      基准成绩 [{name, value}]（无则为空数组）
 *   pricing     API 定价描述（无则留空）
 *   status      released=已发布  preview=预览/训练中  rumor=传闻
 *   confidence  official=官方确认  media=媒体报道  community=社区消息/待证实
 *   source      信息来源链接
 * ===================================================================== */

const DATA_SOURCES = [
  { label: 'OpenAI 官方 / 新闻页', url: 'https://openai.com/news/' },
  { label: 'Anthropic 官方', url: 'https://www.anthropic.com/news' },
  { label: 'Google 官方博客 / DeepMind', url: 'https://blog.google/innovation-and-ai/models-and-research/' },
  { label: 'xAI 官方', url: 'https://x.ai/news' },
  { label: 'Meta AI 官方', url: 'https://ai.meta.com/blog/' },
  { label: '火山引擎（豆包）', url: 'https://www.volcengine.com/product/doubao' },
  { label: '阿里云通义 / 模型上下架', url: 'https://help.aliyun.com/zh/model-studio/newly-released-models' },
  { label: 'DeepSeek API 更新日志', url: 'https://api-docs.deepseek.com/zh-cn/updates/' },
  { label: '月之暗面 Kimi 平台', url: 'https://platform.moonshot.cn/' },
  { label: '智谱 AI 开放文档', url: 'https://docs.bigmodel.cn/cn/update/new-releases' },
  { label: 'MiniMax 开放平台', url: 'https://platform.minimaxi.com/' },
];

const COMPANIES = [
  {
    id: 'openai', name: 'OpenAI', fullName: 'OpenAI（GPT / ChatGPT）', country: 'us',
    flag: '🇺🇸', region: '国外', logo: '◉', color: '#10a37f',
    founded: 2015, website: 'https://chatgpt.com',
    desc: '以 GPT 系列定义了大模型范式，ChatGPT 掀开生成式 AI 时代。2025 年起走"统一旗舰 + 推理模式"路线，2026 年保持高频小步迭代。',
  },
  {
    id: 'anthropic', name: 'Anthropic', fullName: 'Anthropic（Claude）', country: 'us',
    flag: '🇺🇸', region: '国外', logo: '✳', color: '#d97757',
    founded: 2021, website: 'https://claude.ai',
    desc: '以 Constitutional AI 与安全对齐著称，Claude 系列长期霸榜编程与 Agent 能力，Claude Code 带火了"终端编程"工作流。',
  },
  {
    id: 'google', name: 'Google DeepMind', fullName: 'Google DeepMind（Gemini）', country: 'us',
    flag: '🇺🇸', region: '国外', logo: '✦', color: '#4285f4',
    founded: 2010, website: 'https://gemini.google.com',
    desc: 'Gemini 以原生多模态与超长上下文见长，依托搜索、Workspace、安卓的全家桶分发，生态覆盖面全球第一。',
  },
  {
    id: 'xai', name: 'xAI', fullName: 'xAI（Grok）', country: 'us',
    flag: '🇺🇸', region: '国外', logo: '𝕏', color: '#94a3b8',
    founded: 2023, website: 'https://grok.com',
    desc: '马斯克创办，以超大算力集群 Colossus 快速追赶。Grok 接入 X 平台实时信息流，人设幽默、推理激进。',
  },
  {
    id: 'meta', name: 'Meta', fullName: 'Meta（Llama）', country: 'us',
    flag: '🇺🇸', region: '国外', logo: '∞', color: '#0668e1',
    founded: 2004, website: 'https://ai.meta.com',
    desc: '开源开放权重路线的旗手，Llama 系列是无数国产与创业模型的底座。2026 年开源策略出现摇摆传闻。',
  },
  {
    id: 'bytedance', name: '字节跳动', fullName: '字节跳动（豆包 Doubao）', country: 'cn',
    flag: '🇨🇳', region: '国内', logo: '豆', color: '#4e6ef2',
    founded: 2012, website: 'https://www.volcengine.com/product/doubao',
    desc: '豆包大模型家族以超低价与全模态能力卷动国内市场，火山引擎承载 ToB 输出，日均 tokens 调用量国内第一梯队。',
  },
  {
    id: 'alibaba', name: '阿里巴巴', fullName: '阿里云·通义实验室（Qwen 通义千问）', country: 'cn',
    flag: '🇨🇳', region: '国内', logo: '通', color: '#ff6a00',
    founded: 1999, website: 'https://tongyi.aliyun.com',
    desc: 'Qwen 开源家族是全球衍生模型数量最多的系列之一，闭源 Qwen-Max 走万亿参数旗舰路线，开源/闭源双线并进。',
  },
  {
    id: 'deepseek', name: '深度求索', fullName: 'DeepSeek（深度求索）', country: 'cn',
    flag: '🇨🇳', region: '国内', logo: '鲸', color: '#4d6bfe',
    founded: 2023, website: 'https://www.deepseek.com',
    desc: '以极致的算法-工程效率著称：R1 用纯强化学习做出顶级推理模型震动硅谷，V4 系列延续"低成本高性能"路线。',
  },
  {
    id: 'moonshot', name: '月之暗面', fullName: '月之暗面（Kimi）', country: 'cn',
    flag: '🇨🇳', region: '国内', logo: '月', color: '#16b0a1',
    founded: 2023, website: 'https://kimi.moonshot.cn',
    desc: '以 20 万字长文本起家，K2/K3 系列开源万亿级 MoE 模型，K3 为全球参数量最大的开源模型。',
  },
  {
    id: 'zhipu', name: '智谱AI', fullName: '智谱AI / Z.ai（GLM）', country: 'cn',
    flag: '🇨🇳', region: '国内', logo: '谱', color: '#3859ff',
    founded: 2019, website: 'https://z.ai',
    desc: '清华系大模型公司，ChatGLM-6B 是国内最早出圈的开源模型；GLM 系列主打"推理+编程+Agent 三合一"。',
  },
  {
    id: 'minimax', name: 'MiniMax', fullName: 'MiniMax 稀宇科技（海螺 AI）', country: 'cn',
    flag: '🇨🇳', region: '国内', logo: '海', color: '#f5222d',
    founded: 2021, website: 'https://www.minimaxi.com',
    desc: '押注"模态统一"与 Agent：M1 率先开源百万上下文推理模型，M2.5 定位全球首个 Agent 原生生产级模型；海螺 AI 主攻视频生成。',
  },
  {
    id: 'tencent', name: '腾讯', fullName: '腾讯（混元 Hunyuan）', country: 'cn',
    flag: '🇨🇳', region: '国内', logo: '腾', color: '#0052d9',
    founded: 1998, website: 'https://hunyuan.tencent.com',
    desc: '混元大模型依托腾讯云与微信生态分发，覆盖文本/图像/视频生成全栈；HY 系列为 2026 年新一代旗舰迭代。',
  },
];

const MODELS = [
  /* ============ OpenAI ============ */
  { id: 'gpt-1', companyId: 'openai', name: 'GPT-1', date: '2018-06-11', params: '1.17 亿', context: '512 tokens', modalities: ['文本'], open: true, tags: ['早期', '开创'], desc: '首个 GPT 模型，开创"生成式预训练 + 下游微调"范式。', highlights: ['证明大规模无监督预训练的价值', 'Transformer 架构的首次规模化验证'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'gpt-2', companyId: 'openai', name: 'GPT-2', date: '2019-02-14', params: '15 亿', context: '1K', modalities: ['文本'], open: true, tags: ['早期'], desc: '因"过于危险"而分阶段开源，首次引发 AI 安全大讨论。', highlights: ['零样本多任务能力初现', '分阶段开源成为安全治理经典案例'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'gpt-3', companyId: 'openai', name: 'GPT-3', date: '2020-06-11', params: '1750 亿', context: '2K', modalities: ['文本'], open: false, tags: ['早期'], desc: '首个以 API 形式引爆开发者生态的大模型，少样本学习惊艳业界。', highlights: ['少样本（in-context）学习', '奠定"模型即服务"商业模式'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'chatgpt', companyId: 'openai', name: 'ChatGPT（GPT-3.5）', date: '2022-11-30', params: '未公开', context: '4K/16K', modalities: ['文本'], open: false, tags: ['对话', '里程碑'], desc: '现象级对话产品：5 天破百万用户、2 个月破亿，掀开大模型时代帷幕。', highlights: ['RLHF 对齐后的对话体验', '全球增长最快的消费级应用之一'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'gpt-4', companyId: 'openai', name: 'GPT-4', date: '2023-03-14', params: '未公开（传约 1.8T MoE）', context: '8K/32K', modalities: ['文本', '图像'], open: false, tags: ['旗舰', '多模态'], desc: '专业考试达到人类前 10% 水平，首次支持图像输入的 GPT。', highlights: ['多模态输入', '推理与专业性大幅跃升', '插件/GPTs 生态'], scores: [{ name: 'BAR 律考', value: '前 10%' }], pricing: '', status: 'released', confidence: 'official' },
  { id: 'gpt-4-turbo', companyId: 'openai', name: 'GPT-4 Turbo', date: '2023-11-06', params: '未公开', context: '128K', modalities: ['文本', '图像'], open: false, tags: ['旗舰'], desc: '更长上下文 + 更低价格，同步推出 GPTs 自定义应用商店。', highlights: ['128K 上下文', 'JSON 严格模式', 'GPTs 生态'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'gpt-4o', companyId: 'openai', name: 'GPT-4o', date: '2024-05-13', params: '未公开', context: '128K', modalities: ['文本', '图像', '音频'], open: false, tags: ['全模态', '旗舰'], desc: '"o"=omni：文本/音频/视觉端到端统一，语音交互延迟约 320ms。', highlights: ['端到端全模态', '免费用户可用', 'API 价格减半'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'o1', companyId: 'openai', name: 'o1', date: '2024-12-05', params: '未公开', context: '128K', modalities: ['文本'], open: false, tags: ['推理', '里程碑'], desc: '首个大规模推理模型：思维链 + 强化学习，开创"测试时计算扩展"。', highlights: ['奥赛级数学/科学推理', '可见思维链', '启发全球推理模型浪潮'], scores: [{ name: 'AIME 2024', value: '83.3%（cons@64）' }], pricing: '', status: 'released', confidence: 'official' },
  { id: 'o3', companyId: 'openai', name: 'o3', date: '2025-04-16', params: '未公开', context: '200K', modalities: ['文本', '图像'], open: false, tags: ['推理'], desc: 'o1 全面升级，编程与科学推理登顶多个榜单。', highlights: ['ARC-AGI 75.7%', 'Codeforces 2700+ Elo'], scores: [{ name: 'ARC-AGI', value: '75.7%' }], pricing: '', status: 'released', confidence: 'official' },
  { id: 'gpt-4-1', companyId: 'openai', name: 'GPT-4.1', date: '2025-04-14', params: '未公开', context: '1M', modalities: ['文本', '图像'], open: false, tags: ['编程', '长文本'], desc: '百万上下文 + 指令跟随强化，配套 mini / nano 小模型。', highlights: ['1M 上下文', 'SWE-bench Verified 54.6%', '工程可靠性提升'], scores: [{ name: 'SWE-bench Verified', value: '54.6%' }], pricing: '', status: 'released', confidence: 'official' },
  { id: 'gpt-5', companyId: 'openai', name: 'GPT-5', date: '2025-08-07', params: '未公开', context: '400K', modalities: ['文本', '图像'], open: false, tags: ['旗舰', '统一'], desc: '统一旗舰：路由自动切换"快速/思考"模式，幻觉显著降低。', highlights: ['即时 + 思考统一系统', 'SWE-bench Verified 74.9%', '医疗/数学大幅进步'], scores: [{ name: 'SWE-bench Verified', value: '74.9%' }], pricing: '', status: 'released', confidence: 'official' },
  { id: 'gpt-5-1', companyId: 'openai', name: 'GPT-5.1', date: '2025-11-13', params: '未公开', context: '400K', modalities: ['文本', '图像'], open: false, tags: ['旗舰'], desc: '自适应推理节奏升级，回答更智能也更温暖。', highlights: ['自适应思考时长', '对话体验优化'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'gpt-5-2', companyId: 'openai', name: 'GPT-5.2', date: '2025-12-11', params: '未公开', context: '400K', modalities: ['文本', '图像'], open: false, tags: ['旗舰', '推理'], desc: '面向"日常专业工作"的最先进前沿模型，主打长时间多步骤任务。', highlights: ['GDPval 知识工作 74.1%，官方称首次达到"人类专家水平"', 'AIME 2025 Pro 版满分', 'Instant / Thinking 双模式'], scores: [{ name: 'GDPval', value: '74.1%' }, { name: 'AIME 2025（Pro）', value: '100%' }], pricing: '', status: 'released', confidence: 'official', source: 'https://openai.com/index/introducing-gpt-5-2/' },
  { id: 'gpt-5-4', companyId: 'openai', name: 'GPT-5.4', date: '2026-05', params: '未公开', context: '未公开', modalities: ['文本'], open: false, tags: ['旗舰'], desc: '2026 年迭代版本之一，已出现在 OpenAI 产品发布页，细节以官方为准。', highlights: ['官方产品页已列出'], scores: [], pricing: '', status: 'preview', confidence: 'media' },
  { id: 'gpt-5-5', companyId: 'openai', name: 'GPT-5.5', date: '2026-03-11', params: '未公开', context: '未公开', modalities: ['文本', '图像'], open: false, tags: ['旗舰'], desc: '据媒体报道于 2026 年 3 月成为 ChatGPT 默认模型。', highlights: ['ChatGPT 默认模型（据媒体）'], scores: [], pricing: '', status: 'released', confidence: 'media' },
  { id: 'gpt-5-6', companyId: 'openai', name: 'GPT-5.6 家族（Sol / Terra / Luna）', date: '2026-07-09', params: '未公开', context: '未公开', modalities: ['文本', '图像'], open: false, tags: ['旗舰', '家族'], desc: 'OpenAI 最新一代前沿系列：Sol 旗舰、Terra 均衡日常、Luna 快速经济；ChatGPT 模型选择器中每档另有 Pro 版本（共六款）。', highlights: ['Sol：旗舰，树立智能与效率新标杆', 'Terra：性能可比 GPT-5.5 且成本更低（降价 20%）', 'Luna：快速经济，降价 80%', '多智能体协作（max/ultra 模式），Codex 并入 ChatGPT'], scores: [], pricing: 'Sol $5/$30 · Terra $2.5/$15 · Luna $1/$6（每百万 tokens）', status: 'released', confidence: 'official', source: 'https://openai.com/index/gpt-5-6/' },

  /* ============ Anthropic ============ */
  { id: 'claude-1', companyId: 'anthropic', name: 'Claude 1', date: '2023-03-14', params: '未公开', context: '9K', modalities: ['文本'], open: false, tags: ['早期'], desc: 'Anthropic 首个助手产品，以"有用、诚实、无害"为核心理念。', highlights: ['Constitutional AI 宪法式对齐'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'claude-2', companyId: 'anthropic', name: 'Claude 2', date: '2023-07-11', params: '未公开', context: '100K', modalities: ['文本'], open: false, tags: ['早期'], desc: '面向大众开放，100K 长上下文，编程与推理显著提升。', highlights: ['10 万 token 上下文', '长文档问答'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'claude-3', companyId: 'anthropic', name: 'Claude 3 家族', date: '2024-03-04', params: '未公开', context: '200K', modalities: ['文本', '图像'], open: false, tags: ['旗舰', '多模态'], desc: '确立 Haiku/Sonnet/Opus 三档产品线，Opus 一度登顶各大榜单。', highlights: ['小/中/大三档矩阵', '视觉理解'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'claude-3-5-sonnet', companyId: 'anthropic', name: 'Claude 3.5 Sonnet', date: '2024-06-20', params: '未公开', context: '200K', modalities: ['文本', '图像'], open: false, tags: ['编程'], desc: '以 Sonnet 价格超越 Opus，长期是开发者心中的"编程首选"。', highlights: ['SWE-bench 49%', 'Artifacts 实时预览'], scores: [{ name: 'SWE-bench', value: '49.0%' }], pricing: '', status: 'released', confidence: 'official' },
  { id: 'claude-3-5-haiku', companyId: 'anthropic', name: 'Claude 3.5 Haiku', date: '2024-11-04', params: '未公开', context: '200K', modalities: ['文本', '图像'], open: false, tags: ['轻量'], desc: '新一代轻量模型，速度与成本优化的主力。', highlights: ['高性价比', '低延迟'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'claude-3-7', companyId: 'anthropic', name: 'Claude 3.7 Sonnet', date: '2025-02-24', params: '未公开', context: '200K', modalities: ['文本', '图像'], open: false, tags: ['推理', '编程'], desc: '首个"混合推理"模型：可扩展思考模式，完整思维链可见。', highlights: ['扩展思考模式', 'SWE-bench 62.3%', 'Claude Code CLI 同步发布'], scores: [{ name: 'SWE-bench Verified', value: '62.3%' }], pricing: '', status: 'released', confidence: 'official' },
  { id: 'claude-4', companyId: 'anthropic', name: 'Claude 4（Opus 4 / Sonnet 4）', date: '2025-05-22', params: '未公开', context: '200K', modalities: ['文本', '图像'], open: false, tags: ['旗舰', 'Agent'], desc: '长时程编程跃迁：可连续数小时自主工作，Claude Code 全面普及。', highlights: ['SWE-bench Verified 72.5%（Opus）', '延伸思考 + 工具使用', 'Agent 任务持久性'], scores: [{ name: 'SWE-bench Verified', value: '72.5%' }], pricing: '', status: 'released', confidence: 'official' },
  { id: 'claude-4-5-sonnet', companyId: 'anthropic', name: 'Claude Sonnet 4.5', date: '2025-09-29', params: '未公开', context: '200K（1M beta）', modalities: ['文本', '图像'], open: false, tags: ['编程', 'Agent'], desc: '发布时"全球最佳编程模型"，自主任务可持续 30+ 小时。', highlights: ['SWE-bench Verified 77.2%', '30 小时长程 Agent', '上下文管理'], scores: [{ name: 'SWE-bench Verified', value: '77.2%' }], pricing: '', status: 'released', confidence: 'official' },
  { id: 'claude-haiku-4-5', companyId: 'anthropic', name: 'Claude Haiku 4.5', date: '2025-10-15', params: '未公开', context: '200K', modalities: ['文本', '图像'], open: false, tags: ['轻量'], desc: '接近 Sonnet 4.5 的智能，3 倍速、1/3 价格。', highlights: ['智能/速度/成本平衡', '适合子代理编排'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'claude-4-5-opus', companyId: 'anthropic', name: 'Claude Opus 4.5', date: '2025-11-24', params: '未公开', context: '200K', modalities: ['文本', '图像'], open: false, tags: ['旗舰', '编程'], desc: '官方称"编码、Agent 与计算机操作全球最佳"，价格大降至 $5/$25。', highlights: ['SWE-bench Verified 80.9%', 'effort 推理力度可调', '价格降至原来的 1/3'], scores: [{ name: 'SWE-bench Verified', value: '80.9%' }], pricing: '输入 $5 / 输出 $25（每百万 tokens）', status: 'released', confidence: 'official' },
  { id: 'claude-sonnet-4-6', companyId: 'anthropic', name: 'Claude Sonnet 4.6', date: '2026-02', params: '未公开', context: '未公开', modalities: ['文本', '图像'], open: false, tags: ['编程'], desc: '2026 年初上线的 Sonnet 迭代版本（后被 Sonnet 5 超越）。', highlights: ['Sonnet 线过渡旗舰'], scores: [], pricing: '', status: 'released', confidence: 'media' },
  { id: 'claude-fable-5', companyId: 'anthropic', name: 'Claude "Fable 5"', date: '2026-06-09', params: '未公开', context: '未公开', modalities: ['文本'], open: false, tags: ['旗舰'], desc: '据外媒报道发布，定位 Opus 级之上，官方称"超越以往所有公开模型"。', highlights: ['定位超旗舰（据外媒）'], scores: [], pricing: '', status: 'released', confidence: 'community' },
  { id: 'claude-sonnet-5', companyId: 'anthropic', name: 'Claude Sonnet 5（代号 Fennec）', date: '2026-06-30', params: '未公开', context: '未公开', modalities: ['文本', '图像'], open: false, tags: ['编程', 'Agent'], desc: '社区报道正式发布：Agentic 能力全面超越 Sonnet 4.6，价格仅 Opus 零头。', highlights: ['最强 Agentic Sonnet（据社区）', '性价比极高'], scores: [], pricing: '', status: 'released', confidence: 'community' },
  { id: 'claude-opus-5', companyId: 'anthropic', name: 'Claude Opus 5', date: '2026-07-24', params: '未公开', context: '未公开', modalities: ['文本', '图像'], open: false, tags: ['旗舰'], desc: '社区报道：以一半价格逼近旗舰 Fable 5 的智能水平。', highlights: ['半价旗舰（据社区）'], scores: [], pricing: '传延续 $5/$25 档', status: 'released', confidence: 'community' },

  /* ============ Google DeepMind ============ */
  { id: 'gemini-1', companyId: 'google', name: 'Gemini 1.0（Ultra/Pro/Nano）', date: '2023-12-06', params: '未公开', context: '32K', modalities: ['文本', '图像', '音频', '视频'], open: false, tags: ['多模态', '里程碑'], desc: '原生多模态起步，Ultra 首次在 MMLU 上超越人类专家。', highlights: ['MMLU 90.0%', '三档产品线'], scores: [{ name: 'MMLU', value: '90.0%' }], pricing: '', status: 'released', confidence: 'official' },
  { id: 'gemini-1-5', companyId: 'google', name: 'Gemini 1.5 Pro', date: '2024-02-15', params: '未公开（MoE）', context: '128K→2M', modalities: ['文本', '图像', '音频', '视频'], open: false, tags: ['长文本'], desc: '百万级上下文引爆长视频/长文档场景，MoE 架构。', highlights: ['1M~2M 上下文', 'MoE 架构', '视频理解标杆'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'gemini-2', companyId: 'google', name: 'Gemini 2.0 Flash', date: '2024-12-11', params: '未公开', context: '1M', modalities: ['文本', '图像', '音频'], open: false, tags: ['Agent', '多模态'], desc: '"Agent 时代"原型：原生工具调用、原生图像/语音输出。', highlights: ['原生工具使用', 'Multimodal Live 实时流'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'gemini-2-5-pro', companyId: 'google', name: 'Gemini 2.5 Pro', date: '2025-03-25', params: '未公开', context: '1M', modalities: ['文本', '图像', '音频', '视频'], open: false, tags: ['推理', '旗舰'], desc: '"会思考"的 Pro：发布即登顶 LMArena，编程数学大涨。', highlights: ['LMArena 登顶', '思考预算可调', 'GPQA 86.4%'], scores: [{ name: 'GPQA Diamond', value: '86.4%' }], pricing: '', status: 'released', confidence: 'official' },
  { id: 'gemini-3-pro', companyId: 'google', name: 'Gemini 3 Pro', date: '2025-11-18', params: '未公开', context: '2M（输出 32K）', modalities: ['文本', '图像', '音频', '视频'], open: false, tags: ['旗舰', 'Agentic'], desc: '当时最强 Gemini：推理、多模态、Agentic 执行与长上下文规划全面升级。', highlights: ['2M 上下文 / 32K 输出', 'Deep Think 深度思考', '同步发布 Antigravity 开发平台'], scores: [], pricing: '', status: 'released', confidence: 'official', source: 'https://blog.google/innovation-and-ai/models-and-research/gemini-models/' },
  { id: 'gemini-3-1-pro', companyId: 'google', name: 'Gemini 3.1 Pro', date: '2026-02-19', params: '未公开', context: '2M', modalities: ['文本', '图像', '音频', '视频'], open: false, tags: ['旗舰'], desc: '现役旗舰：核心智能升级，复杂任务与动态应用构建更强，全产品线铺开。', highlights: ['3 Pro 于 2026-03 退役后接棒', 'App/NotebookLM/API 全渠道'], scores: [], pricing: '', status: 'released', confidence: 'official', source: 'https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-1-pro/' },
  { id: 'gemini-3-5-pro', companyId: 'google', name: 'Gemini 3.5 Pro', date: '2026-07', params: '未公开', context: '未公开', modalities: ['文本', '图像'], open: false, tags: ['旗舰'], desc: '传闻已进入企业预览，尚未公开发布。', highlights: ['传企业预览中'], scores: [], pricing: '', status: 'rumor', confidence: 'community' },

  /* ============ xAI ============ */
  { id: 'grok-1', companyId: 'xai', name: 'Grok-1', date: '2023-11-04', params: '314B', context: '8K', modalities: ['文本'], open: true, tags: ['早期'], desc: '接入 X 平台实时信息的首个 Grok，"有点幽默"的人设。2024-03 开源权重。', highlights: ['X 实时数据流', '314B 权重开源'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'grok-1-5', companyId: 'xai', name: 'Grok-1.5', date: '2024-03-29', params: '未公开', context: '128K', modalities: ['文本'], open: false, tags: ['早期'], desc: '上下文扩至 128K，数学与推理能力提升。', highlights: ['128K 上下文'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'grok-1-5v', companyId: 'xai', name: 'Grok-1.5V', date: '2024-04-04', params: '未公开', context: '128K', modalities: ['文本', '图像'], open: false, tags: ['多模态'], desc: '视觉版：文档、图表、截图与照片理解。', highlights: ['多学科视觉推理'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'grok-2', companyId: 'xai', name: 'Grok-2 / 2 mini', date: '2024-08-13', params: '未公开', context: '128K', modalities: ['文本', '图像'], open: false, tags: ['旗舰'], desc: '加入图像生成，深度集成 X 平台。', highlights: ['图像生成', 'X 平台原生体验'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'grok-3', companyId: 'xai', name: 'Grok-3', date: '2025-02-18', params: '未公开（约 20 万卡 Colossus 训练）', context: '1M', modalities: ['文本', '图像'], open: false, tags: ['推理', '旗舰'], desc: '"聪明十倍"：AIME 首刷超 GPT-4o，同步推出 DeepSearch。', highlights: ['20 万 H100 级集群', 'Think 思考模式', 'DeepSearch'], scores: [{ name: 'AIME（cons@64）', value: '93' }], pricing: '', status: 'released', confidence: 'official' },
  { id: 'grok-4', companyId: 'xai', name: 'Grok-4 / 4 Heavy', date: '2025-07-09', params: '未公开', context: '256K', modalities: ['文本', '图像'], open: false, tags: ['推理', '旗舰'], desc: '多代理并行的 Heavy 版：在 ARC-AGI-2 上首次取得显著得分。', highlights: ['ARC-AGI-2 15.9%（Heavy）', 'HLE 44.4%', 'Voice 语音模式'], scores: [{ name: 'HLE', value: '44.4%' }, { name: 'ARC-AGI-2', value: '15.9%' }], pricing: '', status: 'released', confidence: 'official' },
  { id: 'grok-4-1', companyId: 'xai', name: 'Grok 4.1', date: '2025-11-17', params: '未公开', context: '2M', modalities: ['文本', '图像'], open: false, tags: ['旗舰'], desc: '现役旗舰：情感智商与长对话体验大幅提升，API 定价友好。', highlights: ['EQ 情感智能升级', 'grok.com / X / 移动端全覆盖'], scores: [], pricing: '输入 $2 / 输出 $6（每百万 tokens）', status: 'released', confidence: 'official', source: 'https://x.ai/news/grok-4-1' },
  { id: 'grok-5', companyId: 'xai', name: 'Grok 5', date: '2026', params: '未公开', context: '未公开', modalities: ['文本'], open: false, tags: ['旗舰'], desc: '训练中（2025-10 启动）：官方称目标"AGI 级"，多次跳票尚未发布。', highlights: ['10 万卡级训练', '马斯克称"crushingly good"'], scores: [], pricing: '', status: 'preview', confidence: 'media' },

  /* ============ Meta ============ */
  { id: 'llama-1', companyId: 'meta', name: 'LLaMA 1', date: '2023-02-24', params: '7B/13B/33B/65B', context: '2K', modalities: ['文本'], open: true, tags: ['早期', '开源'], desc: '以研究许可开放权重，直接点燃了全球开源 LLM 社区。', highlights: ['小参数高质量', '奠定 Meta 开源路线'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'llama-2', companyId: 'meta', name: 'Llama 2', date: '2023-07-18', params: '7B/13B/70B', context: '4K', modalities: ['文本'], open: true, tags: ['开源'], desc: '首个可商用的开源大模型，一夜之间成为创业公司标配底座。', highlights: ['免费商用', '对话版 Chat 版本'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'llama-3', companyId: 'meta', name: 'Llama 3', date: '2024-04-18', params: '8B/70B', context: '8K', modalities: ['文本'], open: true, tags: ['开源'], desc: '15T tokens 重训，8B/70B 性能对齐 GPT-4 级。', highlights: ['数据质量跃升', 'Meta AI 助手全面集成'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'llama-3-1', companyId: 'meta', name: 'Llama 3.1', date: '2024-07-23', params: '8B/70B/405B', context: '128K', modalities: ['文本'], open: true, tags: ['开源', '旗舰'], desc: '405B 开源旗舰首次"追平"闭源 GPT-4o / Claude 3.5 Sonnet。', highlights: ['405B 当时最强开源', '128K 上下文', '生态工具链成熟'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'llama-3-2', companyId: 'meta', name: 'Llama 3.2', date: '2024-09-25', params: '1B/3B/11B/90B', context: '128K', modalities: ['文本', '图像'], open: true, tags: ['开源', '端侧'], desc: '轻量端侧 1B/3B + 视觉 11B/90B，补齐多模态与手机端。', highlights: ['端侧可跑', '视觉模型开源'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'llama-3-3', companyId: 'meta', name: 'Llama 3.3', date: '2024-12-06', params: '70B', context: '128K', modalities: ['文本'], open: true, tags: ['开源'], desc: '70B 达到 3.1 405B 水准，开源性价比之王。', highlights: ['70B=405B 效果', '多语言增强'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'llama-4-scout', companyId: 'meta', name: 'Llama 4 Scout', date: '2025-04-05', params: '17B 激活 / 16 专家（约 109B 总参）', context: '10M', modalities: ['文本', '图像'], open: true, tags: ['开源', '多模态'], desc: '首批原生多模态 MoE，单卡 H100 可跑，上下文高达 1000 万。', highlights: ['10M token 上下文', '单 H100 部署', 'iRoPE 架构'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'llama-4-maverick', companyId: 'meta', name: 'Llama 4 Maverick', date: '2025-04-05', params: '17B 激活 / 128 专家（约 400B 总参）', context: '1M', modalities: ['文本', '图像'], open: true, tags: ['开源', '旗舰'], desc: 'MoE 旗舰：性能对标 GPT-4o 与 DeepSeek-V3。', highlights: ['128 专家 MoE', '原生多模态'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'llama-4-behemoth', companyId: 'meta', name: 'Llama 4 Behemoth', date: '2025-04', params: '约 2 万亿（28B 激活/16 专家）', context: '未公开', modalities: ['文本', '图像'], open: false, tags: ['预告'], desc: '约 2T 参数的"教师模型"，2025 年预告后持续跳票。', highlights: ['2T 级 MoE 预告'], scores: [], pricing: '', status: 'preview', confidence: 'official' },
  { id: 'llama-glimmer', companyId: 'meta', name: 'Llama Glimmer', date: '2026', params: '30B', context: '未公开', modalities: ['文本'], open: true, tags: ['开源', '端侧', 'Agent'], desc: '官方开发者页面列出的 30B 开源模型，专为本地 Agent 工作流优化。', highlights: ['单台 Mac/PC 可跑', '本地 Agent 场景'], scores: [], pricing: '', status: 'released', confidence: 'media' },

  /* ============ 字节跳动·豆包 ============ */
  { id: 'skylark', companyId: 'bytedance', name: '云雀大模型（Skylark）', date: '2023-08-17', params: '未公开', context: '16K', modalities: ['文本'], open: false, tags: ['早期'], desc: '字节首批通过备案的自研大模型，豆包家族的前身。', highlights: ['首批过审备案'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'doubao-1', companyId: 'bytedance', name: '豆包大模型家族（Doubao Pro/Lite）', date: '2024-05-15', params: '未公开', context: '128K', modalities: ['文本', '图像'], open: false, tags: ['家族', '低价'], desc: '火山引擎正式发布"豆包"品牌，0.8 厘/千 tokens 的定价掀起国内价格战。', highlights: ['0.0008 元/千 tokens', '50+ 字节内部业务验证'], scores: [], pricing: '0.8 厘 / 千 tokens 起', status: 'released', confidence: 'official' },
  { id: 'doubao-1-5', companyId: 'bytedance', name: 'Doubao-1.5-Pro', date: '2025-01-22', params: '稀疏 MoE（7.1B 激活）', context: '256K', modalities: ['文本'], open: false, tags: ['旗舰'], desc: '"自学密度"稀疏 MoE 架构，综合性能对标 GPT-4o。', highlights: ['高密度稀疏 MoE', '推理成本大幅优化'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'doubao-1-6', companyId: 'bytedance', name: 'Doubao-1.6 / Seed 1.6', date: '2025-06-11', params: '未公开（MoE）', context: '256K', modalities: ['文本', '图像', '音频', '视频'], open: false, tags: ['全模态', '推理'], desc: '全模态 + 深度思考统一：一个模型家族覆盖对话/语音/视觉/编程。', highlights: ['全模态理解', '深度思考模式', '火山方舟 MCP 生态'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'doubao-2', companyId: 'bytedance', name: 'Doubao-Seed-2.0（Pro/Lite/Mini/Code）', date: '2026-02-14', params: '未公开', context: '未公开', modalities: ['文本', '图像', '音频'], open: false, tags: ['旗舰', 'Agent'], desc: '豆包发布两年来首次跨代升级：定位"多模态 Agent 生产级模型"。', highlights: ['生产级 Agent 执行力', 'Pro/Lite/Mini/Code 四版本', '同步发布 Seedance 2.0 视频、Seedream 5.0 图像'], scores: [], pricing: 'Coding/Agent 模型输入约 6 元/百万 tokens', status: 'released', confidence: 'official' },
  { id: 'doubao-2-lite', companyId: 'bytedance', name: 'Seed 2.0 Lite（全模态升级）', date: '2026-04-28', params: '未公开', context: '未公开', modalities: ['文本', '图像', '音频', '视频'], open: false, tags: ['全模态'], desc: '豆包系列首款全模态理解模型：视频/图像/音频/文本原生统一理解。', highlights: ['原生统一全模态', 'Agent/GUI 能力升级'], scores: [], pricing: '', status: 'released', confidence: 'official' },

  /* ============ 阿里·通义 Qwen ============ */
  { id: 'qwen-1', companyId: 'alibaba', name: 'Qwen（通义千问）', date: '2023-08-03', params: '7B/14B/72B', context: '8K/32K', modalities: ['文本'], open: true, tags: ['早期', '开源'], desc: '阿里自研 LLM 起步，72B 开源后成为当时最强中文开源模型之一。', highlights: ['中文开源标杆', '全尺寸开放'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'qwen-1-5', companyId: 'alibaba', name: 'Qwen1.5', date: '2024-02-05', params: '0.5B~110B', context: '32K', modalities: ['文本'], open: true, tags: ['开源'], desc: '六种规格 + 110B，成为 Hugging Face 生态最热门开源家族之一。', highlights: ['生态爆发起点'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'qwen-2', companyId: 'alibaba', name: 'Qwen2', date: '2024-06-07', params: '0.5B~72B', context: '128K', modalities: ['文本'], open: true, tags: ['开源'], desc: '多语言与代码能力升级，Apache 2.0 协议彻底商用友好。', highlights: ['Apache 2.0', '29 种语言'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'qwen-2-5', companyId: 'alibaba', name: 'Qwen2.5', date: '2024-09-19', params: '0.5B~72B', context: '128K', modalities: ['文本'], open: true, tags: ['开源'], desc: '上百个尺寸/变体全面覆盖，72B 超越 Llama-3-70B。', highlights: ['全尺寸矩阵', '数学/代码专项版'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'qwq-32b', companyId: 'alibaba', name: 'QwQ-32B', date: '2025-03-06', params: '32B', context: '131K', modalities: ['文本'], open: true, tags: ['推理', '开源'], desc: '小参数推理黑马：32B 效果对标 671B 的 R1。', highlights: ['RL 规模化', 'Apache 2.0'], scores: [{ name: 'AIME 2024', value: '79.5%' }], pricing: '', status: 'released', confidence: 'official' },
  { id: 'qwen3', companyId: 'alibaba', name: 'Qwen3（235B-A22B）', date: '2025-04-29', params: '0.6B~235B（激活 22B）', context: '128K', modalities: ['文本'], open: true, tags: ['开源', '推理'], desc: '思考/非思考双模式统一，支持 119 种语言，全球开源衍生模型数量第一。', highlights: ['混合思考模式', 'Apache 2.0', '衍生模型生态全球第一'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'qwen3-coder', companyId: 'alibaba', name: 'Qwen3-Coder', date: '2025-07-23', params: '480B（激活 35B）', context: '256K', modalities: ['文本'], open: true, tags: ['编程', '开源'], desc: '开源编程特化旗舰，据 OpenRouter 统计曾登顶全球开源模型用量。', highlights: ['开源编程第一梯队', 'Agentic 编码'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'qwen3-max', companyId: 'alibaba', name: 'Qwen3-Max', date: '2025-09-05', params: '超 1 万亿', context: '256K', modalities: ['文本'], open: false, tags: ['旗舰'], desc: '阿里首个万亿参数闭源旗舰。', highlights: ['万亿参数', 'SWE-bench 69.6'], scores: [{ name: 'SWE-bench Verified', value: '69.6' }], pricing: '', status: 'released', confidence: 'official' },
  { id: 'qwen3-5-plus', companyId: 'alibaba', name: 'Qwen3.5-Plus', date: '2026-02-16', params: '未公开', context: '未公开', modalities: ['文本'], open: false, tags: ['旗舰'], desc: '除夕夜发布的开年旗舰，开启千问 2026 年高频迭代序幕。', highlights: ['2026 迭代序幕'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'qwen3-5-omni', companyId: 'alibaba', name: 'Qwen3.5-Omni-Flash', date: '2026-03', params: '未公开', context: '未公开', modalities: ['文本', '图像', '音频', '视频'], open: false, tags: ['全模态'], desc: '最新一代全模态大模型：文本、图片、音频、音视频统一理解与交互。', highlights: ['四模态统一交互'], scores: [], pricing: '', status: 'released', confidence: 'media' },
  { id: 'qwen3-7-max', companyId: 'alibaba', name: 'Qwen3.7-Max-Preview', date: '2026-05-20', params: '万亿级 MoE', context: '未公开', modalities: ['文本'], open: false, tags: ['旗舰', '预览'], desc: '阿里云峰会发布：万亿参数 MoE 预览版，同场还有 3.7-Plus-Preview。', highlights: ['万亿 MoE', '峰会双旗舰'], scores: [], pricing: '', status: 'preview', confidence: 'official' },
  { id: 'qwen3-8-max', companyId: 'alibaba', name: 'Qwen3.8-Max', date: '2026-08-03', params: '未公开', context: '未公开', modalities: ['文本'], open: false, tags: ['旗舰'], desc: '当前千问闭源旗舰，基于 Qwen3.5 架构持续迭代。', highlights: ['8 月最新旗舰'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'qwen3-8-2t', companyId: 'alibaba', name: 'Qwen3.8-2.4T-A95B', date: '2026-08', params: '总参 2.4 万亿 / 激活 950 亿', context: '未公开', modalities: ['文本'], open: true, tags: ['开源', '旗舰'], desc: '最新旗舰开源版：稀疏 MoE + 混合注意力，全球参数量最大的开源模型之一。', highlights: ['2.4T 总参开源', '混合注意力机制'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'qwen3-8-flash', companyId: 'alibaba', name: 'Qwen3.8-Flash', date: '2026-08', params: '125B MoE', context: '未公开', modalities: ['文本'], open: true, tags: ['开源', '轻量'], desc: '开源轻量款：训练成本仅为前代的 1/9。', highlights: ['成本 1/9', 'MoE 轻量'], scores: [], pricing: '', status: 'released', confidence: 'official' },

  /* ============ 深度求索 DeepSeek ============ */
  { id: 'deepseek-coder', companyId: 'deepseek', name: 'DeepSeek Coder / LLM', date: '2023-11-01', params: '1.3B~33B', context: '16K', modalities: ['文本'], open: true, tags: ['早期', '开源'], desc: '代码 + 通用双线开源起步，MIT 协议。', highlights: ['MIT 协议', '代码模型出圈'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'deepseek-v2', companyId: 'deepseek', name: 'DeepSeek-V2', date: '2024-05-06', params: '236B 总参 / 21B 激活', context: '128K', modalities: ['文本'], open: true, tags: ['架构创新'], desc: 'MLA + 细粒度 MoE，API 价格降到同类 1/100，被称为"价格屠夫"。', highlights: ['MLA 多头潜在注意力', '极低推理成本'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'deepseek-v2-5', companyId: 'deepseek', name: 'DeepSeek-V2.5', date: '2024-09-05', params: '236B / 21B 激活', context: '128K', modalities: ['文本'], open: true, tags: ['旗舰'], desc: '融合通用与代码双模型的迭代版本。', highlights: ['通用+代码合并'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'deepseek-v3', companyId: 'deepseek', name: 'DeepSeek-V3', date: '2024-12-26', params: '671B 总参 / 37B 激活', context: '128K', modalities: ['文本'], open: true, tags: ['开源', '旗舰'], desc: '官方披露约 557 万美元级训练成本震动业界，性能对标 GPT-4o / Claude 3.5。', highlights: ['FP8 混合精度训练', '2048 卡 H800 两个月完成', '性价比标杆'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'deepseek-r1', companyId: 'deepseek', name: 'DeepSeek-R1', date: '2025-01-20', params: '671B / 37B 激活', context: '128K', modalities: ['文本'], open: true, tags: ['推理', '里程碑'], desc: '纯强化学习推理模型，MIT 开源，引发硅谷震动与美股波动。', highlights: ['R1-Zero：纯 RL 无 SFT', 'AIME 79.8%', 'MIT 协议可蒸馏'], scores: [{ name: 'AIME 2024', value: '79.8%' }, { name: 'MATH-500', value: '97.3%' }], pricing: '', status: 'released', confidence: 'official' },
  { id: 'r1-0528', companyId: 'deepseek', name: 'R1-0528', date: '2025-05-28', params: '671B / 37B 激活', context: '128K', modalities: ['文本'], open: true, tags: ['推理'], desc: '推理深度升级，AIME 87.5%，逼近 o3-high 水平。', highlights: ['AIME 87.5%', '长思维链'], scores: [{ name: 'AIME 2025', value: '87.5%' }], pricing: '', status: 'released', confidence: 'official' },
  { id: 'deepseek-v3-1', companyId: 'deepseek', name: 'DeepSeek-V3.1', date: '2025-08-21', params: '685B', context: '128K', modalities: ['文本'], open: true, tags: ['混合推理'], desc: '混合思考架构：同一模型内切换思考/非思考模式，Agent 工具调用增强。', highlights: ['一个模型两种模式', 'Agent 编程增强'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'v3-2-exp', companyId: 'deepseek', name: 'DeepSeek-V3.2-Exp', date: '2025-09-29', params: '685B', context: '128K', modalities: ['文本'], open: true, tags: ['架构创新'], desc: 'DSA 稀疏注意力实验版：长上下文服务成本大幅下降，API 价格减半。', highlights: ['DSA 稀疏注意力', 'API 价格减半'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'v3-2', companyId: 'deepseek', name: 'DeepSeek-V3.2', date: '2025-12-01', params: '685B', context: '128K', modalities: ['文本'], open: true, tags: ['开源'], desc: 'V3.2-Exp 转正后的正式版本。', highlights: ['DSA 架构转正'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'deepseek-v4-preview', companyId: 'deepseek', name: 'DeepSeek-V4 预览版', date: '2026-04-24', params: '未公开', context: '1M', modalities: ['文本'], open: true, tags: ['开源', '长文本'], desc: 'V4 预览版上线并开源：全系列百万级上下文，编码能力据报超越 Claude / GPT 系列。', highlights: ['百万级上下文', '编码能力跃迁（据报道）'], scores: [], pricing: '', status: 'released', confidence: 'media' },
  { id: 'deepseek-v4-pro', companyId: 'deepseek', name: 'DeepSeek-V4-Pro', date: '2026-08-13', params: '未公开', context: '1M', modalities: ['文本'], open: undefined, tags: ['旗舰'], desc: 'V4 系列正式版旗舰：与轻量版 V4-Flash 同步上线 APP / 网页 / API。', highlights: ['旗舰 V4-Pro + 轻量 V4-Flash', '新定价方案公布'], scores: [], pricing: '正式版定价方案已公布（见官方）', status: 'released', confidence: 'official', source: 'https://api-docs.deepseek.com/zh-cn/news/news260813' },
  { id: 'v4-flash-vision', companyId: 'deepseek', name: 'DeepSeek-V4-Flash-Vision-Exp', date: '2026-08-21', params: '未公开', context: '1M', modalities: ['文本', '图像'], open: undefined, tags: ['多模态', '实验'], desc: 'DeepSeek 首个多模态视觉理解实验模型，上线 API 平台。', highlights: ['实验性视觉理解', 'DeepSeek 多模态起点'], scores: [], pricing: '', status: 'preview', confidence: 'official' },

  /* ============ 月之暗面 Kimi ============ */
  { id: 'kimi-chat', companyId: 'moonshot', name: 'Kimi Chat', date: '2023-10-09', params: '未公开', context: '20 万汉字', modalities: ['文本'], open: false, tags: ['长文本'], desc: '首个支持 20 万汉字无损上下文的国产助手，"长文本"标签出圈。', highlights: ['20 万字上下文', '长文档问答标杆'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'kimi-2m', companyId: 'moonshot', name: 'Kimi（200 万字内测）', date: '2024-03-18', params: '未公开', context: '200 万汉字', modalities: ['文本'], open: false, tags: ['长文本'], desc: '上下文再涨 10 倍至 200 万字内测，长文本军备竞赛登顶。', highlights: ['当时全球最长上下文'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'kimi-k1-5', companyId: 'moonshot', name: 'Kimi k1.5', date: '2025-01-20', params: '未公开', context: '128K', modalities: ['文本', '图像'], open: false, tags: ['推理'], desc: '多模态推理：o1 级数学/代码/视觉推理（论文公开但未开源）。', highlights: ['多模态 RL', 'AIME 77.5'], scores: [{ name: 'AIME 2024', value: '77.5' }], pricing: '', status: 'released', confidence: 'official' },
  { id: 'kimi-k2', companyId: 'moonshot', name: 'Kimi K2', date: '2025-07-11', params: '1T 总参 / 32B 激活', context: '128K', modalities: ['文本'], open: true, tags: ['开源', 'Agent'], desc: '开源万亿 MoE 黑马：Agentic 数据合成训练，编程与工具调用惊艳。', highlights: ['1T MoE 开源', 'Agentic 能力', '低成本 API'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'kimi-k2-thinking', companyId: 'moonshot', name: 'Kimi K2 Thinking', date: '2025-11-06', params: '1T / 32B 激活', context: '256K', modalities: ['文本'], open: true, tags: ['推理', '开源'], desc: '开源推理旗舰：连续 300 步工具调用，HLE 超 GPT-5。', highlights: ['300+ 步长程 Agent', 'HLE 44.9%'], scores: [{ name: 'HLE', value: '44.9%' }], pricing: '', status: 'released', confidence: 'official' },
  { id: 'kimi-k2-5', companyId: 'moonshot', name: 'Kimi K2.5', date: '2026-01-27', params: '未公开', context: '256K', modalities: ['文本', '图像'], open: true, tags: ['开源', 'Agent'], desc: '被称为"开源大模型转折点"：Agentic 与 GUI 操作全面升级。', highlights: ['开源转折点', 'GUI 操作'], scores: [], pricing: '', status: 'released', confidence: 'media' },
  { id: 'kimi-k2-6', companyId: 'moonshot', name: 'Kimi K2.6', date: '2026-04-21', params: '未公开', context: '256K', modalities: ['文本'], open: true, tags: ['开源'], desc: '迭代开源版本，曾为 Cursor Composer 2 等产品提供底座。', highlights: ['生态底座输出'], scores: [], pricing: '', status: 'released', confidence: 'media' },
  { id: 'kimi-k3', companyId: 'moonshot', name: 'Kimi K3', date: '2026-07-17', params: '2.8 万亿（全新架构）', context: '未公开', modalities: ['文本', '图像'], open: true, tags: ['开源', '旗舰'], desc: '全球参数量最大的开源模型：性能接近 Anthropic 前沿水平，7 月底全面开源。', highlights: ['2.8T 参数、全新架构', '全球最大开源模型', '公司融资估值 315 亿美元'], scores: [], pricing: '', status: 'released', confidence: 'official', source: 'https://www.moonshot.cn/' },

  /* ============ 智谱 GLM ============ */
  { id: 'glm-130b', companyId: 'zhipu', name: 'GLM-130B', date: '2022-08-30', params: '1300 亿', context: '2K', modalities: ['文本'], open: true, tags: ['早期', '开源'], desc: '中英双语开源 1300 亿模型，部署门槛与性价比当时最优。', highlights: ['双语开源', 'ICLR 论文'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'chatglm-6b', companyId: 'zhipu', name: 'ChatGLM-6B', date: '2023-03-14', params: '6B', context: '2K', modalities: ['文本'], open: true, tags: ['开源', '里程碑'], desc: '消费级显卡可跑的中文对话模型，GitHub 星标 4 万+ 的现象级开源。', highlights: ['6G 显存可跑', '国内开源社区启蒙'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'chatglm-2-3', companyId: 'zhipu', name: 'ChatGLM2/3-6B', date: '2023-06-25', params: '6B', context: '32K', modalities: ['文本'], open: true, tags: ['开源'], desc: '性能迭代 + 工具调用（Code Interpreter）能力加入。', highlights: ['32K 上下文', '工具调用'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'glm-4', companyId: 'zhipu', name: 'GLM-4 / GLM-4-Plus', date: '2024-01-16', params: '未公开', context: '128K', modalities: ['文本', '图像'], open: false, tags: ['旗舰'], desc: '全能基座 + All Tools；GLM-4-Plus（2024-08）综合对标 GPT-4o。', highlights: ['All Tools 自动调度', '4-Plus 对标 GPT-4o'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'glm-zero', companyId: 'zhipu', name: 'GLM-Zero-Preview', date: '2024-12-31', params: '未公开', context: '未公开', modalities: ['文本'], open: false, tags: ['推理'], desc: '智谱推理模型初探，数学/代码推理显著提升。', highlights: ['推理路线起点'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'glm-4-5', companyId: 'zhipu', name: 'GLM-4.5 / 4.5-Air', date: '2025-07-28', params: '355B 总参 / 32B 激活', context: '128K', modalities: ['文本'], open: true, tags: ['开源', 'Agent'], desc: '"推理、编码、Agent 三合一"开源旗舰，Agentic 能力进入全球第一梯队。', highlights: ['三能力原生融合', 'MIT 协议', 'Air 版轻量'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'glm-4-6', companyId: 'zhipu', name: 'GLM-4.6', date: '2025-09-30', params: '355B / 32B 激活', context: '200K', modalities: ['文本'], open: true, tags: ['开源', '编程'], desc: '真实编程场景增强，200K 上下文。', highlights: ['200K 上下文', '前端代码表现'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'glm-5', companyId: 'zhipu', name: 'GLM-5', date: '2026-02-11', params: '未公开', context: '未公开', modalities: ['文本'], open: true, tags: ['旗舰', 'Agent'], desc: '新一代旗舰：编程（Coding）与智能体（Agent）能力达到开源领域领先水平。', highlights: ['开源编程/Agent 领先', '2026 开年旗舰'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'glm-5-turbo', companyId: 'zhipu', name: 'GLM-5-Turbo', date: '2026-03-15', params: '未公开', context: '未公开', modalities: ['文本'], open: true, tags: ['Agent'], desc: '面向 Agent 工具调用与 Skills 场景深度优化的基座模型，多步任务更稳。', highlights: ['工具/Skills 调用强化', '多步任务优化'], scores: [], pricing: '', status: 'released', confidence: 'official', source: 'https://docs.bigmodel.cn/cn/update/new-releases' },
  { id: 'glm-5-2', companyId: 'zhipu', name: 'GLM-5.2', date: '2026-06', params: '未公开', context: '未公开', modalities: ['文本'], open: true, tags: ['旗舰'], desc: '2026 年中迭代版本（官方更新记录），后被 GLM-5.3 接棒。', highlights: ['年中迭代'], scores: [{ name: '官方编程基准', value: '23.4%' }], pricing: '', status: 'released', confidence: 'media' },
  { id: 'glm-5-3', companyId: 'zhipu', name: 'GLM-5.3', date: '2026-08-14', params: '未公开', context: '未公开', modalities: ['文本'], open: true, tags: ['旗舰', '编程'], desc: '当前开源编程第一：基座不变，通过极致后训练 Scaling 实现编程与安全能力跃迁。', highlights: ['官方编程基准 34.5%（5.2 为 23.4%）', '复杂软件工程与 Agent 进阶', '平均输出约 9.6 万 token'], scores: [{ name: '官方编程基准', value: '34.5%' }], pricing: '', status: 'released', confidence: 'official', source: 'https://docs.bigmodel.cn/cn/guide/models/text/glm-5.3' },
  { id: 'glm-5-3-flash', companyId: 'zhipu', name: 'GLM-5.3-Flash', date: '2026-08-14', params: '未公开', context: '超长', modalities: ['文本'], open: true, tags: ['架构创新', '轻量'], desc: '首个采用"稀疏注意力 + 线性注意力"混合架构的开源前沿模型。', highlights: ['混合注意力架构首例', '长上下文服务成本大降'], scores: [], pricing: '', status: 'released', confidence: 'official' },

  /* ============ MiniMax ============ */
  { id: 'abab-5-5', companyId: 'minimax', name: 'abab 5.5', date: '2023-06', params: '未公开', context: '16K', modalities: ['文本'], open: false, tags: ['早期'], desc: '国内较早采用 MoE 的大模型，支撑海螺 AI 与 Talkie（星野海外版）。', highlights: ['早期 MoE', 'C 端产品矩阵'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'abab-6-5', companyId: 'minimax', name: 'abab 6.5', date: '2024-04', params: 'MoE', context: '245K', modalities: ['文本'], open: false, tags: ['长文本'], desc: '中文表现达 GPT-4 级，长文本 245K。', highlights: ['245K 长上下文'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'minimax-text-01', companyId: 'minimax', name: 'MiniMax-Text-01', date: '2025-01-15', params: '456B 总参 / 45.9B 激活', context: '4M', modalities: ['文本'], open: false, tags: ['长文本', '架构创新'], desc: '闪电注意力加持：400 万 token 超长上下文。', highlights: ['400 万上下文', 'Lightning Attention'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'minimax-m1', companyId: 'minimax', name: 'MiniMax-M1', date: '2025-06-17', params: '456B / 45.9B 激活', context: '1M', modalities: ['文本'], open: true, tags: ['推理', '开源'], desc: '全球首个开源的大规模混合注意力推理模型，训练成本仅约 512 万美元。', highlights: ['Apache 2.0', '1M 上下文推理', '超低成本训练'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'minimax-m2', companyId: 'minimax', name: 'MiniMax-M2', date: '2025-10-27', params: '230B / 10B 激活', context: '200K', modalities: ['文本'], open: true, tags: ['开源', 'Agent'], desc: '为 Agent 与编程而生：仅 10B 激活即可多语言编程 + 云端本地环境打通。', highlights: ['10B 激活超轻量', 'Agent 原生设计'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'minimax-m2-1', companyId: 'minimax', name: 'MiniMax-M2.1', date: '2025-12', params: '未公开', context: '未公开', modalities: ['文本'], open: true, tags: ['开源', '编程'], desc: '强大多语言编程能力，全面升级代码工程体验（另有 highspeed 版本）。', highlights: ['多语言编程', 'highspeed 高速版'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'minimax-m2-5', companyId: 'minimax', name: 'MiniMax-M2.5', date: '2026-02-12', params: '未公开', context: '未公开', modalities: ['文本'], open: true, tags: ['Agent', '旗舰'], desc: '官方称"全球首个为 Agent 场景原生设计的生产级模型"，直接对标 Claude Opus 4.6。', highlights: ['对标 Claude Opus 4.6', '真全栈交付（后端+数据库）', 'M2.5-highspeed 同步发布、PC 多端部署'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'minimax-m2-7', companyId: 'minimax', name: 'MiniMax-M2.7', date: '2026-03', params: '未公开', context: '未公开', modalities: ['文本'], open: true, tags: ['Agent'], desc: '针对 AI 智能体场景的迭代版本（媒体报道）。', highlights: ['Agent 场景特化'], scores: [], pricing: '', status: 'released', confidence: 'media' },

  /* ============ 腾讯·混元 ============ */
  { id: 'hunyuan-1', companyId: 'tencent', name: '混元大模型（初代）', date: '2023-09-07', params: '未公开（传 MoE 万亿级）', context: '未公开', modalities: ['文本'], open: false, tags: ['早期', '旗舰'], desc: '腾讯自研混元大模型正式亮相，依托微信、腾讯云、腾讯会议等全生态分发，号称"万亿级参数 MoE"（官方未确认细节）。', highlights: ['全生态接入（微信/腾讯云/会议）', '腾讯全身自研技术栈'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'hunyuan-large', companyId: 'tencent', name: 'Hunyuan-Large', date: '2024-11-05', params: '389B 总参 / 52B 激活（MoE）', context: '256K', modalities: ['文本'], open: true, tags: ['开源', 'MoE'], desc: '发布时全球参数规模最大的开源 Transformer MoE 模型，同步开源 Hunyuan-Vision 视觉版。', highlights: ['当时最大开源 MoE', '同步开源视觉版', '长上下文 256K'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'hunyuan-turbo', companyId: 'tencent', name: 'Hunyuan-Turbo', date: '2024-11-05', params: '未公开', context: '256K', modalities: ['文本'], open: false, tags: ['旗舰'], desc: '闭源旗舰 turbo 版：相比前代推理速度提升一倍、成本减半，中文指令跟随与 Agent 能力增强。', highlights: ['推理速度翻倍', '成本减半'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'hunyuan-video', companyId: 'tencent', name: 'HunyuanVideo', date: '2024-12-03', params: '13B', context: '未公开', modalities: ['文本', '视频'], open: true, tags: ['视频生成', '开源'], desc: '开源 13B 视频生成模型：生成质量与动态稳定性对标闭源产品，是当时最强的开源视频生成模型。', highlights: ['13B 视频生成开源', '文生视频对齐闭源水准'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'hunyuan-3d-2', companyId: 'tencent', name: 'Hunyuan3D 2.0', date: '2025-01-21', params: '未公开（DiT 生成流水线）', context: '未公开', modalities: ['文本', '图像'], open: true, tags: ['3D生成', '开源'], desc: '开源 3D 资产生成系统：单图/文字几十秒生成可用 3D 模型（网格 + 纹理），配套 Huanyuan3D 引擎。', highlights: ['文生 3D / 图生 3D 开源', '生成速度秒级'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'hunyuan-turbos', companyId: 'tencent', name: 'Hunyuan-TurboS', date: '2025-02-27', params: '未公开（MoE）', context: '256K', modalities: ['文本'], open: false, tags: ['旗舰', '快思考'], desc: '"快思考"模型：混合专家架构，首字延迟降低 44%，数学/推理与多模态能力同步升级。', highlights: ['快思考低延迟', 'MoE 架构'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'hunyuan-t1', companyId: 'tencent', name: 'Hunyuan-T1', date: '2025-03-21', params: '未公开（Mamba-Transformer 混合架构）', context: '256K', modalities: ['文本'], open: false, tags: ['推理', '里程碑'], desc: '深度思考推理模型：业界首个将 Mamba 架构大规模应用于生产环境的模型，长文本推理成本显著更优。', highlights: ['Mamba-Transformer 混合架构首例', '深度思考对标 R1/T1 代际', '长文本推理成本优化'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'hunyuan-a13b', companyId: 'tencent', name: 'Hunyuan-A13B', date: '2025-06-27', params: '80B 总参 / 13B 激活', context: '256K', modalities: ['文本'], open: true, tags: ['轻量', '开源', 'Agent'], desc: '开源轻量 MoE：13B 激活即达到主流旗舰水准，支持快/慢思考双模式与 Agent 工具调用。', highlights: ['13B 激活轻量高性能', '双模式推理', '端侧友好'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'hunyuan-image-3', companyId: 'tencent', name: 'HunyuanImage 3.0', date: '2025-09-28', params: '80B（MoE）', context: '未公开', modalities: ['文本', '图像'], open: true, tags: ['图像生成', '开源'], desc: '开源 80B 原生多模态文生图模型：发布时参数规模最大的开源图像生成模型，图文联合建模。', highlights: ['80B 开源文生图', '原生多模态统一架构'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'hunyuan-video-15', companyId: 'tencent', name: 'HunyuanVideo 1.5', date: '2025-11-21', params: '8.3B', context: '未公开', modalities: ['文本', '视频'], open: true, tags: ['视频生成', '开源'], desc: '更轻量的开源视频生成模型：8.3B 参数支持高分辨率生成，蒸馏后消费级显卡可跑。', highlights: ['8.3B 轻量高清', '消费级显卡可部署'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'hunyuan-hy3', companyId: 'tencent', name: '混元 HY3', date: '2026-07', params: '未公开', context: '未公开', modalities: ['文本'], open: undefined, tags: ['旗舰'], desc: '腾讯混元新一代旗舰模型。本条为用户指定条目，规格资料待补充（参数/上下文/开源与否），请以官方公告为准。', highlights: ['待补充规格'], scores: [], pricing: '', status: 'released', confidence: 'community' },
  { id: 'hunyuan-hy4', companyId: 'tencent', name: '混元 HY4', date: '2026-09', params: '未公开', context: '未公开', modalities: ['文本'], open: undefined, tags: ['旗舰'], desc: '腾讯混元最新一代旗舰模型（2026-09 发布）。本条为新增条目，规格资料待补充（参数/上下文/开源与否），请以官方公告为准。', highlights: ['待补充规格'], scores: [], pricing: '', status: 'released', confidence: 'community' },
];

/* =====================================================================
 * 结构化 API 定价表 ——「价格榜」模块数据源
 * ---------------------------------------------------------------------
 * 单位：每百万 tokens（官方标准档，不含缓存命中 / 批量 / 长文阶梯折扣）
 * cur: 'USD' 美元 ｜ 'CNY' 人民币；null 表示该向价格未公开
 * key 对应上方 MODELS 的模型 id，页面加载时自动合并到模型 price 字段。
 * ===================================================================== */
const PRICES = {
  /* OpenAI */
  'chatgpt':     { input: 0.5,  output: 1.5, cur: 'USD' },
  'gpt-4':       { input: 30,   output: 60,  cur: 'USD' },
  'gpt-4-turbo': { input: 10,   output: 30,  cur: 'USD' },
  'gpt-4o':      { input: 2.5,  output: 10,  cur: 'USD' },
  'o1':          { input: 15,   output: 60,  cur: 'USD' },
  'o3':          { input: 10,   output: 40,  cur: 'USD', note: '发布价，2025 年内降至 $2/$8' },
  'gpt-4-1':     { input: 2,    output: 8,   cur: 'USD' },
  'gpt-5':       { input: 1.25, output: 10,  cur: 'USD' },
  'gpt-5-1':     { input: 1.25, output: 10,  cur: 'USD' },
  'gpt-5-2':     { input: 1.75, output: 14,  cur: 'USD', note: 'Pro 版 $21/$168' },
  'gpt-5-6':     { input: 5,    output: 30,  cur: 'USD', note: 'Sol 旗舰档；Terra $2.5/$15、Luna $1/$6' },

  /* Anthropic */
  'claude-3':          { input: 15,  output: 75, cur: 'USD', note: 'Opus 档；Sonnet $3/$15、Haiku $0.25/$1.25' },
  'claude-3-5-sonnet': { input: 3,   output: 15, cur: 'USD' },
  'claude-3-5-haiku':  { input: 0.8, output: 4,  cur: 'USD' },
  'claude-3-7':        { input: 3,   output: 15, cur: 'USD' },
  'claude-4':          { input: 15,  output: 75, cur: 'USD', note: 'Opus 4 档；Sonnet 4 $3/$15' },
  'claude-4-5-sonnet': { input: 3,   output: 15, cur: 'USD' },
  'claude-haiku-4-5':  { input: 1,   output: 5,  cur: 'USD' },
  'claude-4-5-opus':   { input: 5,   output: 25, cur: 'USD' },

  /* Google */
  'gemini-1-5':     { input: 1.25, output: 5,   cur: 'USD' },
  'gemini-2':       { input: 0.1,  output: 0.4, cur: 'USD' },
  'gemini-2-5-pro': { input: 1.25, output: 10,  cur: 'USD', note: '≤200K 档' },
  'gemini-3-pro':   { input: 2,    output: 12,  cur: 'USD', note: '≤200K 档' },

  /* xAI */
  'grok-2':   { input: 2, output: 10, cur: 'USD' },
  'grok-3':   { input: 3, output: 15, cur: 'USD' },
  'grok-4':   { input: 3, output: 15, cur: 'USD' },
  'grok-4-1': { input: 2, output: 6,  cur: 'USD' },

  /* 字节跳动 */
  'doubao-1': { input: 0.8, output: null, cur: 'CNY', note: '发布时输入 0.8 厘/千 tokens' },
  'doubao-2': { input: 6,   output: null, cur: 'CNY', note: 'Coding/Agent 模型输入档约 6 元' },

  /* 深度求索 */
  'deepseek-v2':     { input: 1,     output: 2,    cur: 'CNY' },
  'deepseek-v3':     { input: 2,     output: 8,    cur: 'CNY', note: '输入为缓存未命中档' },
  'deepseek-r1':     { input: 4,     output: 16,   cur: 'CNY' },
  'r1-0528':         { input: 4,     output: 16,   cur: 'CNY' },
  'v3-2-exp':        { input: 2,     output: 3,    cur: 'CNY' },
  'v3-2':            { input: 2,     output: 3,    cur: 'CNY', note: '输入为缓存未命中档' },
  'deepseek-v4-pro': { input: 0.435, output: 0.87, cur: 'USD', note: '永久降价 75% 后官方价；第三方平台约 ¥12/¥24' },

  /* 月之暗面 */
  'kimi-k2':          { input: 4,    output: 16,  cur: 'CNY' },
  'kimi-k2-thinking': { input: 4,    output: 16,  cur: 'CNY' },
  'kimi-k3':          { input: null, output: 100, cur: 'CNY', note: '输出约 ¥100/百万（据媒体报道），输入未公开' },

  /* 智谱 */
  'glm-4-5': { input: 4, output: 16, cur: 'CNY' },
  'glm-5-2': { input: 8, output: 28, cur: 'CNY', note: '第三方平台（硅基流动）报价' },

  /* MiniMax */
  'minimax-m1': { input: 0.55, output: 2.44, cur: 'USD' },
  'minimax-m2': { input: 0.3,  output: 1.2,  cur: 'USD' },
};
