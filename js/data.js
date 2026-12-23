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
  { label: 'Mistral AI 官方', url: 'https://mistral.ai/news' },
  { label: '火山引擎（豆包）', url: 'https://www.volcengine.com/product/doubao' },
  { label: '阿里云通义 / 模型上下架', url: 'https://help.aliyun.com/zh/model-studio/newly-released-models' },
  { label: 'DeepSeek API 更新日志', url: 'https://api-docs.deepseek.com/zh-cn/updates/' },
  { label: '月之暗面 Kimi 平台', url: 'https://platform.moonshot.cn/' },
  { label: '智谱 AI 开放文档', url: 'https://docs.bigmodel.cn/cn/update/new-releases' },
  { label: 'MiniMax 开放平台', url: 'https://platform.minimaxi.com/' },
  { label: '腾讯混元官方', url: 'https://tencent.ai/research/hy4' },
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
    desc: '马斯克创办，以超大算力集群 Colossus 快速追赶。Grok 接入 X 平台实时信息流，人设幽默、推理激进；2026 年被 SpaceX 并入（合称 SpaceXAI），Grok 5 之前以 4.x 中间版本高频迭代。',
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
    desc: 'Qwen 开源家族是全球衍生模型数量最多的系列之一，闭源 Qwen-Max 走万亿参数旗舰路线，开源/闭源双线并进；2026-09 官宣 5–10T 参数训练计划与自研 AI 芯片。',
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
  {
    id: 'xiaomi', name: '小米', fullName: '小米（MiMo）', country: 'cn',
    flag: '🇨🇳', region: '国内', logo: '米', color: '#ff6900',
    founded: 2010, website: 'https://www.xiaomi.com',
    desc: '手机/IoT 巨头跨界大模型：MiMo 系列以开源高性价比见长，2026-09 的 MiMo V2.6 Pro 以 AA 智能指数 46 创开源权重历史新高。',
  },
  {
    id: 'mistral', name: 'Mistral AI', fullName: 'Mistral AI（Mistral 5）', country: 'fr',
    flag: '🇫🇷', region: '国外', logo: 'M', color: '#fa520f',
    founded: 2023, website: 'https://mistral.ai',
    desc: '法国开源 AI 公司，以 Apache 2.0 开放权重与高效小模型著称；2026 年与 NVIDIA 联合预训练 Mistral 5 系列（NemoChonks）。',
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
  { id: 'gpt-6-astra', companyId: 'openai', name: 'GPT-6 Astra', date: '2026-09-03', params: '未公开', context: '未公开', modalities: ['文本', '图像'], open: false, tags: ['旗舰', '新一代'], desc: '新一代旗舰 GPT-6 首发：9-1 官宣、9-3 预览上线、9-4 推送 Pro/企业版。官方称其为首个触发"关键"级网络安全能力阈值的模型（ExploitBench 满分，供应商口径），生产版对网络攻击能力做了限制；DevDay 2026 核心主角，Azure Foundry / Bedrock 同步接入。', highlights: ['新一代旗舰首发（预览 + Pro 双轨推送）', '首个触发 OpenAI"关键"网络能力阈值（供应商口径）', 'Azure Foundry / Amazon Bedrock 同步上架'], scores: [{ name: 'ExploitBench', value: '100%（供应商口径）' }], pricing: '输入 $10 / 输出 $50，缓存读 $1 / 缓存写 $12.5（每百万 tokens）', status: 'released', confidence: 'official', source: 'https://openai.com/index/gpt-6-astra' },
  { id: 'gpt-6-sol', companyId: 'openai', name: 'GPT-6 Sol / Luna', date: '2026-09-22', params: '未公开', context: '未公开', modalities: ['文本', '图像'], open: false, tags: ['旗舰', '家族'], desc: 'GPT-6 家族扩容：Sol 为旗舰档（价格约为 Astra 的 1/5），Luna 以 $0.10/$0.50 刷新 OpenAI API 价格地板、低于 DeepSeek 错峰价；ChatGPT Work / Codex / API 全渠道开放，Azure Foundry / Bedrock 日 0 接入。', highlights: ['Sol：旗舰档 $2/$10', 'Luna：$0.10/$0.50 新价格地板（缓存读 $0.01）', '全渠道覆盖 + 云平台日 0 接入'], scores: [], pricing: 'Sol $2/$10 · Luna $0.10/$0.50（每百万 tokens）', status: 'released', confidence: 'official', source: 'https://openai.com/index/introducing-gpt-6-sol-and-luna' },
  { id: 'gpt-6-1-sol', companyId: 'openai', name: 'GPT-6.1 Sol', date: '2026-09-29', params: '未公开', context: '未公开', modalities: ['文本', '图像'], open: false, tags: ['旗舰', '编程'], desc: '9-29 上线的 GPT-6.1 首款：编码与计算机操作（computer use）能力增强，标准 token 价格约为 Astra 的 1/5。', highlights: ['编码 / computer use 增强', '价格约为 Astra 的 1/5'], scores: [], pricing: '约 $2/$10（≈Astra 的 1/5，每百万 tokens）', status: 'released', confidence: 'official', source: 'https://openai.com/index/introducing-gpt-6-sol-and-luna' },
  { id: 'gpt-6-1-astra', companyId: 'openai', name: 'GPT-6.1 Astra（原计划）', date: '2026-09-28', params: '未公开', context: '未公开', modalities: ['文本'], open: false, tags: ['新一代', '搁置'], desc: '原计划 2026 年 10 月发布的 GPT-6.1 Astra：据 Reuters / CNBC 2026-09-28 报道，因内部安全测试未达预期被搁置，不再按计划发布（安全系统负责人 Saachi Jain 确认）。', highlights: ['原定 2026-10 发布', '因安全测试搁置（据报道）'], scores: [], pricing: '', status: 'rumor', confidence: 'media', source: 'https://www.reuters.com/business/openai-shelves-new-ai-model-after-internal-safety-tests-wsj-reports-2026-09-28' },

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
  { id: 'claude-fable-5-1', companyId: 'anthropic', name: 'Claude Fable 5.1 / Mythos 5.1', date: '2026-09-01', params: '未公开', context: '1M（输出 128K）', modalities: ['文本'], open: false, tags: ['旗舰', '超旗舰'], desc: 'Fable 5 正式迭代：同权重双护栏体系——Fable 5.1 标准档与 Mythos 5.1 强化护栏档（限美国机构经 CVP/LSVP/Glasswing 接入）；缓存读降价 75%（$1.00→$0.25），典型工作负载约省 25%；AA 智能指数 66 登顶第一。注意含破坏性变更：移除强制工具调用、思考块单向、前缀绑定。', highlights: ['1M 上下文 / 128K 输出', 'Mythos 5.1：同权重强化护栏版', '缓存读降价 75%，典型负载省 25%', 'AA 智能指数 66（第一）'], scores: [{ name: 'Terminal-Bench 4.0', value: '55.8%（Mythos 60.9%）' }, { name: 'AA 智能指数', value: '66' }], pricing: '输入 $10 / 输出 $50，缓存读 $0.25（每百万 tokens）', status: 'released', confidence: 'official', source: 'https://www.anthropic.com/claude-fable-and-mythos-5-1' },
  { id: 'claude-sonnet-5', companyId: 'anthropic', name: 'Claude Sonnet 5（代号 Fennec）', date: '2026-06-30', params: '未公开', context: '未公开', modalities: ['文本', '图像'], open: false, tags: ['编程', 'Agent'], desc: '社区报道正式发布：Agentic 能力全面超越 Sonnet 4.6，价格仅 Opus 零头。', highlights: ['最强 Agentic Sonnet（据社区）', '性价比极高'], scores: [], pricing: '', status: 'released', confidence: 'community' },
  { id: 'claude-opus-5', companyId: 'anthropic', name: 'Claude Opus 5', date: '2026-07-24', params: '未公开', context: '未公开', modalities: ['文本', '图像'], open: false, tags: ['旗舰'], desc: '社区报道：以一半价格逼近旗舰 Fable 5 的智能水平。', highlights: ['半价旗舰（据社区）'], scores: [], pricing: '传延续 $5/$25 档', status: 'released', confidence: 'community' },
  { id: 'claude-opus-5-5', companyId: 'anthropic', name: 'Claude Opus 5.5', date: '2026-09-22', params: '未公开', context: '未公开', modalities: ['文本', '图像'], open: false, tags: ['旗舰', 'Agent'], desc: 'Opus 线迭代：关键 Agentic 基准超越 Fable 5.1，单工作负载成本约降 40%；价格较 Opus 5 下调 20%，75% 缓存折扣延续。另有 $8/$40 的定价报道，以官方为准。', highlights: ['Agentic 基准超 Fable 5.1（据报道）', '较 Opus 5 降价 20%', '缓存输入 $0.20'], scores: [], pricing: '输入 $4 / 输出 $20（另有 $8/$40 报道，待核实；每百万 tokens）', status: 'released', confidence: 'media' },
  { id: 'claude-sonnet-5-5', companyId: 'anthropic', name: 'Claude Sonnet 5.5', date: '2026-09-28', params: '未公开', context: '未公开', modalities: ['文本', '图像'], open: false, tags: ['编程', 'Agent'], desc: 'Sonnet 线新旗舰：较 Sonnet 5 快 30%+，多数工作最高省 30%（价格维持 $2/$10 不变）；缓存读 $0.20；Vals 指数 66 个模型中排名第 2。Haiku 5.5 后续推出。', highlights: ['同价提速 30%+ / 省 30%', '输出效率优化', 'Vals Index #2（66 模型中）'], scores: [], pricing: '输入 $2 / 输出 $10，缓存读 $0.20（每百万 tokens）', status: 'released', confidence: 'official', source: 'https://www.anthropic.com/claude-sonnet-5-5' },
  { id: 'claude-haiku-5-5', companyId: 'anthropic', name: 'Claude Haiku 5.5', date: '2026-10-07', params: '未公开', context: '未公开', modalities: ['文本'], open: false, tags: ['轻量'], desc: '官方发布：主打速度，面向摘要、子代理（subagents）与浏览器操作等高频场景。', highlights: ['速度优先', '摘要 / 子代理 / 浏览器使用'], scores: [], pricing: '', status: 'released', confidence: 'official', source: 'https://www.anthropic.com/news' },

  /* ============ Google DeepMind ============ */
  { id: 'gemini-1', companyId: 'google', name: 'Gemini 1.0（Ultra/Pro/Nano）', date: '2023-12-06', params: '未公开', context: '32K', modalities: ['文本', '图像', '音频', '视频'], open: false, tags: ['多模态', '里程碑'], desc: '原生多模态起步，Ultra 首次在 MMLU 上超越人类专家。', highlights: ['MMLU 90.0%', '三档产品线'], scores: [{ name: 'MMLU', value: '90.0%' }], pricing: '', status: 'released', confidence: 'official' },
  { id: 'gemini-1-5', companyId: 'google', name: 'Gemini 1.5 Pro', date: '2024-02-15', params: '未公开（MoE）', context: '128K→2M', modalities: ['文本', '图像', '音频', '视频'], open: false, tags: ['长文本'], desc: '百万级上下文引爆长视频/长文档场景，MoE 架构。', highlights: ['1M~2M 上下文', 'MoE 架构', '视频理解标杆'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'gemini-2', companyId: 'google', name: 'Gemini 2.0 Flash', date: '2024-12-11', params: '未公开', context: '1M', modalities: ['文本', '图像', '音频'], open: false, tags: ['Agent', '多模态'], desc: '"Agent 时代"原型：原生工具调用、原生图像/语音输出。', highlights: ['原生工具使用', 'Multimodal Live 实时流'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'gemini-2-5-pro', companyId: 'google', name: 'Gemini 2.5 Pro', date: '2025-03-25', params: '未公开', context: '1M', modalities: ['文本', '图像', '音频', '视频'], open: false, tags: ['推理', '旗舰'], desc: '"会思考"的 Pro：发布即登顶 LMArena，编程数学大涨。', highlights: ['LMArena 登顶', '思考预算可调', 'GPQA 86.4%'], scores: [{ name: 'GPQA Diamond', value: '86.4%' }], pricing: '', status: 'released', confidence: 'official' },
  { id: 'gemini-3-pro', companyId: 'google', name: 'Gemini 3 Pro', date: '2025-11-18', params: '未公开', context: '2M（输出 32K）', modalities: ['文本', '图像', '音频', '视频'], open: false, tags: ['旗舰', 'Agentic'], desc: '当时最强 Gemini：推理、多模态、Agentic 执行与长上下文规划全面升级。', highlights: ['2M 上下文 / 32K 输出', 'Deep Think 深度思考', '同步发布 Antigravity 开发平台'], scores: [], pricing: '', status: 'released', confidence: 'official', source: 'https://blog.google/innovation-and-ai/models-and-research/gemini-models/' },
  { id: 'gemini-3-1-pro', companyId: 'google', name: 'Gemini 3.1 Pro', date: '2026-02-19', params: '未公开', context: '2M', modalities: ['文本', '图像', '音频', '视频'], open: false, tags: ['旗舰'], desc: '现役旗舰：核心智能升级，复杂任务与动态应用构建更强，全产品线铺开。', highlights: ['3 Pro 于 2026-03 退役后接棒', 'App/NotebookLM/API 全渠道'], scores: [], pricing: '', status: 'released', confidence: 'official', source: 'https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-1-pro/' },
  { id: 'gemini-3-flash', companyId: 'google', name: 'Gemini 3 Flash', date: '2025-11', params: '未公开', context: '未公开', modalities: ['文本', '图像', '音频', '视频'], open: false, tags: ['轻量', '全模态'], desc: '与 Gemini 3 Pro 同期推出的 Flash 款（官方 API 文档收录，当前标注预览/新发布档），主打快速与经济。', highlights: ['Flash 线 3 代起点', '官方 API 文档收录'], scores: [], pricing: '', status: 'released', confidence: 'official', source: 'https://ai.google.dev/gemini-api/docs/models' },
  { id: 'gemini-3-1-flash-lite', companyId: 'google', name: 'Gemini 3.1 Flash-Lite', date: '2025-12', params: '未公开', context: '未公开', modalities: ['文本', '图像'], open: false, tags: ['轻量'], desc: 'Flash-Lite 轻量子线稳定版（官方 API 文档稳定名单），面向低成本高频调用。', highlights: ['轻量子线稳定版'], scores: [], pricing: '', status: 'released', confidence: 'official', source: 'https://ai.google.dev/gemini-api/docs/models' },
  { id: 'gemini-3-5-flash', companyId: 'google', name: 'Gemini 3.5 Flash', date: '2026-02', params: '未公开', context: '未公开', modalities: ['文本', '图像', '音频', '视频'], open: false, tags: ['轻量', '全模态'], desc: '3.5 代 Flash 稳定版（官方 API 文档稳定名单），性能与速度再平衡。', highlights: ['Flash 稳定线迭代'], scores: [], pricing: '', status: 'released', confidence: 'official', source: 'https://ai.google.dev/gemini-api/docs/models' },
  { id: 'gemini-3-5-flash-lite', companyId: 'google', name: 'Gemini 3.5 Flash-Lite', date: '2026-02', params: '未公开', context: '未公开', modalities: ['文本', '图像'], open: false, tags: ['轻量'], desc: '与 3.5 Flash 同期的 Lite 子档稳定版（官方 API 文档稳定名单），极致性价比。', highlights: ['Lite 子档'], scores: [], pricing: '', status: 'released', confidence: 'official', source: 'https://ai.google.dev/gemini-api/docs/models' },
  { id: 'gemini-3-6-flash', companyId: 'google', name: 'Gemini 3.6 Flash', date: '2026-05', params: '未公开', context: '未公开', modalities: ['文本', '图像', '音频', '视频'], open: false, tags: ['轻量', '全模态'], desc: '3.6 代 Flash 稳定版（官方 API 文档稳定名单），高频迭代中的一环。', highlights: ['Flash 稳定线迭代'], scores: [], pricing: '', status: 'released', confidence: 'official', source: 'https://ai.google.dev/gemini-api/docs/models' },
  { id: 'gemini-3-7-flash', companyId: 'google', name: 'Gemini 3.7 Flash', date: '2026-07', params: '未公开', context: '未公开', modalities: ['文本', '图像', '音频', '视频'], open: false, tags: ['轻量', '全模态'], desc: '3.7 代 Flash 稳定版（官方 API 文档稳定名单），3.8 发布前的现役主力 Flash。', highlights: ['Flash 主力稳定版'], scores: [], pricing: '', status: 'released', confidence: 'official', source: 'https://ai.google.dev/gemini-api/docs/models' },
  { id: 'gemini-3-5-pro', companyId: 'google', name: 'Gemini 3.5 Pro', date: '2026-07', params: '未公开', context: '未公开', modalities: ['文本', '图像'], open: false, tags: ['旗舰'], desc: '传闻已进入企业预览，尚未公开发布。', highlights: ['传企业预览中'], scores: [], pricing: '', status: 'rumor', confidence: 'community' },
  { id: 'gemini-3-8-flash', companyId: 'google', name: 'Gemini 3.8 Flash', date: '2026-09-02', params: '未公开', context: '未公开', modalities: ['文本', '图像', '音频', '视频'], open: false, tags: ['轻量', '全模态'], desc: 'Gemini Flash 线最新稳定版（代号 Skimaki，2026-09-02 发布）：推理与多模态升级，终端任务执行 Terminal-Bench 2.1 从 81.6 升至 90.8，输出 302–313 tok/s；促销价 $0.75/$3.75 至 2026-12-31，之后恢复 $1.50/$7.50。', highlights: ['Terminal-Bench 2.1: 90.8（前代 81.6）', '302–313 tok/s 高吞吐', '促销价 $0.75/$3.75（2026 年内）'], scores: [], pricing: '促销 $0.75/$3.75（至 2026-12-31，之后 $1.50/$7.50；每百万 tokens）', status: 'released', confidence: 'official', source: 'https://ai.google.dev/gemini-api/docs/models' },
  { id: 'gemini-3-8-flash-cyber', companyId: 'google', name: 'Gemini 3.8 Flash Cyber', date: '2026-09-02', params: '未公开', context: '未公开', modalities: ['文本'], open: false, tags: ['安全', '专用'], desc: '面向网络安全防御者的特化版本（与 3.8 Flash 同日发布）：仅限防御用途，经新设立的 Fairwind 项目审核开放；Chrome 评测中正确补丁数量为标准版 2.6 倍，但多语言安全性下降 5.4 分。', highlights: ['防御者专用（Fairwind 项目 gated）', '正确补丁 2.6×（Chrome 评测）', '与 OpenAI"防御者专用"路线呼应'], scores: [], pricing: '', status: 'released', confidence: 'media' },
  { id: 'gemini-omni-flash', companyId: 'google', name: 'Gemini Omni Flash（1.1）', date: '2026-09', params: '未公开', context: '未公开', modalities: ['文本', '视频'], open: false, tags: ['视频生成', '全模态'], desc: 'Google 官方 API 文档新收录的视频生成/编辑模型（gemini-omni-1.1-flash，2026-09 标注新发布）；定位与规格以官方为准。', highlights: ['官方 API 文档新收录', '视频生成/编辑'], scores: [], pricing: '', status: 'released', confidence: 'official', source: 'https://ai.google.dev/gemini-api/docs/models' },
  { id: 'gemini-4-argon', companyId: 'google', name: 'Gemini 4（Argon）', date: '2026-10', params: '未公开', context: '1M（长解码最高 1M tokens）', modalities: ['文本', '图像'], open: false, tags: ['旗舰', '推理', '新一代'], desc: 'Google 官方 API 文档（2026-10-28 更新）列出的 Gemini 4 系列旗舰推理模型（gemini-4-argon，稳定版）：1M 上下文窗口，长解码最高 1M tokens；参数量与具体发布时间尚未披露，日期暂记 2026-10。', highlights: ['稳定版旗舰推理模型（官方文档）', '1M 上下文 · 长解码最高 1M tokens', '参数量与发布时间待披露'], scores: [], pricing: '', status: 'released', confidence: 'official', source: 'https://ai.google.dev/gemini-api/docs/models' },

  /* ============ xAI ============ */
  { id: 'grok-1', companyId: 'xai', name: 'Grok-1', date: '2023-11-04', params: '314B', context: '8K', modalities: ['文本'], open: true, tags: ['早期'], desc: '接入 X 平台实时信息的首个 Grok，"有点幽默"的人设。2024-03 开源权重。', highlights: ['X 实时数据流', '314B 权重开源'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'grok-1-5', companyId: 'xai', name: 'Grok-1.5', date: '2024-03-29', params: '未公开', context: '128K', modalities: ['文本'], open: false, tags: ['早期'], desc: '上下文扩至 128K，数学与推理能力提升。', highlights: ['128K 上下文'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'grok-1-5v', companyId: 'xai', name: 'Grok-1.5V', date: '2024-04-04', params: '未公开', context: '128K', modalities: ['文本', '图像'], open: false, tags: ['多模态'], desc: '视觉版：文档、图表、截图与照片理解。', highlights: ['多学科视觉推理'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'grok-2', companyId: 'xai', name: 'Grok-2 / 2 mini', date: '2024-08-13', params: '未公开', context: '128K', modalities: ['文本', '图像'], open: false, tags: ['旗舰'], desc: '加入图像生成，深度集成 X 平台。', highlights: ['图像生成', 'X 平台原生体验'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'grok-3', companyId: 'xai', name: 'Grok-3', date: '2025-02-18', params: '未公开（约 20 万卡 Colossus 训练）', context: '1M', modalities: ['文本', '图像'], open: false, tags: ['推理', '旗舰'], desc: '"聪明十倍"：AIME 首刷超 GPT-4o，同步推出 DeepSearch。', highlights: ['20 万 H100 级集群', 'Think 思考模式', 'DeepSearch'], scores: [{ name: 'AIME（cons@64）', value: '93' }], pricing: '', status: 'released', confidence: 'official' },
  { id: 'grok-4', companyId: 'xai', name: 'Grok-4 / 4 Heavy', date: '2025-07-09', params: '未公开', context: '256K', modalities: ['文本', '图像'], open: false, tags: ['推理', '旗舰'], desc: '多代理并行的 Heavy 版：在 ARC-AGI-2 上首次取得显著得分。', highlights: ['ARC-AGI-2 15.9%（Heavy）', 'HLE 44.4%', 'Voice 语音模式'], scores: [{ name: 'HLE', value: '44.4%' }, { name: 'ARC-AGI-2', value: '15.9%' }], pricing: '', status: 'released', confidence: 'official' },
  { id: 'grok-4-1', companyId: 'xai', name: 'Grok 4.1', date: '2025-11-17', params: '未公开', context: '2M', modalities: ['文本', '图像'], open: false, tags: ['旗舰'], desc: '现役旗舰：情感智商与长对话体验大幅提升，API 定价友好。', highlights: ['EQ 情感智能升级', 'grok.com / X / 移动端全覆盖'], scores: [], pricing: '输入 $2 / 输出 $6（每百万 tokens）', status: 'released', confidence: 'official', source: 'https://x.ai/news/grok-4-1' },
  { id: 'grok-4-5', companyId: 'xai', name: 'Grok 4.5', date: '2026-07-16', params: '未公开（传 1.5T 级）', context: '未公开', modalities: ['文本', '图像'], open: false, tags: ['旗舰', '编程'], desc: '"SpaceXAI 最聪明的模型"：主打编程、Agentic 任务与知识工作，$2/$6 高性价比定价。', highlights: ['编程 / Agentic 定位', '$2/$6 高性价比'], scores: [], pricing: '输入 $2 / 输出 $6（每百万 tokens）', status: 'released', confidence: 'official', source: 'https://x.ai/news/grok-4-5' },
  { id: 'grok-4-6', companyId: 'xai', name: 'Grok 4.6', date: '2026-08-12', params: '未公开（传 1.5T 级）', context: '500K', modalities: ['文本', '图像'], open: false, tags: ['旗舰', '多模态'], desc: '上下文扩至 500K 并增强多模态，进入 GitHub Copilot；2026-09-21 上架 Amazon Bedrock（$2/$6）。', highlights: ['500K 上下文', 'GitHub Copilot 接入', 'Amazon Bedrock 上架'], scores: [], pricing: '输入 $2 / 输出 $6（每百万 tokens）', status: 'released', confidence: 'media' },
  { id: 'grok-4-7', companyId: 'xai', name: 'Grok 4.7', date: '2026-09-21', params: '未公开', context: '500K', modalities: ['文本', '图像'], open: false, tags: ['旗舰', '编程'], desc: 'Grok 4.x 线编程特化迭代：更强的自我检查（self-checking）能力，500K 上下文；同期进入 GitHub Copilot。Grok 5 之前的关键中间版本。', highlights: ['编程特化 + 更强自检', '500K 上下文', 'GitHub Copilot 接入'], scores: [], pricing: '输入 $3.20 / 输出 $9.60（每百万 tokens）', status: 'released', confidence: 'official', source: 'https://x.ai/news' },
  { id: 'grok-5', companyId: 'xai', name: 'Grok 5', date: '2026', params: '未公开（传 10T 级）', context: '未公开', modalities: ['文本'], open: false, tags: ['旗舰'], desc: '训练中（2025-10 启动），官方称目标"AGI 级"，至今未发布。期间以 4.5→4.7 中间版本保持迭代；马斯克已预告 Grok 4.8（2.5T 参数、C++ 新训练栈）与 4.9（目标"Astra/Fable 级"），最终版无明确日期。', highlights: ['10 万卡级训练（Colossus 2 有 7 个模型在训）', '4.8 已官宣 2.5T 参数（未发布）', '马斯克称"crushingly good"'], scores: [], pricing: '', status: 'preview', confidence: 'media' },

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
  { id: 'muse-spark-1-3', companyId: 'meta', name: 'Muse Spark 1.3', date: '2026-09-02', params: '未公开', context: '未公开', modalities: ['文本'], open: false, tags: ['旗舰', '新一代'], desc: 'Meta Muse 系列最新旗舰：混合均价约 $0.10/百万 tokens，跻身最便宜的前五模型；较 1.2 版减少约 20% 工具调用、25% token 消耗（Agentic 效率导向）。"Max reasoning" 模式因安全测试暂缓上线，开放权重版已列入路线图。', highlights: ['混合均价约 $0.10/百万（最便宜前五）', '工具调用 -20% / tokens -25%', '开放权重版在路线图上'], scores: [], pricing: '混合均价约 $0.10 / 百万 tokens', status: 'released', confidence: 'media' },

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
  { id: 'qwen3-8-max', companyId: 'alibaba', name: 'Qwen3.8-Max', date: '2026-08-03', params: '未公开（2.4T 家族）', context: '1M（0902 快照起）', modalities: ['文本'], open: false, tags: ['旗舰'], desc: '千问闭源旗舰，基于 Qwen3.5 架构持续迭代；2026-09-03 推出 0902 快照：上下文扩至 1M，定价 $2/$6。', highlights: ['0902 快照：1M 上下文（2026-09-03）', '$2/$6 定价'], scores: [], pricing: '输入 $2 / 输出 $6（0902 快照，每百万 tokens）', status: 'released', confidence: 'official' },
  { id: 'qwen3-8-omni-flash', companyId: 'alibaba', name: 'Qwen3.8-Omni-Flash', date: '2026-09-21', params: '未公开', context: '未公开', modalities: ['文本', '图像', '音频', '视频'], open: false, tags: ['全模态'], desc: 'Qwen3.8 代全模态 Omni 档：文本/图像/音频/视频统一理解与交互。', highlights: ['四模态统一', 'Omni 档轻量款'], scores: [], pricing: '', status: 'released', confidence: 'media' },
  { id: 'qwen3-8-max-prime', companyId: 'alibaba', name: 'Qwen3.8-Max-Prime', date: '2026-09-23', params: '未公开', context: '未公开', modalities: ['文本'], open: false, tags: ['旗舰'], desc: 'Max 的高配档：定价两倍于 Max（$4/$12），官方宣称吞吐 1.5–2 倍（公开实测未见更快）。同期（9-22）阿里官宣 5–10 万亿参数训练计划与自研 AI 芯片。', highlights: ['Max 高配档', '宣称 1.5–2× 吞吐（实测待验证）', '背景：5–10T 训练计划 + 自研芯片官宣'], scores: [], pricing: '输入 $4 / 输出 $12（每百万 tokens）', status: 'released', confidence: 'media' },
  { id: 'qwen-image-2-1', companyId: 'alibaba', name: 'Qwen-Image-2.1', date: '2026-09-14', params: '约 7.1B', context: '未公开', modalities: ['文本', '图像'], open: true, tags: ['开源', '图像生成'], desc: 'Qwen 图像生成线 2.1 代：文生图模型（diffusers QwenImage21Pipeline），官方 HF 仓库 2026-09-14 上架；许可为 qwen-research（研究用途，商用需另行授权）。', highlights: ['约 7.1B', 'diffusers 管线（QwenImage21Pipeline）', '研究许可（非商用）'], scores: [], pricing: '', status: 'released', confidence: 'official', source: 'https://huggingface.co/Qwen/Qwen-Image-2.1' },
  { id: 'qwen-image-2-1-turbo', companyId: 'alibaba', name: 'Qwen-Image-2.1-Turbo', date: '2026-10-09', params: '约 7.1B', context: '未公开', modalities: ['文本', '图像'], open: true, tags: ['开源', '图像生成', '轻量'], desc: 'Qwen-Image-2.1 加速版（Turbo）：同为约 7.1B 文生图管线（QwenImage21Pipeline），面向快速出图场景；官方 HF 仓库 2026-10-09 上架，研究许可。', highlights: ['Turbo 加速出图', '约 7.1B', '研究许可（非商用）'], scores: [], pricing: '', status: 'released', confidence: 'official', source: 'https://huggingface.co/Qwen/Qwen-Image-2.1-Turbo' },
  { id: 'qwen3-8-2t', companyId: 'alibaba', name: 'Qwen3.8-2.4T-A95B', date: '2026-08', params: '总参 2.4 万亿 / 激活 950 亿', context: '未公开', modalities: ['文本'], open: true, tags: ['开源', '旗舰'], desc: '最新旗舰开源版：稀疏 MoE + 混合注意力，全球参数量最大的开源模型之一。', highlights: ['2.4T 总参开源', '混合注意力机制'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'qwen3-8-flash', companyId: 'alibaba', name: 'Qwen3.8-Flash', date: '2026-08', params: '125B MoE', context: '未公开', modalities: ['文本'], open: true, tags: ['开源', '轻量'], desc: '开源轻量款：训练成本仅为前代的 1/9。', highlights: ['成本 1/9', 'MoE 轻量'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'qwen3-8-27b', companyId: 'alibaba', name: 'Qwen3.8-27B', date: '2026-08-05', params: '约 27.8B（稠密，Qwen3.5 架构系）', context: '未公开', modalities: ['文本', '图像'], open: true, tags: ['开源', '多模态', '轻量'], desc: 'Qwen3.8 家族开源多模态稠密成员（image-text-to-text，Apache-2.0），2026-08-05 上架官方 Hugging Face。', highlights: ['Apache 2.0', '多模态稠密', '家族轻量档'], scores: [], pricing: '', status: 'released', confidence: 'official', source: 'https://huggingface.co/Qwen/Qwen3.8-27B' },
  { id: 'qwen3-8-flash-next', companyId: 'alibaba', name: 'Qwen3.8-Flash-Next', date: '2026-08-24', params: '125B 总参 / 6B 激活（+51B n-gram 嵌入 + 4B MTP，512 专家）', context: '256K（可扩 1M）', modalities: ['文本', '图像', '视频'], open: true, tags: ['开源', 'MoE', '实验', '多模态'], desc: '面向 Qwen4 架构的开放权重实验预览版：Gated DeltaNet + QSA 混合注意力、n-gram 嵌入，激活仅 6B 即在编码/智能体/多模态基准上领先；官方卡片称 Qwen3.8-Flash 为其正式产品版。', highlights: ['512 专家 / 激活 10 路由 + 1 共享', 'GPQA Diamond 91.7 · LiveCodeBench v6 91.9', 'SWE-bench Pro 62.5 · DeepSWE 1.1 58.7', '原生 256K 上下文，可扩 1M'], scores: [{ name: 'DeepSWE 1.1', value: '58.7' }], pricing: '', status: 'released', confidence: 'official', source: 'https://huggingface.co/Qwen/Qwen3.8-Flash-Next' },
  { id: 'qwen-drive-1-0', companyId: 'alibaba', name: 'Qwen-Drive-1.0-4B', date: '2026-08-27', params: '约 4.5B（底座 Qwen3.5-4B 原生多模态）', context: '未公开', modalities: ['文本', '图像'], open: true, tags: ['开源', '自动驾驶', '专用'], desc: '自动驾驶视觉语言基础模型（官方称"首个"）：统一 3D 感知（BEV 目标检测/占用预测/地图分割）、驾驶场景自由问答与运动规划（flow matching 轨迹生成），保留通用视觉语言能力。', highlights: ['3D 感知 + 驾驶 VQA + 运动规划统一框架', 'Apache 2.0', '技术报告 Qwen-Drive-1.0'], scores: [], pricing: '', status: 'released', confidence: 'official', source: 'https://huggingface.co/Qwen/Qwen-Drive-1.0-4B' },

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
  { id: 'deepseek-v4-pro', companyId: 'deepseek', name: 'DeepSeek-V4-Pro', date: '2026-08-13', params: '未公开', context: '1M', modalities: ['文本'], open: undefined, tags: ['旗舰'], desc: 'V4 系列正式版旗舰：与轻量版 V4-Flash 同步上线 APP / 网页 / API，并公布新定价方案。2026-09-14 起旧调用名被路由至 V4.1-Flash（按 Flash 价计费），并提供滚动更新的 "Flash Latest" 别名——官方资源已向 V4.1 新架构系列倾斜。', highlights: ['旗舰 V4-Pro + 轻量 V4-Flash', '新定价方案公布', '2026-09 起旧调用名路由至 V4.1-Flash'], scores: [], pricing: '正式版定价方案已公布（见官方）', status: 'released', confidence: 'official', source: 'https://api-docs.deepseek.com/zh-cn/news/news260813' },
  { id: 'deepseek-v4-flash', companyId: 'deepseek', name: 'DeepSeek-V4-Flash', date: '2026-07-31', params: '未公开', context: '1M', modalities: ['文本'], open: true, tags: ['轻量', 'Agent'], desc: 'V4 系列轻量版（官方 API 公开测试更新）：Agent 能力大幅增强，官方称基准远超 V4-Pro-Preview（Terminal Bench 2.1 达 82.7），原生支持 Responses API（Codex 适配）；结构同 V4-Flash 预览版，仅后训练重做。2026-09-10 起由 V4.1-Flash 接替（旧调用名暂时路由至新模型）。', highlights: ['Agent 能力大幅增强（Terminal Bench 2.1: 82.7）', '原生 Responses API / Codex 适配', '开源权重同步上架 HF', '2026-09 起由 V4.1-Flash 接替'], scores: [], pricing: '', status: 'released', confidence: 'official', source: 'https://api-docs.deepseek.com/zh-cn/updates/' },
  { id: 'v4-flash-vision', companyId: 'deepseek', name: 'DeepSeek-V4-Flash-Vision-Exp', date: '2026-08-21', params: '未公开', context: '1M', modalities: ['文本', '图像'], open: undefined, tags: ['多模态', '实验'], desc: 'DeepSeek 首个多模态视觉理解实验模型，上线 API 平台；2026-09-10 起由 V4.1-Flash 接替（旧调用名暂时路由至新模型）。', highlights: ['实验性视觉理解', 'DeepSeek 多模态起点', '2026-09 起由 V4.1-Flash 接替'], scores: [], pricing: '', status: 'preview', confidence: 'official' },
  { id: 'deepseek-v4-1-flash', companyId: 'deepseek', name: 'DeepSeek-V4.1-Flash', date: '2026-09-10', params: '763B 总参（主干 552B + Engram 条件记忆 196B）/ 每 token 激活 8B（prefill）·16B（decode）', context: '1M', modalities: ['文本', '图像'], open: true, tags: ['开源', '多模态', 'MoE', 'Agent'], desc: '全新结构系列首发（最小尺寸款）：因果编码器-解码器（CED 20+20 层）+ CSA2 稀疏注意力 + FP4 主 KV 缓存，主打 KV 缓存压缩（约 890 bytes/token，约为 V4-Flash 的 1/4）；原生多模态（DeepSeek-ViT），MIT 开源权重同日上架 HF；API 调用名 deepseek-flash，价格同步下调。', highlights: ['MIT 开源权重（HF 官方仓库同日上架）', 'KV 缓存约 890 bytes/token ≈ V4-Flash 的 1/4', 'MoE：384 路由专家 + 1 共享，每 token 激活 6 个', '原生多模态视觉 · 1M 上下文 · 推理强度 1–100 可调'], scores: [{ name: 'GPQA Diamond', value: '90.9' }, { name: 'DeepSWE 1.1', value: '74.2' }, { name: 'MathArena Apex', value: '65.6' }, { name: 'MMMU-Pro', value: '56.5' }], pricing: '', status: 'released', confidence: 'official', source: 'https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash' },
  { id: 'deepseek-v4-1-flash-1017', companyId: 'deepseek', name: 'DeepSeek-V4.1-Flash-1017', date: '2026-10-17', params: '763B 总参（与 0910 版同规格，MIT 权重同日上架 HF）', context: '1M', modalities: ['文本', '图像'], open: true, tags: ['开源', '多模态', 'MoE', 'Agent'], desc: 'V4.1-Flash 1017 更新（API 仍为 deepseek-flash）：基准全面提升并缩短任务耗时与输出长度，官方称在多种 Harness 下达到"新的性能-费用帕累托最优"；针对 DeepSeek Harness、腾讯 CodeBuddy、WorkBuddy 等框架专项优化（建议 DSH 升至 0.2.1-rc.1+）；API 调用方式与价格不变。', highlights: ['HLE 42.6 · DeepSWE 1.1 77.0', 'Terminal-Bench 4.0 42.3 · Apex Bench 1.1 72.1', '性能-费用帕累托最优（官方口径）', 'MIT 开源权重 · API 价格不变'], scores: [{ name: 'HLE', value: '42.6' }, { name: 'DeepSWE 1.1', value: '77.0' }, { name: 'Terminal-Bench 4.0', value: '42.3' }, { name: 'Apex Bench 1.1', value: '72.1' }], pricing: '', status: 'released', confidence: 'official', source: 'https://api-docs.deepseek.com/zh-cn/updates/' },

  /* ============ 月之暗面 Kimi ============ */
  { id: 'kimi-chat', companyId: 'moonshot', name: 'Kimi Chat', date: '2023-10-09', params: '未公开', context: '20 万汉字', modalities: ['文本'], open: false, tags: ['长文本'], desc: '首个支持 20 万汉字无损上下文的国产助手，"长文本"标签出圈。', highlights: ['20 万字上下文', '长文档问答标杆'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'kimi-2m', companyId: 'moonshot', name: 'Kimi（200 万字内测）', date: '2024-03-18', params: '未公开', context: '200 万汉字', modalities: ['文本'], open: false, tags: ['长文本'], desc: '上下文再涨 10 倍至 200 万字内测，长文本军备竞赛登顶。', highlights: ['当时全球最长上下文'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'kimi-k1-5', companyId: 'moonshot', name: 'Kimi k1.5', date: '2025-01-20', params: '未公开', context: '128K', modalities: ['文本', '图像'], open: false, tags: ['推理'], desc: '多模态推理：o1 级数学/代码/视觉推理（论文公开但未开源）。', highlights: ['多模态 RL', 'AIME 77.5'], scores: [{ name: 'AIME 2024', value: '77.5' }], pricing: '', status: 'released', confidence: 'official' },
  { id: 'kimi-k2', companyId: 'moonshot', name: 'Kimi K2', date: '2025-07-11', params: '1T 总参 / 32B 激活', context: '128K', modalities: ['文本'], open: true, tags: ['开源', 'Agent'], desc: '开源万亿 MoE 黑马：Agentic 数据合成训练，编程与工具调用惊艳。', highlights: ['1T MoE 开源', 'Agentic 能力', '低成本 API'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'kimi-k2-thinking', companyId: 'moonshot', name: 'Kimi K2 Thinking', date: '2025-11-06', params: '1T / 32B 激活', context: '256K', modalities: ['文本'], open: true, tags: ['推理', '开源'], desc: '开源推理旗舰：连续 300 步工具调用，HLE 超 GPT-5。', highlights: ['300+ 步长程 Agent', 'HLE 44.9%'], scores: [{ name: 'HLE', value: '44.9%' }], pricing: '', status: 'released', confidence: 'official' },
  { id: 'kimi-k2-5', companyId: 'moonshot', name: 'Kimi K2.5', date: '2026-01-27', params: '未公开', context: '256K', modalities: ['文本', '图像'], open: true, tags: ['开源', 'Agent'], desc: '被称为"开源大模型转折点"：Agentic 与 GUI 操作全面升级。', highlights: ['开源转折点', 'GUI 操作'], scores: [], pricing: '', status: 'released', confidence: 'media' },
  { id: 'kimi-k2-6', companyId: 'moonshot', name: 'Kimi K2.6', date: '2026-04-21', params: '未公开', context: '256K', modalities: ['文本'], open: true, tags: ['开源'], desc: '迭代开源版本，曾为 Cursor Composer 2 等产品提供底座。', highlights: ['生态底座输出'], scores: [], pricing: '', status: 'released', confidence: 'media' },
  { id: 'kimi-k2-7-code', companyId: 'moonshot', name: 'Kimi K2.7-Code', date: '2026-06-11', params: '未公开', context: '未公开', modalities: ['文本'], open: true, tags: ['开源', '编程'], desc: 'K2 系代码特化开源模型：官方 Hugging Face 仓库 2026-06-11 上架，定位编程场景；具体规格以官方卡片为准。', highlights: ['代码特化', '官方 HF 上架'], scores: [], pricing: '', status: 'released', confidence: 'official', source: 'https://huggingface.co/moonshotai/Kimi-K2.7-Code' },
  { id: 'kimi-k3', companyId: 'moonshot', name: 'Kimi K3', date: '2026-07-17', params: '2.8 万亿（全新架构）', context: '1M', modalities: ['文本', '图像'], open: true, tags: ['开源', '旗舰'], desc: '全球参数量最大的开源模型：性能接近 Anthropic 前沿水平，7 月底全面开源（修改版宽松许可）；GPQA Diamond 93.5% 为开源权重最高（据报道）。2026-09-18 上架 Amazon Bedrock（GA），API 定价 $3/$15。', highlights: ['2.8T 参数、全新架构', '全球最大开源模型', 'GPQA Diamond 93.5%（开源权重最高，据报道）', 'Amazon Bedrock GA（2026-09-18）'], scores: [{ name: 'GPQA Diamond', value: '93.5%（据报道）' }], pricing: '输入 $3 / 输出 $15（每百万 tokens）', status: 'released', confidence: 'official', source: 'https://www.moonshot.cn/' },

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
  { id: 'glm-5-1', companyId: 'zhipu', name: 'GLM-5.1', date: '2026-04-07', params: '未公开', context: '未公开', modalities: ['文本'], open: true, tags: ['旗舰', '编程'], desc: '旗舰迭代：编程与长程能力增强，支持最长 8 小时连续自主工作；官方称"首个在综合能力上实现全面对齐的中国模型"（对齐 Claude Opus 4.6），多轮 SFT + 强化学习与过程质量评估强化长任务稳定性。', highlights: ['最长 8 小时连续自主工作', '官方称全面对齐 Claude Opus 4.6', '多轮 SFT + RL 过程质量评估'], scores: [], pricing: '', status: 'released', confidence: 'official', source: 'https://docs.bigmodel.cn/cn/update/new-releases' },
  { id: 'glm-5-2', companyId: 'zhipu', name: 'GLM-5.2', date: '2026-06', params: '未公开', context: '1M（无损）', modalities: ['文本'], open: true, tags: ['旗舰'], desc: '2026 年中迭代版本（官方更新记录），后被 GLM-5.3 接棒；支持 1M 无损上下文，长程任务减少上下文漂移与目标遗忘。', highlights: ['1M 无损上下文', '长程任务稳定性增强', '年中迭代'], scores: [{ name: '官方编程基准', value: '23.4%' }], pricing: '', status: 'released', confidence: 'media' },
  { id: 'glm-5-3', companyId: 'zhipu', name: 'GLM-5.3', date: '2026-08-19', params: '未公开', context: '未公开', modalities: ['文本'], open: true, tags: ['旗舰', '编程'], desc: '当前开源编程第一：基座不变，通过极致后训练 Scaling 实现编程与安全能力跃迁。', highlights: ['官方编程基准 34.5%（5.2 为 23.4%）', '复杂软件工程与 Agent 进阶', '新增网络安全能力（累计发现 2436 个漏洞）'], scores: [{ name: '官方编程基准', value: '34.5%' }], pricing: '', status: 'released', confidence: 'official', source: 'https://docs.bigmodel.cn/cn/guide/models/text/glm-5.3' },
  { id: 'glm-5-3-flash', companyId: 'zhipu', name: 'GLM-5.3-Flash', date: '2026-08-26', params: '320B 总参 / 18B 激活', context: '超长', modalities: ['文本', '图像'], open: true, tags: ['架构创新', '轻量', '多模态'], desc: '原生多模态 Flash 版：线性注意力 + 稀疏注意力混合架构，原生融入视觉（可观察界面、渲染与交互反馈并持续迭代），定位拓展至 Office 文档与金融研究工作流；相较 GLM-5.3 大幅降低计算量与 KV 缓存。', highlights: ['混合注意力架构（线性 + 稀疏）', '原生视觉能力', '320B 总参 / 18B 激活', '文档/金融研究工作流'], scores: [], pricing: '', status: 'released', confidence: 'official', source: 'https://docs.bigmodel.cn/cn/update/new-releases' },
  { id: 'glm-5-3-flashx', companyId: 'zhipu', name: 'GLM-5.3-FlashX', date: '2026-09-18', params: '未公开', context: '1M', modalities: ['文本'], open: true, tags: ['轻量', '开源'], desc: 'GLM-5.3-Flash 的开放权重版：1M 上下文，国际站定价 $0.37/$1.25，延续高性价比路线。', highlights: ['开放权重', '1M 上下文', '$0.37/$1.25 极低价'], scores: [], pricing: '输入 $0.37 / 输出 $1.25（每百万 tokens，国际站）', status: 'released', confidence: 'media' },
  { id: 'glm-5-3-prime', companyId: 'zhipu', name: 'GLM-5.3-Prime', date: '2026-09-23', params: '未公开', context: '1M', modalities: ['文本'], open: false, tags: ['旗舰'], desc: 'GLM-5.3 高配档：1M 上下文，国际站定价 $2.80/$8.80，面向更强推理与生产负载。', highlights: ['GLM-5.3 高配档', '1M 上下文'], scores: [], pricing: '输入 $2.80 / 输出 $8.80（每百万 tokens，国际站）', status: 'released', confidence: 'media' },

  /* ============ MiniMax ============ */
  { id: 'abab-5-5', companyId: 'minimax', name: 'abab 5.5', date: '2023-06', params: '未公开', context: '16K', modalities: ['文本'], open: false, tags: ['早期'], desc: '国内较早采用 MoE 的大模型，支撑海螺 AI 与 Talkie（星野海外版）。', highlights: ['早期 MoE', 'C 端产品矩阵'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'abab-6-5', companyId: 'minimax', name: 'abab 6.5', date: '2024-04', params: 'MoE', context: '245K', modalities: ['文本'], open: false, tags: ['长文本'], desc: '中文表现达 GPT-4 级，长文本 245K。', highlights: ['245K 长上下文'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'minimax-text-01', companyId: 'minimax', name: 'MiniMax-Text-01', date: '2025-01-15', params: '456B 总参 / 45.9B 激活', context: '4M', modalities: ['文本'], open: false, tags: ['长文本', '架构创新'], desc: '闪电注意力加持：400 万 token 超长上下文。', highlights: ['400 万上下文', 'Lightning Attention'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'minimax-m1', companyId: 'minimax', name: 'MiniMax-M1', date: '2025-06-17', params: '456B / 45.9B 激活', context: '1M', modalities: ['文本'], open: true, tags: ['推理', '开源'], desc: '全球首个开源的大规模混合注意力推理模型，训练成本仅约 512 万美元。', highlights: ['Apache 2.0', '1M 上下文推理', '超低成本训练'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'minimax-m2', companyId: 'minimax', name: 'MiniMax-M2', date: '2025-10-27', params: '230B / 10B 激活', context: '200K', modalities: ['文本'], open: true, tags: ['开源', 'Agent'], desc: '为 Agent 与编程而生：仅 10B 激活即可多语言编程 + 云端本地环境打通。', highlights: ['10B 激活超轻量', 'Agent 原生设计'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'minimax-m2-1', companyId: 'minimax', name: 'MiniMax-M2.1', date: '2025-12', params: '未公开', context: '未公开', modalities: ['文本'], open: true, tags: ['开源', '编程'], desc: '强大多语言编程能力，全面升级代码工程体验（另有 highspeed 版本）。', highlights: ['多语言编程', 'highspeed 高速版'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'minimax-m2-5', companyId: 'minimax', name: 'MiniMax-M2.5', date: '2026-02-12', params: '未公开', context: '未公开', modalities: ['文本'], open: true, tags: ['Agent', '旗舰'], desc: '官方称"全球首个为 Agent 场景原生设计的生产级模型"，直接对标 Claude Opus 4.6。', highlights: ['对标 Claude Opus 4.6', '真全栈交付（后端+数据库）', 'M2.5-highspeed 同步发布、PC 多端部署'], scores: [], pricing: '', status: 'released', confidence: 'official' },
  { id: 'minimax-m2-7', companyId: 'minimax', name: 'MiniMax-M2.7', date: '2026-04-09', params: '未公开', context: '未公开', modalities: ['文本'], open: true, tags: ['Agent'], desc: '针对 AI 智能体场景的迭代版本，官方 HF 仓库 2026-04-09 上架权重（此前有媒体报道为 3 月发布）。', highlights: ['Agent 场景特化', '官方 HF 权重上架'], scores: [], pricing: '', status: 'released', confidence: 'official', source: 'https://huggingface.co/MiniMaxAI/MiniMax-M2.7' },
  { id: 'minimax-m3', companyId: 'minimax', name: 'MiniMax-M3', date: '2026-06-02', params: '约 427B（MoE）', context: '未公开', modalities: ['文本', '图像', '视频'], open: true, tags: ['开源', 'MoE', '多模态', 'Agent'], desc: 'M 系列新一代旗舰 MoE 多模态模型（官方 HF 仓库 2026-06-02 上架，架构 MiniMaxM3Sparse）：覆盖文本/图像/视频理解与 Agent、编码场景；采用 MiniMax 社区许可。', highlights: ['约 427B MoE 稀疏架构', '多模态（图像/视频）理解', 'Agent / 编码定位'], scores: [], pricing: '', status: 'released', confidence: 'official', source: 'https://huggingface.co/MiniMaxAI/MiniMax-M3' },
  { id: 'minimax-h3', companyId: 'minimax', name: 'MiniMax-H3', date: '2026-07-28', params: '约 33B', context: '未公开', modalities: ['文本', '图像', '音频', '视频'], open: true, tags: ['开源', '视频生成', '音视频'], desc: '海螺（Hailuo）视频线新一代生成模型（官方 HF 仓库 2026-07-28 上架）：支持文/图/视频生视频并同步生成音频（synchronized audio-video），含参考图生音视频等能力。', highlights: ['音视频同步生成', 'text / image / video → audio-video 全覆盖', '统一音视频多模态生成'], scores: [], pricing: '', status: 'released', confidence: 'official', source: 'https://huggingface.co/MiniMaxAI/MiniMax-H3' },
  { id: 'minimax-music3', companyId: 'minimax', name: 'MiniMax-Music3', date: '2026-08-07', params: '约 2.4B', context: '未公开', modalities: ['文本', '音频'], open: true, tags: ['开源', '音乐生成'], desc: '文生音乐模型（架构 MiniMaxMusic3ForConditionalGeneration）：官方 HF 仓库 2026-08-07 上架，支持 SGLang-Omni 高效推理。', highlights: ['text-to-music 文生音乐', '轻量 2.4B', 'SGLang-Omni 推理支持'], scores: [], pricing: '', status: 'released', confidence: 'official', source: 'https://huggingface.co/MiniMaxAI/MiniMax-Music3' },
  { id: 'minimax-m3-1-flash', companyId: 'minimax', name: 'MiniMax-M3.1-Flash', date: '2026-10-17', params: '未公开', context: '未公开', modalities: ['文本'], open: true, tags: ['开源', '编程', '轻量'], desc: 'M3 系轻量编码模型：9-27 先在 MiniMax Code 中以 Preview 静默上线，10-17 官方 HF 仓库发布开源权重（M3.1-Flash）。', highlights: ['官方 HF 开源权重（2026-10-17）', '编码 / Agent 场景轻量档', '由 9-27 Preview 转正'], scores: [], pricing: '', status: 'released', confidence: 'official', source: 'https://huggingface.co/MiniMaxAI/MiniMax-M3.1-Flash' },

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
  { id: 'hunyuan-hy4', companyId: 'tencent', name: '混元 HY4（预览版）', date: '2026-08-28', params: '770B 总参 / 49B 激活（MoE）', context: '1M', modalities: ['文本'], open: true, tags: ['旗舰', '开源', '预览'], desc: '腾讯混元新一代旗舰预览版：发布即开源（Apache 2.0），770B MoE / 49B 激活，1M 上下文。此前一代 HY3（2026-07）规格至今未完整披露。', highlights: ['Apache 2.0 发布即开源', '770B / 49B 激活 MoE', '1M 上下文'], scores: [], pricing: '', status: 'released', confidence: 'official', source: 'https://www.tencent.com/tencent-releases-and-open-sources-tencent-hy4-preview' },
  { id: 'hunyuan-hy-image-3-5', companyId: 'tencent', name: '混元 HY-Image 3.5（预览）', date: '2026-09-22', params: '未公开', context: '未公开', modalities: ['文本', '图像'], open: undefined, tags: ['图像生成', '预览'], desc: '混元图像生成线新一代预览版：定位专业级文生图，继承 HunyuanImage 3.0 的开源基线迭代。', highlights: ['专业级文生图', 'HunyuanImage 线迭代'], scores: [], pricing: '', status: 'preview', confidence: 'media' },

  /* ============ 小米 MiMo ============ */
  { id: 'mimo-v2-6-pro', companyId: 'xiaomi', name: 'MiMo V2.6 Pro', date: '2026-09-21', params: '1.02T 总参 / 42B 激活（MoE）', context: '1M', modalities: ['文本'], open: true, tags: ['开源', '旗舰', 'MoE'], desc: '小米 MiMo 开源旗舰：MIT 协议，1.02T 总参 / 42B 激活 MoE，1M 上下文；AA 智能指数 46 创开源权重历史新高。另有 Pro-UltraSpeed 高速档（$4.35/$8.70）。', highlights: ['AA 智能指数 46：开源权重新高', 'MIT 协议', '1M 上下文', 'UltraSpeed 高速档'], scores: [], pricing: '输入 $0.435 / 输出 $0.87（每百万 tokens）', status: 'released', confidence: 'media' },
  { id: 'mimo-v2-6-flash', companyId: 'xiaomi', name: 'MiMo V2.6 Flash', date: '2026-09-21', params: '未公开', context: '1M', modalities: ['文本'], open: undefined, tags: ['轻量'], desc: 'MiMo V2.6 轻量档：$0.14/$0.28 极致低价，同样支持 1M 上下文。', highlights: ['$0.14/$0.28 极低价', '1M 上下文'], scores: [], pricing: '输入 $0.14 / 输出 $0.28（每百万 tokens）', status: 'released', confidence: 'media' },

  /* ============ 2026 年 11–12 月新发布（2026-12-23 更新） ============ */
  /* OpenAI */
  { id: 'gpt-6-2-astra', companyId: 'openai', name: 'GPT-6.2 Astra', date: '2026-11-17', params: '未公开', context: '1.05M（最大输入 922K / 输出 128K）', modalities: ['文本', '图像'], open: false, tags: ['旗舰', '推理', 'Agent'], desc: 'GPT-6.2 系列旗舰（2026-11-17 与 Sol 同步发布）：面向最难的项目、长时间运行的 Agent 工作与深度研究；1.05M 上下文，知识截止 2026-05-18；API 模型名 gpt-6.2-astra。', highlights: ['Agents’ Last Exam 较 GPT-6 Astra +5.2 分（官方自报）', 'GDPval v2 较 GPT-6 Astra +6.2 分，输出 token 少 22%', 'AA-AnalystAgent 62.5%（5 次尝试均值）', '标准价 $8/$40；>272K 输入档 $16/$60'], scores: [{ name: 'AA-AnalystAgent', value: '62.5%' }], pricing: '', status: 'released', confidence: 'official', source: 'https://openai.com/index/introducing-gpt-6-2-astra-sol/' },
  { id: 'gpt-6-2-sol', companyId: 'openai', name: 'GPT-6.2 Sol', date: '2026-11-17', params: '未公开', context: '1.05M（最大输入 922K / 输出 128K）', modalities: ['文本', '图像'], open: false, tags: ['高效', '编程', 'Agent'], desc: 'GPT-6.2 系列高效档（与 Astra 同步发布）：面向日常工作量，以更低成本提供前沿级能力；API 模型名 gpt-6.2-sol，知识截止 2026-06-01，标准价 $2/$10。', highlights: ['GDPval v2 较 GPT-6.1 Sol +5.3 分（官方自报）', 'FrontierCode 2.0 最高档与 Astra 差距不足 0.5 分', '1.05M 上下文 · 知识截止 2026-06-01', '标准价 $2/$10；缓存读 $0.10、>272K 输入 $4/$15'], scores: [], pricing: '', status: 'released', confidence: 'official', source: 'https://openai.com/index/introducing-gpt-6-2-astra-sol/' },
  { id: 'gpt-6-3-astra', companyId: 'openai', name: 'GPT-6.3 Astra', date: '2026-12-11', params: '未公开', context: '1.05M（最大输入 922K / 输出 128K）', modalities: ['文本', '图像', '音频', '视频'], open: false, tags: ['旗舰', '原生多模态', '长程任务'], desc: 'GPT-6.3 系列首个模型（2026-12-11）：强化编码、科学、设计与计算机操作，原生理解音频和视频；Codex / Responses API 的 persistent mode 可自主工作最长 24 小时；$8/$40 与 GPT-6.2 Astra 持平。', highlights: ['同价 $8/$40，AA 每任务成本约为 Claude Fable 5.2 的 1/4', 'Terminal-Bench 4.1 67.3%（max effort）', '原生音视频理解；支持 low 到 max 五档推理强度', 'Codex / Responses API persistent mode：最长 24 小时'], scores: [{ name: 'Terminal-Bench 4.1', value: '67.3%' }, { name: 'LVBench', value: '90.6%' }], pricing: '', status: 'released', confidence: 'official', source: 'https://openai.com/index/introducing-gpt-6-3-astra/' },

  /* Anthropic */
  { id: 'claude-fable-5-2', companyId: 'anthropic', name: 'Claude Fable 5.2 / Mythos 5.2', date: '2026-11-09', params: '未公开', context: '1M（输出 128K）', modalities: ['文本', '图像'], open: false, tags: ['旗舰', '前沿', 'Agent'], desc: 'Fable 5.1 迭代：Fable 5.2 面向通用场景，Mythos 5.2 仅向经审核机构开放。编码、长程任务、金融与科学研究能力提升；Fable 5.2 同等能力下输出速度最高快 30%，价格较 Fable 5.1 降 20%，另有 Fast mode（$16/$80，最高 2.5 倍生成速度）。', highlights: ['FrontierCode 2.0 49.1%', 'FrontierSWE v2 69.9%', 'Terminal-Bench-Science 0.1 74.6%', '1M 上下文 · 最大输出 128K'], scores: [{ name: 'FrontierCode 2.0', value: '49.1%' }, { name: 'FrontierSWE v2', value: '69.9%' }, { name: 'Terminal-Bench-Science 0.1', value: '74.6%' }], pricing: '', status: 'released', confidence: 'official', source: 'https://platform.claude.com/docs/en/models/fable-5-2/overview' },
  { id: 'claude-opus-5-6', companyId: 'anthropic', name: 'Claude Opus 5.6', date: '2026-12-21', params: '未公开', context: '1M（输出 128K）', modalities: ['文本', '图像'], open: false, tags: ['旗舰', 'Agent', '多模态'], desc: 'Opus 5.5 迭代，面向长时间自主运行的 Agent 编码与知识工作；强化视觉、空间推理、3D 建模与前端设计；$4/$20 同价升级，1M 上下文，知识截止 2026-10。', highlights: ['FrontierCode 2.0 57.6%', 'Terminal-Bench 4.1 73.0%', 'AA 智能指数 v5.1 65', '1M 上下文 · 输出 128K'], scores: [{ name: 'FrontierCode 2.0', value: '57.6%' }, { name: 'Terminal-Bench 4.1', value: '73.0%' }], pricing: '', status: 'released', confidence: 'official', source: 'https://platform.claude.com/docs/en/models/opus-5-6/overview' },
  { id: 'claude-sonnet-5-6', companyId: 'anthropic', name: 'Claude Sonnet 5.6', date: '2026-12-21', params: '未公开', context: '1M（输出 128K）', modalities: ['文本', '图像'], open: false, tags: ['高效', '编程', 'Agent'], desc: 'Sonnet 5.5 迭代，面向范围明确的编码、Agent 与企业工作负载；编程、推理与计算机操作能力提升，并成为 Claude Free 默认模型；$2/$10 同价升级。', highlights: ['Terminal-Bench 4.1 67.9%', 'Terminal-Bench-Science 0.1 74.9%', 'AA 智能指数 v5.1 59', '1M 上下文 · 输出 128K'], scores: [{ name: 'Terminal-Bench 4.1', value: '67.9%' }], pricing: '', status: 'released', confidence: 'official', source: 'https://platform.claude.com/docs/en/models/sonnet-5-6/overview' },

  /* Google DeepMind */
  { id: 'gemini-4-carbon', companyId: 'google', name: 'Gemini 4 Carbon', date: '2026-11-10', params: '未公开', context: '1M', modalities: ['文本', '图像', '音频', '视频'], open: false, tags: ['旗舰', '推理', '长程任务'], desc: 'Gemini 4 家族最强推理模型（2026-11-10 GA）：面向最难的长程项目、深度调试与复杂研究，支持 Agent 工具调用与代码执行；1M 上下文。发布促销价 $2/$10 已于 2026-11-30 结束，现按 $4/$20 计费。', highlights: ['Gemini 4 家族最强推理与长程能力', '1M 统一上下文（输入 + 输出）', '支持深度思考、工具调用与代码执行', '发布促销 $2/$10 已结束，现价 $4/$20'], scores: [], pricing: '', status: 'released', confidence: 'official', source: 'https://china.googleblog.com/2026/11/gemini-4-carbon.html' },
  { id: 'gemini-4-hydrogen', companyId: 'google', name: 'Gemini 4 Hydrogen', date: '2026-11-12', params: '未公开', context: '1M', modalities: ['文本', '图像', '音频', '视频'], open: false, tags: ['轻量', '编程', 'Agent'], desc: 'Gemini 4 家族面向日常交互式编码、调试与 Agent 工作流的高效模型（2026-11-12 GA）：支持仓库级编码调试、交互式 Web 开发与多模态工作流，提供四档可配置思考级别，也可搭配 Carbon / Argon 等前沿模型；$1.50/$7.50，1M 上下文，免费层与付费层均可用。', highlights: ['日常编码与 Agent 工作流高效档', '四档可配置 thinking level', '1M 上下文 · 多模态', '免费层与付费层可用'], scores: [], pricing: '', status: 'released', confidence: 'official', source: 'https://blog.google/innovation-and-ai/technology/developers-tools/build-with-gemini-4-hydrogen/' },
  { id: 'gemini-4-neon', companyId: 'google', name: 'Gemini 4 Neon', date: '2026-11-18', params: '未公开', context: '1M', modalities: ['文本', '图像', '音频', '视频'], open: false, tags: ['旗舰', '推理', '高性价比'], desc: 'Gemini 4 系列新一代旗舰（2026-11-18 GA）：在智能水平与端到端速度之间取得平衡，覆盖软件工程、知识工作与科研工作流；支持四档可调思考级别，缓存输入仅 $0.15（95% off，仅隐式缓存），1M 上下文。', highlights: ['前沿级智能 + 快速端到端完成', '四档可调思考级别', '缓存输入 $0.15 / 百万 tokens（95% off）', '1M 上下文；多模态输入'], scores: [], pricing: '', status: 'released', confidence: 'official', source: 'https://china.googleblog.com/2026/11/gemini-4-neon.html' },
  { id: 'gemini-helium', companyId: 'google', name: 'Gemini Helium', date: '2026-12-18', params: '未公开', context: '1M', modalities: ['文本', '图像', '音频', '视频'], open: false, tags: ['轻量', '高吞吐', 'Agent'], desc: '接棒 Gemini 4 Hydrogen 的新一代高速高效率模型（2026-12-18）：相较 Hydrogen 性能更强、延迟与成本更低；面向高吞吐工作负载、并行子代理、computer use、编程与复杂日常工作，支持多档可配置思考。$1.50/$7.50，1M 上下文。', highlights: ['更强性能 + 更低延迟与成本（对比 Hydrogen）', '高吞吐 · 并行子代理 · 计算机操作', '在 Gemini API / AI Studio / Antigravity / Gemini App 等上线', '1M 上下文 · $1.50/$7.50'], scores: [], pricing: '', status: 'released', confidence: 'official', source: 'https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/' },

  /* Meta */
  { id: 'muse-ember', companyId: 'meta', name: 'Muse Ember', date: '2026-11-09', params: '未公开', context: '1M（最大输出 512K）', modalities: ['文本', '图像', '音频', '视频'], open: false, tags: ['高效', '多模态', 'Agent'], desc: 'Muse 系列最小、最便宜的模型（2026-11-09 发布）：面向 Agent 日常执行的高频小任务，如编码子任务、工具调用、路由、文档摘要与抽取；1M 上下文，支持可调推理强度。API 模型名 muse-ember-1.0，也可在 Muse Code 使用；≤200K 输入 $0.10/$0.50。', highlights: ['≤200K 输入 $0.10 / 输出 $0.50，缓存输入 $0.004', '>200K 全请求 $0.30/$1.50，缓存 $0.012', '1M 上下文 · 原生多模态输入', '工具调用 / 结构化输出 / 文档理解'], scores: [], pricing: '', status: 'released', confidence: 'media', source: 'https://benchgecko.ai/blog/muse-ember-on-benchgecko' },

  /* 字节跳动 */
  { id: 'doubao-seed-2-2-turbo', companyId: 'bytedance', name: 'Doubao-Seed-2.2-Turbo', date: '2026-12-16', params: '未公开', context: '1024K（最大输出 256K）', modalities: ['文本', '图像', '音频', '视频'], open: false, tags: ['高效', '全模态', 'Agent'], desc: '豆包 Seed 2.2 Turbo（火山方舟模型 ID doubao-seed-2-2-turbo-261215）：支持文本生成、深度思考与工具调用，可结合文本、图像、视频和音频完成多模态理解与任务执行；上下文升至 1,024K、最大输出 256K，缓存命中（非音频）价格降至 ¥0.15/百万 tokens。', highlights: ['上下文 1024K · 最大输出 256K', '思考 + 工具调用 + 全模态理解', '缓存命中（非音频）¥0.15 / 百万 tokens', 'RPM 30,000 / TPM 5,000,000'], scores: [], pricing: '', status: 'released', confidence: 'official', source: 'https://docs.volcengine.com/docs/ark/coze-seed-2-2-turbo?lang=zh' },

  /* 阿里巴巴 */
  { id: 'qwen4-max', companyId: 'alibaba', name: 'Qwen4-Max', date: '2026-11-17', params: '2.4T 总参 / 71B 激活（MoE）', context: '1M', modalities: ['文本', '图像'], open: false, tags: ['旗舰', '原生多模态', 'Agent'], desc: '阿里 Qwen4 代旗舰（2026-11-17 发布）：全新 Qwen4 稀疏 MoE 架构，总参 2.4T、每 token 激活 71B（较 Qwen3.8-Max 少 25%）；原生多模态视觉理解、1M 上下文，官方称在多项 Agent 与专业工作基准上领先。已上线 QwenCloud（Token Plan / API）、QwenWork 与 QwenStudio。', highlights: ['2.4T 总参 / 71B 激活', 'Code Arena 全球第 6', 'Work360 721 字段评测超越前代；高推理档 token 省约 35%', '平均每任务成本下降约 60%'], scores: [], pricing: '隐式缓存命中输入 $0.075 / 百万 tokens（标准输入 / 输出价未公开）', status: 'released', confidence: 'official', source: 'https://www.alibabagroup.com/en-US/document-2032562673275305984' },

  /* 深度求索 */
  { id: 'deepseek-v4-1-flash-1214', companyId: 'deepseek', name: 'DeepSeek-V4.1-Flash-1214', date: '2026-12-14', params: '763B 总参（与 0910 / 1017 同规格，MIT 权重同日上架 HF）', context: '1M', modalities: ['文本', '图像'], open: true, tags: ['开源', '多模态', 'MoE', 'Agent'], desc: 'V4.1-Flash 最新更新（API 仍为 deepseek-flash）：Terminal-Bench、Terminal-Bench-Science、SWE-sweep、OSWorld 及研究数学等基准进一步提升；强化计算机使用、真实工作流与项目构建，自训练能力增强；API 价格不变，权重在 Hugging Face 与 ModelScope 同步开源。', highlights: ['Terminal-Bench 4.1 61.1', 'Terminal-Bench-Science 0.1 46.5', 'OSWorld v2.1 83.3*（离线 82 任务子集）', 'THU-ResearchMath 65.7'], scores: [{ name: 'Terminal-Bench 4.1', value: '61.1' }, { name: 'Terminal-Bench-Science 0.1', value: '46.5' }, { name: 'SWE-sweep', value: '13.1' }, { name: 'OSWorld v2.1', value: '83.3*' }], pricing: '', status: 'released', confidence: 'official', source: 'https://api-docs.deepseek.com/zh-cn/news/news261214/' },

  /* 月之暗面 */
  { id: 'kimi-k3-2-flash', companyId: 'moonshot', name: 'Kimi K3.2 Flash', date: '2026-12-22', params: '未公开', context: '1M', modalities: ['文本', '图像', '视频'], open: undefined, tags: ['轻量', '预览', '原生多模态'], desc: 'Kimi 首个 Flash 轻量模型（2026-12-22 发布）：1M 上下文，原生支持图像和视频输入，官方称以更低成本提供接近前沿的智能。API 访问与开放权重将在未来几周推出；定价输入 $0.30 / 输出 $1.20，缓存命中 $0.006（每百万 tokens，直降 98%）。', highlights: ['Kimi 首个 Flash 档', '原生图像 / 视频输入 · 1M 上下文', '缓存命中 $0.006（-98%）', 'API 与开放权重即将推出（截至 12-22 预览）'], scores: [], pricing: '', status: 'preview', confidence: 'official', source: 'https://www.kimi.com/blog/kimi-k3-2-flash' },

  /* 智谱 AI */
  { id: 'glm-5-4', companyId: 'zhipu', name: 'GLM-5.4', date: '2026-11-23', params: '未公开', context: '1M（输出 128K）', modalities: ['文本', '图像', '视频'], open: undefined, tags: ['旗舰', 'Loop Transformer', '原生多模态'], desc: '智谱 GLM-5 系列旗舰（2026-11-23 发布，12-02 开放 API）：首次引入 Loop Transformer 架构，原生支持视觉与长视频理解，1M 上下文 / 128K 输出；API 模型名 glm-5.4，国际站定价 $1.40/$4.40，缓存输入 $0.26。开放权重尚未发布。', highlights: ['Loop Transformer 架构', '原生图像与视频理解', '1M 上下文 · 128K 输出', '国际站 $1.40/$4.40 · 缓存读 $0.26'], scores: [], pricing: '', status: 'released', confidence: 'official', source: 'https://docs.bigmodel.cn/cn/update/new-releases' },

  /* MiniMax */
  { id: 'minimax-m4', companyId: 'minimax', name: 'MiniMax-M4', date: '2026-12-03', params: '2.74T 总参 / 66B 激活（MoE，68 层）', context: '1M（最大输出 256K；推荐 128K）', modalities: ['文本', '图像', '视频'], open: undefined, tags: ['旗舰', '原生多模态', 'MoE', 'Agent'], desc: 'MiniMax 新一代旗舰（2026-12-03）：2.74T 总参 / 66B 激活，原生多模态输入，1M 上下文；面向 Agent、编程与知识工作。官方称在 26 项自报基准的 24 项领先 Kimi K3.1 Pro、DeepSeek-V4.1-Flash-1017 与 GLM-5.3，但部分复杂软件工程基准仍落后最强闭源模型。开放权重将在安全评估后发布。API $0.80/$3.10，缓存输入 $0.05。', highlights: ['2.74T 总参 / 66B 激活', '原生文本 / 图像 / 视频输入 · 1M 上下文', 'API $0.80/$3.10 · 缓存 $0.05', '开放权重将在安全评估后发布（发布时未上线）'], scores: [{ name: 'OSWorld v2.1', value: '80.0' }, { name: 'SWE-Marathon v1.2', value: '44.0' }], pricing: '', status: 'released', confidence: 'official', source: 'https://www.minimax.io/blog/m4' },

  /* 腾讯 · 混元 */
  { id: 'hunyuan-hy4-official', companyId: 'tencent', name: '混元 HY4（正式版）', date: '2026-11-04', params: '770B 总参 / 49B 激活（MoE）', context: '1M', modalities: ['文本', '图像', '视频'], open: true, tags: ['旗舰', '开源', '多模态', 'Agent'], desc: '混元 HY4 正式版（2026-11-04）：在预览版基础上扩展预训练与后训练数据 / 规模，首次加入视觉理解，并提升指令遵循、长文本理解、长程任务与深度研究能力；11-20 正式开源权重（GitHub / HF / ModelScope / GitCode）。官方称其为首个跻身全球最强开源模型行列的 Hy 模型。', highlights: ['770B 总参 / 49B 激活', '首次加入视觉理解与 computer use', '1M 上下文 · 文本 / 图像 / 视频理解', '2026-11-20 正式开放权重'], scores: [], pricing: '', status: 'released', confidence: 'official', source: 'https://tencent.ai/research/hy4' },
  { id: 'hunyuan-hy4-flash', companyId: 'tencent', name: '混元 HY4 Flash', date: '2026-11-16', params: '224B 总参（含 64B Engram）/ 12B 激活', context: '1M', modalities: ['文本', '图像', '视频'], open: true, tags: ['轻量', '开源', '多模态', '高性价比'], desc: '混元 HY 系列轻量档（2026-11-16 发布）：224B 总参（含 64B Engram 条件记忆）、仅 12B 激活，原生多模态与 1M 上下文；Hy4 Flash 权重随后开放（同日前后于官方渠道发布）。官方称其为迄今性价比最高的 Hy 模型；输入 ¥0.5 / 输出 ¥2，缓存命中 ¥0.02（每百万 tokens）。', highlights: ['224B 总参 / 12B 激活', '官方定位迄今性价比最高 Hy 系列', '原生多模态 · 1M 上下文', '¥0.5 / ¥2 · 缓存命中 ¥0.02'], scores: [], pricing: '', status: 'released', confidence: 'official', source: 'https://www.tencent.com/zh-cn/tencent-launches-hy4-flash-to-power-high-speed-cost-efficient-ai-deployment-for-everyday-workflows/' },

  /* Mistral AI */
  { id: 'mistral-5-flash', companyId: 'mistral', name: 'Mistral 5 Flash（预览）', date: '2026-12-17', params: '422B 总参 / 24B 激活', context: '1M', modalities: ['文本', '图像'], open: true, tags: ['开源', '预览', '高效'], desc: 'Mistral 5 系列大杯预览版（2026-12-17 与 NVIDIA 联合预训练，代号 NemoChonk）：422B 总参 / 24B 激活，开放权重；支持文本与图像输入、1M 上下文；AA 智能指数 40，为中国以外最强开放权重模型。API 定价 $0.21/$0.60，缓存 $0.025。', highlights: ['422B 总参 / 24B 激活', 'AA 智能指数 40（中国以外最强开源）', '开放权重预览 · 1M 上下文', 'API $0.21/$0.60 · 缓存 $0.025'], scores: [{ name: 'AA 智能指数', value: '40' }], pricing: '', status: 'preview', confidence: 'media', source: 'https://artificialanalysis.ai/articles/mistral-5-flash-and-nano' },
  { id: 'mistral-5-nano', companyId: 'mistral', name: 'Mistral 5 Nano（预览）', date: '2026-12-17', params: '95B 总参 / 7B 激活', context: '1M', modalities: ['文本', '图像'], open: true, tags: ['开源', '预览', '轻量'], desc: 'Mistral 5 系列轻量预览版（2026-12-17 与 NVIDIA 联合预训练）：95B 总参 / 7B 激活，可在单张 NVIDIA H100 / H200 GPU 上运行；开放权重，支持文本与图像输入、1M 上下文；API 定价 $0.105/$0.30，缓存 $0.0125。', highlights: ['95B 总参 / 7B 激活', '单张 H100 / H200 可运行', '开放权重预览 · 1M 上下文', 'API $0.105/$0.30 · 缓存 $0.0125'], scores: [], pricing: '', status: 'preview', confidence: 'media', source: 'https://artificialanalysis.ai/articles/mistral-5-flash-and-nano' },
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
  'gpt-6-astra': { input: 10,   output: 50,  cur: 'USD', note: '缓存读 $1 / 缓存写 $12.5' },
  'gpt-6-sol':   { input: 2,    output: 10,  cur: 'USD', note: 'Luna $0.10/$0.50（缓存读 $0.01，新价格地板）' },
  'gpt-6-1-sol': { input: 2,    output: 10,  cur: 'USD', note: '约为 Astra 的 1/5（2026-09-29）' },

  /* Anthropic */
  'claude-3':          { input: 15,  output: 75, cur: 'USD', note: 'Opus 档；Sonnet $3/$15、Haiku $0.25/$1.25' },
  'claude-3-5-sonnet': { input: 3,   output: 15, cur: 'USD' },
  'claude-3-5-haiku':  { input: 0.8, output: 4,  cur: 'USD' },
  'claude-3-7':        { input: 3,   output: 15, cur: 'USD' },
  'claude-4':          { input: 15,  output: 75, cur: 'USD', note: 'Opus 4 档；Sonnet 4 $3/$15' },
  'claude-4-5-sonnet': { input: 3,   output: 15, cur: 'USD' },
  'claude-haiku-4-5':  { input: 1,   output: 5,  cur: 'USD' },
  'claude-4-5-opus':   { input: 5,   output: 25, cur: 'USD' },
  'claude-fable-5-1':  { input: 10,  output: 50, cur: 'USD', note: '缓存读 $0.25（较 Fable 5 降 75%）' },
  'claude-opus-5-5':   { input: 4,   output: 20, cur: 'USD', note: '缓存读 $0.20；另有 $8/$40 报道待核实' },
  'claude-sonnet-5-5': { input: 2,   output: 10, cur: 'USD', note: '缓存读 $0.20；多数工作宣称最高省 30%' },

  /* Google */
  'gemini-1-5':     { input: 1.25, output: 5,   cur: 'USD' },
  'gemini-2':       { input: 0.1,  output: 0.4, cur: 'USD' },
  'gemini-2-5-pro': { input: 1.25, output: 10,  cur: 'USD', note: '≤200K 档' },
  'gemini-3-pro':   { input: 2,    output: 12,  cur: 'USD', note: '≤200K 档' },
  'gemini-3-8-flash': { input: 0.75, output: 3.75, cur: 'USD', note: '促销价至 2026-12-31，之后 $1.50/$7.50' },

  /* xAI */
  'grok-2':   { input: 2, output: 10, cur: 'USD' },
  'grok-3':   { input: 3, output: 15, cur: 'USD' },
  'grok-4':   { input: 3, output: 15, cur: 'USD' },
  'grok-4-1': { input: 2, output: 6,  cur: 'USD' },
  'grok-4-5': { input: 2, output: 6,  cur: 'USD' },
  'grok-4-6': { input: 2, output: 6,  cur: 'USD', note: 'Bedrock 档（2026-09-21 上架）' },
  'grok-4-7': { input: 3.2, output: 9.6, cur: 'USD' },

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
  'deepseek-v4-1-flash': { input: 0.30, output: 1.20, cur: 'USD', note: '峰时价；错峰 $0.15/$0.60，缓存命中 $0.006/$0.003' },

  /* 月之暗面 */
  'kimi-k2':          { input: 4,    output: 16,  cur: 'CNY' },
  'kimi-k2-thinking': { input: 4,    output: 16,  cur: 'CNY' },
  'kimi-k3':          { input: 3,    output: 15,  cur: 'USD', note: 'Amazon Bedrock GA 价（2026-09-18）' },

  /* 智谱 */
  'glm-4-5': { input: 4, output: 16, cur: 'CNY' },
  'glm-5-2': { input: 8, output: 28, cur: 'CNY', note: '第三方平台（硅基流动）报价' },
  'glm-5-3-flashx': { input: 0.37, output: 1.25, cur: 'USD', note: '国际站价' },
  'glm-5-3-prime':  { input: 2.80, output: 8.80, cur: 'USD', note: '国际站价' },

  /* MiniMax */
  'minimax-m1': { input: 0.55, output: 2.44, cur: 'USD' },
  'minimax-m2': { input: 0.3,  output: 1.2,  cur: 'USD' },

  /* 小米 */
  'mimo-v2-6-pro':   { input: 0.435, output: 0.87, cur: 'USD', note: '另有 UltraSpeed 档 $4.35/$8.70' },
  'mimo-v2-6-flash': { input: 0.14,  output: 0.28, cur: 'USD' },

  /* 2026 年 11–12 月新增 */
  'gpt-6-2-astra':       { input: 8,    output: 40,  cur: 'USD', note: '缓存读 $0.40；>272K 输入档 $16/$60' },
  'gpt-6-2-sol':         { input: 2,    output: 10,  cur: 'USD', note: '缓存读 $0.10；>272K 输入档 $4/$15' },
  'gpt-6-3-astra':       { input: 8,    output: 40,  cur: 'USD', note: '价格与 GPT-6.2 Astra 相同' },
  'claude-fable-5-2':    { input: 8,    output: 40,  cur: 'USD', note: '缓存读 $0.25；Fast mode $16/$80' },
  'claude-opus-5-6':     { input: 4,    output: 20,  cur: 'USD', note: '缓存读 $0.20；1M 上下文同价' },
  'claude-sonnet-5-6':   { input: 2,    output: 10,  cur: 'USD', note: '缓存读 $0.20；1M 上下文同价' },
  'gemini-4-carbon':     { input: 4,    output: 20,  cur: 'USD', note: '2026-11-10 发布；发布促销 $2/$10 已于 11-30 结束' },
  'gemini-4-hydrogen':   { input: 1.5,  output: 7.5, cur: 'USD', note: '免费层与付费层均可使用' },
  'gemini-4-neon':       { input: 3,    output: 15,  cur: 'USD', note: '缓存输入 $0.15（implicit only）；输出价含 thinking tokens' },
  'gemini-helium':       { input: 1.5,  output: 7.5, cur: 'USD', note: '1M 上下文' },
  'muse-ember':          { input: 0.10, output: 0.50, cur: 'USD', note: '≤200K 输入；>200K 整单 $0.30/$1.50，缓存 $0.012' },
  'doubao-seed-2-2-turbo': { input: 3, output: 15, cur: 'CNY', note: '缓存命中（非音频）¥0.15；以火山方舟发布口径为准' },
  'deepseek-v4-1-flash-1214': { input: 0.30, output: 1.20, cur: 'USD', note: '沿用 V4.1-Flash 峰时价；错峰 $0.15/$0.60，缓存命中 $0.006/$0.003' },
  'kimi-k3-2-flash':     { input: 0.30, output: 1.20, cur: 'USD', note: '预览价；缓存命中 $0.006（-98%）；API / 权重即将推出' },
  'glm-5-4':             { input: 1.40, output: 4.40, cur: 'USD', note: '缓存输入 $0.26；国际站价' },
  'minimax-m4':          { input: 0.80, output: 3.10, cur: 'USD', note: '缓存输入 $0.05；开放权重待安全评估后发布' },
  'hunyuan-hy4-flash':   { input: 0.5,  output: 2,    cur: 'CNY', note: '缓存命中 ¥0.02；国际站另有美元档' },
  'mistral-5-flash':     { input: 0.21, output: 0.60, cur: 'USD', note: '预览价；缓存输入 $0.025' },
  'mistral-5-nano':      { input: 0.105, output: 0.30, cur: 'USD', note: '预览价；缓存输入 $0.0125' },
};
