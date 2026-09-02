/* =====================================================================
 * 技术原理库 ——「原理组成」与「模型特点」
 * ---------------------------------------------------------------------
 * key 对应 data.js 中 MODELS 的模型 id，页面加载时自动合并到
 * 模型的 tech 字段（m.tech.arch / m.tech.traits）。
 *   arch   原理组成部分：架构类型 + 关键组件（一句话）
 *   traits 模型特点：技术/产品特性标签列表
 * 官方未披露的写"未公开"，传闻标注"传闻"。
 * ===================================================================== */

const TECH = {
  /* ============ OpenAI ============ */
  'gpt-1': { arch: '12 层 Transformer 解码器（仅 Decoder）+ 无监督语言建模预训练 + 下游任务微调', traits: ['开创"生成式预训练 + 微调"范式', '验证 Transformer 规模化可行性', '参数量小，零样本能力有限'] },
  'gpt-2': { arch: '48 层 Transformer 解码器，15 亿参数，LayerNorm 前置 + 残差优化', traits: ['零样本多任务能力', '因滥用风险分阶段开源', '语言建模规模化的关键验证'] },
  'gpt-3': { arch: '96 层 Decoder，1750 亿参数，交替稠密/局部带状稀疏注意力', traits: ['上下文学习（in-context learning）', '少样本提示范式', '"模型即服务"API 商业模式开创'] },
  'chatgpt': { arch: 'GPT-3.5 系列（SFT 指令微调 + RLHF 人类反馈强化学习对齐）', traits: ['RLHF 对齐的对话体验', '指令遵循能力', '安全护栏与拒答机制'] },
  'gpt-4': { arch: '传闻为 MoE 混合专家（约 1.8 万亿参数 / 8 专家）+ 视觉编码器将图像转为 token', traits: ['多模态输入（文本 + 图像）', '复杂推理与专业考试强', '系统卡披露安全评估'] },
  'gpt-4-turbo': { arch: 'GPT-4 架构的效率优化版：128K 上下文 + JSON 严格模式 + 函数调用', traits: ['更长上下文', '结构化输出', '性价比提升'] },
  'gpt-4o': { arch: '端到端单模型全模态：文本/音频/图像共享同一神经网络，无级联管道', traits: ['原生全模态（omni）', '语音交互延迟约 320ms', '多语言 tokenizer 压缩'] },
  'o1': { arch: '大模型强化学习训练思维链（CoT-RL）：推理时生成更长的内部思考序列', traits: ['可见思维链', '"测试时计算扩展"开创者', '数学/科学/编程推理跃升'] },
  'o3': { arch: 'o1 架构改进：强化学习 + 思维链 + Agent 工具调用（网页搜索 / Python）', traits: ['自适应推理时长', 'Agentic 推理', 'ARC-AGI 里程碑'] },
  'gpt-4-1': { arch: 'GPT-4o 工程强化版：百万上下文 + 指令跟随 / 长文压缩优化', traits: ['1M 上下文', '三档 API（4.1/mini/nano）', '编程与工程可靠性'] },
  'gpt-5': { arch: '统一系统：实时路由器在"快速响应模型"与"深度思考模型"间自动切换', traits: ['免选模型的统一体验', '幻觉率显著降低', '医疗 / 数学 / 编程全面'] },
  'gpt-5-1': { arch: 'GPT-5 架构 + 自适应推理时长调度（按问题难度分配思考预算）', traits: ['自适应思考节奏', '更温暖的对话风格'] },
  'gpt-5-2': { arch: 'GPT-5 系列旗舰：长时程多步推理 + 专业知识工作优化，Instant / Thinking 双模式', traits: ['长任务连续执行', 'GDPval 知识工作专家级', 'Pro 版推理更深处满分 AIME'] },
  'gpt-5-4': { arch: '未公开（官方未披露架构细节）', traits: ['官方产品页已列出', '2026 年迭代版本'] },
  'gpt-5-5': { arch: '未公开（媒体未披露架构细节）', traits: ['ChatGPT 默认模型', '2026 年高频迭代一环'] },
  'gpt-5-6': { arch: '三档家族架构：Sol（旗舰）/ Terra（均衡）/ Luna（轻量），支持 max/ultra 多智能体协作模式', traits: ['档位化产品线', '多智能体协作', 'Codex 并入 ChatGPT'] },

  /* ============ Anthropic ============ */
  'claude-1': { arch: 'Transformer 语言模型 + HHH（有用/诚实/无害）偏好对齐训练', traits: ['安全性优先设计', 'Constitutional AI 的前身探索'] },
  'claude-2': { arch: 'Transformer + RLHF / Constitutional AI（宪法式 AI 反馈）对齐，100K 上下文', traits: ['宪法式 AI 对齐', '长文档问答'] },
  'claude-3': { arch: '三档家族（Haiku/Sonnet/Opus）共享训练方法 + 视觉编码器接入', traits: ['视觉理解', '企业级工具链', '档位化定价'] },
  'claude-3-5-sonnet': { arch: 'Claude 3 架构基础上的数据质量与训练配方升级', traits: ['Artifacts 实时预览', '编程能力跃升', '小模型越级打大模型'] },
  'claude-3-5-haiku': { arch: '轻量高速架构，面向低延迟场景优化', traits: ['高性价比', '低延迟', '适合分类/大规模调用'] },
  'claude-3-7': { arch: '混合推理架构：同一模型内可开关"扩展思考"（extended thinking）模式', traits: ['可见完整思维链', '思考预算可控', 'Claude Code CLI 同步发布'] },
  'claude-4': { arch: '混合推理 + 延伸思考（工具调用间穿插思考 interleaved thinking）+ 记忆工具', traits: ['长时程 Agent（数小时自主）', '工具使用中的思考', '记忆能力'] },
  'claude-4-5-sonnet': { arch: 'Claude 4 架构优化：上下文管理 + 长程任务持久性强化', traits: ['30 小时长程自主', '上下文编辑/压缩', '编程全球第一梯队'] },
  'claude-haiku-4-5': { arch: '近旗舰智能的轻量架构（速度/成本/智能三角优化）', traits: ['子代理编排首选', '3 倍速、1/3 价格'] },
  'claude-4-5-opus': { arch: 'Opus 旗舰：推理力度（effort）可调，高力度下深度思考', traits: ['effort 参数控制算力', 'SWE-bench 80.9%', '价格降至原 1/3'] },
  'claude-sonnet-4-6': { arch: '未公开（媒体披露的过渡版本）', traits: ['Sonnet 线迭代'] },
  'claude-fable-5': { arch: '未公开（社区消息，官方未确认）', traits: ['定位超旗舰', '待官方证实'] },
  'claude-sonnet-5': { arch: '未公开（代号 Fennec，社区消息）', traits: ['Agentic 能力强化', '高性价比'] },
  'claude-opus-5': { arch: '未公开（社区消息）', traits: ['半价逼近旗舰', '待官方证实'] },

  /* ============ Google DeepMind ============ */
  'gemini-1': { arch: '原生多模态 Transformer：文本/图像/音频/视频从预训练起联合建模（非后接适配器）+ TPU v4/v5e 训练', traits: ['原生多模态起步', '三档产品线', 'MMLU 首破 90%'] },
  'gemini-1-5': { arch: 'MoE 稀疏激活架构 + 长序列迁移训练（上下文外推至 100 万~200 万 token）', traits: ['MoE 高效推理', '百万级上下文', '视频理解标杆'] },
  'gemini-2': { arch: '原生工具调用 + Multimodal Live 实时多模态流 + 原生图像/语音输出', traits: ['Agent 时代原型', '实时语音视频对话', '代码执行/搜索内置'] },
  'gemini-2-5-pro': { arch: '"思考预算"（thinking budget）可控的推理模型：按需分配推理计算', traits: ['思考预算可调', 'LMArena 登顶', '全模态输入'] },
  'gemini-3-pro': { arch: 'Deep Think 深度思考 + Agentic 执行引擎 + 2M 上下文规划', traits: ['深度思考模式', 'Antigravity 开发平台', '长上下文 Agentic'] },
  'gemini-3-1-pro': { arch: 'Gemini 3 Pro 的核心智能升级版（训练配方与推理优化）', traits: ['复杂任务处理', '全产品线铺开'] },
  'gemini-3-5-pro': { arch: '未公开（传闻企业预览中）', traits: ['待官方发布'] },

  /* ============ xAI ============ */
  'grok-1': { arch: '314B 参数 Transformer（后开源权重），接入 X 平台实时检索增强', traits: ['实时信息流', '幽默人设', '314B 权重开源'] },
  'grok-1-5': { arch: 'Grok-1 架构的上下文扩展版（128K）', traits: ['长上下文', '数学推理增强'] },
  'grok-1-5v': { arch: 'Grok-1.5 + 视觉编码器（多学科视觉推理）', traits: ['文档/图表/截图理解'] },
  'grok-2': { arch: '文本 + 图像生成一体化（FLUX 图像模型集成）', traits: ['图像生成', 'X 平台深度集成'] },
  'grok-3': { arch: 'Colossus 约 20 万卡 GPU 集群训练 + Think 思考模式 + DeepSearch 智能体检索', traits: ['超大规模算力', '思考模式', '实时检索'] },
  'grok-4': { arch: '多智能体并行推理（Heavy 版多实例并行求解投票）+ 强化学习思维链', traits: ['Multi-Agent 投票', 'HLE 当时最强', '原生工具使用'] },
  'grok-4-1': { arch: 'Grok-4 优化版：情感智商（EQ）与长对话一致性增强', traits: ['情感智能', '全端覆盖（grok.com / X / App）'] },
  'grok-5': { arch: '训练中（10 万卡级集群，2025-10 启动），官方称冲击 AGI 级', traits: ['跳票中', '目标 AGI 级'] },

  /* ============ Meta ============ */
  'llama-1': { arch: 'Transformer 解码器 + RMSNorm 前置归一化 + SwiGLU 激活 + RoPE 旋转位置编码', traits: ['开源基座模板', '数据质量优先于参数规模', '研究许可'] },
  'llama-2': { arch: 'LLaMA 1 架构 + 70B 档 GQA 分组查询注意力 + RLHF 对话对齐', traits: ['免费商用', 'Chat 对话版', '安全负向缓解'] },
  'llama-3': { arch: 'Llama 2 架构优化 + 15T tokens 训练 + 128K 大词表 + GQA 全系标配', traits: ['数据扩展', '词表效率', 'Meta AI 助手底座'] },
  'llama-3-1': { arch: '405B 稠密架构 + RoPE 缩放扩展至 128K 上下文', traits: ['当时最强开源', '长上下文', '生态工具链成熟'] },
  'llama-3-2': { arch: '1B/3B 剪枝蒸馏端侧模型 + 11B/90B 视觉适配器（cross-attention）', traits: ['端侧可跑', '视觉适配器架构'] },
  'llama-3-3': { arch: '70B 稠密，从 405B 蒸馏 + 合成数据强化', traits: ['70B 达 405B 水准', '多语言增强'] },
  'llama-4-scout': { arch: '原生多模态 MoE：17B 激活 / 16 专家 + iRoPE 交错注意力（10M 上下文）', traits: ['千万级上下文', '单卡 H100 可跑', '原生多模态'] },
  'llama-4-maverick': { arch: '17B 激活 / 128 专家 MoE + 原生多模态联合预训练', traits: ['大专家数 MoE', '对标 GPT-4o / DeepSeek-V3'] },
  'llama-4-behemoth': { arch: '约 2 万亿参数 MoE（28B 激活 / 16 专家），作为教师模型', traits: ['2T 级', '持续跳票未发布'] },
  'llama-glimmer': { arch: '30B 参数，面向本地 Agent 工作流优化（单台 PC/Mac 可跑）', traits: ['本地 Agent', '端侧友好'] },

  /* ============ 字节跳动 ============ */
  'skylark': { arch: 'Transformer + 大规模中英文混合语料训练', traits: ['首批备案', '抖音/飞书生态底座'] },
  'doubao-1': { arch: '多尺寸家族（Pro/Lite/character 等）+ 字节自研训练配方', traits: ['超低定价', '50+ 内部业务验证'] },
  'doubao-1-5': { arch: '稀疏 MoE："自学密度"高稀疏度架构（7.1B 激活），推理开销低', traits: ['高密度稀疏 MoE', '性能对标 GPT-4o'] },
  'doubao-1-6': { arch: '全模态统一架构（文本/图像/音频/视频）+ 深度思考模式切换', traits: ['一个家族覆盖全模态', '深度思考', '火山方舟 MCP 生态'] },
  'doubao-2': { arch: '多模态 Agent 架构（Pro/Lite/Mini/Code 四版本），面向生产级任务执行', traits: ['生产级 Agent 执行力', 'GUI 操作', 'Seedance/Seedream 同代矩阵'] },
  'doubao-2-lite': { arch: '原生统一全模态理解（视频/图像/音频/文本联合建模）', traits: ['视频原生理解', 'Agent/GUI 能力升级'] },

  /* ============ 阿里巴巴 ============ */
  'qwen-1': { arch: 'Transformer 解码器 + 中文优化词表，7B~72B 全尺寸开源', traits: ['中文开源标杆', '全尺寸开放'] },
  'qwen-1-5': { arch: 'Qwen 架构整理版：0.5B~110B 六规格，统一 HF 生态接口', traits: ['生态爆发起点', '全规格覆盖'] },
  'qwen-2': { arch: 'GQA 分组查询注意力 + 151K 扩展词表 + 双语对齐优化', traits: ['29 种语言', 'Apache 2.0', '代码/数学增强'] },
  'qwen-2-5': { arch: 'Qwen2 架构 + 大幅扩充预训练数据（18T tokens）与后训练对齐', traits: ['全尺寸矩阵', '数学/代码专项版本'] },
  'qwq-32b': { arch: '32B 稠密 + 规模化强化学习推理训练（类 o1 路线）', traits: ['小参数推理黑马', 'RL 规模化', 'Apache 2.0'] },
  'qwen3': { arch: 'MoE（235B 总参 / 22B 激活）+ 思考/非思考双模式统一 + 119 语言', traits: ['混合思考模式', '衍生模型生态全球第一', 'Apache 2.0'] },
  'qwen3-coder': { arch: '480B 总参 / 35B 激活 MoE + 仓库级代码预训练 + Agentic 强化学习', traits: ['开源编程旗舰', '256K 上下文', '工具调用编排'] },
  'qwen3-max': { arch: '万亿参数级 MoE 闭源旗舰', traits: ['阿里首个万亿旗舰', 'SWE-bench 69.6'] },
  'qwen3-5-plus': { arch: '未公开（除夕发布的开年旗舰）', traits: ['2026 迭代序幕'] },
  'qwen3-5-omni': { arch: '全模态统一架构：文本/图片/音频/音视频理解与交互', traits: ['四模态统一', 'Flash 轻量版'] },
  'qwen3-7-max': { arch: '万亿级 MoE 预览版', traits: ['峰会双旗舰', '预览阶段'] },
  'qwen3-8-max': { arch: '基于 Qwen3.5 架构的迭代旗舰', traits: ['8 月最新闭源旗舰'] },
  'qwen3-8-2t': { arch: '稀疏 MoE：2.4 万亿总参 / 约 950 亿激活 + 混合注意力机制', traits: ['全球最大开源模型之一', '混合注意力'] },
  'qwen3-8-flash': { arch: '125B MoE 轻量架构，训练成本仅为前代 1/9', traits: ['极致成本', 'MoE 轻量'] },

  /* ============ 深度求索 ============ */
  'deepseek-coder': { arch: 'Transformer + 仓库级代码预训练（Fill-in-the-Middle 中间填充目标）', traits: ['项目级代码理解', 'MIT 开源'] },
  'deepseek-v2': { arch: 'MLA 多头潜在注意力（KV 缓存压缩约 93%）+ 细粒度 MoE（236B 总参 / 21B 激活）', traits: ['MLA 架构创新', '极低推理成本', '"价格屠夫"'] },
  'deepseek-v2-5': { arch: 'V2 架构（MLA + MoE），通用对话与代码双能力合并训练', traits: ['通用+代码合一'] },
  'deepseek-v3': { arch: 'MLA + DeepSeekMoE（256 专家 / 每 token 激活 8 个）+ FP8 混合精度训练 + MTP 多 token 预测', traits: ['FP8 训练开创', 'MTP 解码加速', '约 557 万美元级训练成本'] },
  'deepseek-r1': { arch: 'V3 基座 + 纯强化学习（GRPO 组相对策略优化）推理训练，R1-Zero 无需监督微调', traits: ['纯 RL 涌现思维链', 'MIT 协议可蒸馏', '震动硅谷'] },
  'r1-0528': { arch: 'R1 迭代：更长思维链 + 推理深度强化', traits: ['AIME 87.5%', '逼近 o3-high'] },
  'deepseek-v3-1': { arch: '混合思考架构：同一模型内切换思考/非思考模式，Agent 工具调用强化', traits: ['一模型双模式', 'Agent 编程增强'] },
  'v3-2-exp': { arch: 'V3.1 + DSA 动态稀疏注意力（长上下文按需聚焦关键 token）', traits: ['长上下文服务成本大降', 'API 价格减半'] },
  'v3-2': { arch: 'DSA 稀疏注意力转正版（MLA → DSA 演进）', traits: ['DSA 架构正式版'] },
  'deepseek-v4-preview': { arch: '新一代 V4 架构（官方未完整披露），全系列支持百万级上下文', traits: ['1M 上下文', '编码能力跃迁（据报道）'] },
  'deepseek-v4-pro': { arch: 'V4 系列旗舰版 + 1M 上下文（架构细节官方未完整披露）', traits: ['旗舰 + Flash 双版本', '新定价方案'] },
  'v4-flash-vision': { arch: 'V4-Flash + 视觉编码器（实验性多模态）', traits: ['DeepSeek 首个视觉模型', '实验性质'] },

  /* ============ 月之暗面 ============ */
  'kimi-chat': { arch: 'Transformer + 长上下文工程（20 万汉字无损上下文检索栈）', traits: ['长文本起家', '长文档问答标杆'] },
  'kimi-2m': { arch: '200 万字上下文压缩与检索工程（渐进式摘要 + 向量检索）', traits: ['当时全球最长上下文'] },
  'kimi-k1-5': { arch: '多模态强化学习：long-CoT 长思维链 + online policy optimization', traits: ['多模态 RL', 'o1 级数学/视觉推理', '论文公开未开源'] },
  'kimi-k2': { arch: 'MoE 架构：1 万亿总参 / 32B 激活（384 专家）+ MLA 注意力 + Muon 优化器训练', traits: ['Agentic 合成数据训练', '工具调用原生', '超低 API 定价'] },
  'kimi-k2-thinking': { arch: 'K2 基座 + 思维链强化学习，支持 300 步连续工具调用', traits: ['长程 Agent 推理', 'HLE 44.9% 超 GPT-5', '开源'] },
  'kimi-k2-5': { arch: 'K2 迭代：加入视觉 + GUI 操作能力（视觉 Agent）', traits: ['开源转折点', 'GUI 自动化'] },
  'kimi-k2-6': { arch: 'K2 系迭代版本', traits: ['Cursor 等产品底座'] },
  'kimi-k3': { arch: '全新架构（官方宣传 2.8 万亿参数，细节未完整披露）', traits: ['全球参数量最大开源模型', '全新架构设计', '接近 Anthropic 前沿水平'] },

  /* ============ 智谱 ============ */
  'glm-130b': { arch: 'GLM 自回归填空（autoregressive blank infilling）架构，1300 亿参数', traits: ['中英双语', 'INT4 量化部署', 'ICLR 论文'] },
  'chatglm-6b': { arch: 'GLM 架构 6B + 指令微调对话对齐', traits: ['6G 显存可跑', '国内开源启蒙'] },
  'chatglm-2-3': { arch: 'GLM 改进版：FlashAttention + 多查询注意力（MQA）+ 32K 上下文', traits: ['推理提速', '长下文', '工具调用'] },
  'glm-4': { arch: 'GLM-4 基座 + All Tools（自动调度 Python/搜索/绘图）+ AgentGym 智能体训练', traits: ['工具自动调度', '4-Plus 对标 GPT-4o'] },
  'glm-zero': { arch: 'GLM-Zero 思维链强化学习推理（类 o1 路线探索）', traits: ['推理路线起点'] },
  'glm-4-5': { arch: 'MoE：355B 总参 / 32B 激活，推理、编码、Agent 三能力统一原生训练', traits: ['三能力融合', 'MIT 协议', 'Air 轻量版'] },
  'glm-4-6': { arch: 'GLM-4.5 架构迭代 + 200K 上下文', traits: ['真实编程增强', '前端代码强'] },
  'glm-5': { arch: '新一代 GLM 基座（细节未完整披露），编程与 Agent 深度强化', traits: ['开源编程/Agent 领先', '2026 开年旗舰'] },
  'glm-5-turbo': { arch: '面向工具调用与 Skills 编排特化优化的基座模型', traits: ['多步任务稳定性', 'Agent 工具链'] },
  'glm-5-2': { arch: 'GLM-5 架构迭代版', traits: ['年中迭代'] },
  'glm-5-3': { arch: '基座不变 + 极致后训练 Scaling（大规模可验证奖励的强化学习，聚焦编程与网络安全）', traits: ['后训练 Scaling 标杆', '可验证奖励强化学习', '面向复杂软件工程'] },
  'glm-5-3-flash': { arch: '稀疏注意力 + 线性注意力混合架构（开源前沿模型首例）', traits: ['混合注意力架构', '长上下文成本大降'] },

  /* ============ MiniMax ============ */
  'abab-5-5': { arch: 'MoE 混合专家架构（国内较早采用）', traits: ['早期 MoE 实践', 'C 端产品矩阵底座'] },
  'abab-6-5': { arch: 'MoE 架构 + 245K 长上下文', traits: ['长文本', '中文对标 GPT-4 级'] },
  'minimax-text-01': { arch: '闪电注意力（Lightning Attention 线性注意力）+ 456B 总参 / 45.9B 激活 MoE', traits: ['400 万 token 上下文', '线性注意力开创'] },
  'minimax-m1': { arch: 'Text-01 基座 + 大规模强化学习思维链训练（cis 训练策略）', traits: ['首个开源混合注意力推理模型', '1M 上下文推理', '训练成本约 512 万美元'] },
  'minimax-m2': { arch: '230B 总参 / 仅 10B 激活的超轻 MoE，Agent 原生设计（交错思考 interleaved thinking）', traits: ['10B 激活极致轻量', '思考-工具-思考交错', '云本地环境打通'] },
  'minimax-m2-1': { arch: 'M2 架构迭代：多语言编程强化', traits: ['代码工程体验', 'highspeed 高速版'] },
  'minimax-m2-5': { arch: 'Agent 原生生产级架构（全栈交付：后端逻辑 + 数据库设计）', traits: ['对标 Claude Opus 4.6', '真全栈交付', 'PC 多端部署'] },
  'minimax-m2-7': { arch: 'Agent 场景特化迭代（媒体披露）', traits: ['AI 智能体场景'] },

  /* ============ 腾讯 ============ */
  'hunyuan-1': { arch: '自研大模型（传 MoE 混合专家，官方未确认细节），全生态产品接入', traits: ['微信/腾讯云/会议全生态', '万亿级参数传闻', '早期中文旗舰'] },
  'hunyuan-large': { arch: 'MoE 稀疏架构：389B 总参 / 52B 激活 + 256K 长上下文', traits: ['当时最大开源 MoE', '长上下文无衰减', '同步开源视觉版'] },
  'hunyuan-turbo': { arch: '旗舰版工程优化：推理加速与成本优化（速度翻倍、成本减半）', traits: ['推理速度翻倍', '中文指令跟随强'] },
  'hunyuan-video': { arch: '视频扩散模型：3D VAE + DiT（扩散 Transformer）双流压缩，13B 参数', traits: ['开源视频生成标杆', '动态稳定性强'] },
  'hunyuan-3d-2': { arch: '3D 生成流水线：3D DiT + Shape VAE + 网格重建（文/图生 3D 资产）', traits: ['秒级 3D 生成', '网格 + 纹理成套输出'] },
  'hunyuan-turbos': { arch: 'MoE 快思考架构：首字延迟降低 44%，数学/推理与多模态升级', traits: ['快思考低延迟', '混合专家架构'] },
  'hunyuan-t1': { arch: 'Mamba-Transformer 混合架构（MoE）：业界首个将 Mamba 大规模用于生产环境', traits: ['Mamba 混合架构首例', '深度思考推理', '长文本推理成本更优'] },
  'hunyuan-a13b': { arch: 'MoE：80B 总参 / 13B 激活，支持快/慢思考双模式与 Agent 工具调用', traits: ['13B 激活轻量高性能', '双模式推理', '端侧友好'] },
  'hunyuan-image-3': { arch: '原生多模态统一架构文生图模型：80B MoE，图文联合建模', traits: ['当时最大开源文生图', '原生多模态'] },
  'hunyuan-video-15': { arch: '8.3B 轻量视频 DiT：支持高分辨率生成，蒸馏后消费级显卡可部署', traits: ['轻量高清', '低成本部署'] },
  'hunyuan-hy3': { arch: '未公开（规格待补充，以官方公告为准）', traits: ['待补充规格'] },
  'hunyuan-hy4': { arch: '未公开（规格待补充，以官方公告为准）', traits: ['最新一代旗舰（2026-09）', '待补充规格'] },
};
