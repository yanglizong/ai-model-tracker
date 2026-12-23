/* =====================================================================
 * 架构图解库 ——「DeepSeek 架构」模块数据源（专家级）
 * ---------------------------------------------------------------------
 * ARCH 按厂商 id 组织（当前收录 deepseek，后续可扩展其他厂商）。
 *   evolution  架构演进脉络：[{ ver, date, node, note }]
 *   modules    架构要点卡片：
 *     summary  一句话总览
 *     detail   原理详解段落数组（纯文本，渲染时转义）
 *     math     关键公式（HTML 片段，含上下标；渲染进 .arch-formula 块）
 *     specs    关键参数表 [[名称, 值], ...]
 *     points   意义与影响列表
 *     refs     原始文献（论文 / 官方报告）
 *     diagram  示意图类型：moe | mla | fp8 | mtp | grpo | dsa | pending
 * 数据纪律：公式与数字以厂商公开论文/报告为准；未公开处不做推测。
 * ===================================================================== */

const ARCH = {
  deepseek: {
    companyId: 'deepseek',
    title: 'DeepSeek 架构图解',
    intro: 'DeepSeek 以"极致算法-工程效率"著称：MLA 低秩注意力压缩、细粒度 MoE、FP8 混合精度训练、GRPO 纯强化学习与 DSA 稀疏注意力，构成一条完整的"算法-系统协同设计"路线。以下按模块给出原理详解、关键公式（论文口径）、参数与文献。',
    evolution: [
      { ver: 'V2', date: '2024-05', node: 'MLA + 细粒度 MoE', note: 'KV 缓存压缩约 93%，API 价格大降' },
      { ver: 'V3', date: '2024-12', node: 'FP8 训练 + MTP', note: '671B 总参 / 37B 激活' },
      { ver: 'R1', date: '2025-01', node: 'GRPO 纯强化学习', note: 'R1-Zero 无需 SFT 涌现思维链' },
      { ver: 'V3.1', date: '2025-08', node: '混合推理', note: '同一模型切换思考 / 非思考' },
      { ver: 'V3.2-Exp', date: '2025-09', node: 'DSA 动态稀疏注意力', note: '长上下文成本再降' },
      { ver: 'V4 预览', date: '2026-04', node: '百万级上下文', note: '全系列 1M 上下文' },
      { ver: 'V4-Pro / Flash', date: '2026-08', node: '旗舰 + 轻量双线', note: 'Agent 能力大幅增强' },
      { ver: 'V4.1-Flash', date: '2026-09-10', node: 'CED + CSA2 + FP4 KV', note: 'KV 缓存 ≈ V4-Flash 的 1/4，MIT 开源' },
    ],
    modules: [
      {
        id: 'mla', name: 'MLA 多头潜在注意力', tag: '注意力', since: 'V2（2024-05）', diagram: 'mla',
        summary: '对 K/V 做**低秩联合压缩**，推理只缓存潜在向量 c_KV，注意力时通过**矩阵吸收**直接在压缩空间计算 —— KV 缓存压缩约 **93%**，且表达力优于 MQA/GQA。',
        detail: [
          '标准 MHA 的推理成本问题：每个 token、每一层都要缓存全部头的 K/V。以 V2 配置（n_h=128 头、每头 d_h=128）计，KV 缓存为 2×128×128 = 32768 元素/层/token；上下文越长、并发批量越大，这部分显存线性膨胀，成为解码（decode）阶段的绝对瓶颈。',
          'MLA 的解法是低秩联合压缩：把每个 token 的隐藏态 h_t 投影到一个低维潜在向量 c_KV（V2 取 512 维），K/V 都从这个向量还原。推理时只缓存 c_KV，外加为携带位置信息而单独计算的解耦 RoPE 键 k^R（64 维）——合计 576 元素/层/token，论文口径压缩 93.3%。',
          'RoPE 与低秩压缩存在天然冲突：RoPE 是位置相关的旋转，直接作用在压缩后的 c_KV 上会破坏可还原性。MLA 用"解耦 RoPE"解决——内容路径（c_KV 还原的 q^C/k^C）不带旋转，位置路径用独立的小维度 q^R/k^R 承担旋转，最终注意力分数是两部分之和。',
          '工程上的关键一步是"矩阵吸收"（absorb）：由于 k = W_UK·c_KV，可把 W_UK 吸收进查询侧投影（q̃ = (W_UQ^R W_UK)ᵀ 相关组合），v 的还原矩阵 W_UV 吸收进输出投影 W_O——推理全程不需要显式物化还原后的 K/V，在压缩空间直接完成注意力，硬件效率不受损。',
          '对比 MQA/GQA：它们通过"多查询共享少量 KV 头"减少缓存，但表达力随头数共享而下降；MLA 是全体头共享一个低秩潜在空间，各头仍拥有独立的还原视角，效果接近 MHA 而缓存接近 MQA。这一设计后被 Kimi、MiniMax 等开源模型广泛借鉴。',
        ],
        math: [
          { label: '低秩压缩（只缓存 c_KV）', html: 'c<sub>KV</sub> = W<sub>DKV</sub>·h<sub>t</sub>，c<sub>KV</sub> ∈ ℝ<sup>512</sup>' },
          { label: '上投影还原 K/V', html: 'k<sub>t</sub><sup>C</sup> = W<sub>UK</sub>·c<sub>KV</sub>，v<sub>t</sub><sup>C</sup> = W<sub>UV</sub>·c<sub>KV</sub>' },
          { label: '解耦 RoPE 的注意力打分', html: 'a<sub>t,s</sub> = (q<sub>t</sub><sup>C</sup>)ᵀk<sub>s</sub><sup>C</sup> + (q<sub>t</sub><sup>R</sup>)ᵀk<sub>s</sub><sup>R</sup>' },
          { label: '缓存对比（元素数/层/token）', html: 'MHA：2·n<sub>h</sub>·d<sub>h</sub> = 2×128×128 = 32768 ｜ MLA：c<sub>KV</sub>(512) ⊕ k<sup>R</sup>(64) = 576 → 压缩 93.3%' },
          { label: '矩阵吸收（推理免还原）', html: 'W<sub>UK</sub> → 吸收进查询侧投影；W<sub>UV</sub> → 吸收进输出投影 W<sub>O</sub>' },
        ],
        specs: [
          ['引入版本', 'V2（2024-05）'],
          ['潜在维度', 'c_KV = 512 + 解耦 RoPE 键 64（V2）'],
          ['KV 缓存压缩', '约 93.3%（论文口径）'],
          ['对比方案', 'MQA / GQA（共享 KV 头，表达力受限）'],
          ['沿用情况', 'V3 / R1 / V3.x / V4 系列持续沿用'],
        ],
        points: [
          '长上下文（128K+）解码显存门槛大幅降低，"价格屠夫"定价的底层原因之一',
          '表达力优于 MQA/GQA：全头共享低秩空间而非直接砍头数',
          '矩阵吸收实现使其硬件效率无损，成为开源社区被借鉴最多的注意力设计',
        ],
        refs: [
          'DeepSeek-V2 Technical Report（arXiv:2405.04434）',
          'DeepSeek-V3 Technical Report（arXiv:2412.19437）',
        ],
      },
      {
        id: 'moe', name: 'DeepSeekMoE 细粒度专家', tag: 'MoE', since: 'V2 / V3', diagram: 'moe',
        summary: '**细粒度切分专家**（V3：256 选 8）+ **共享专家**隔离通用知识 + **无辅助损失负载均衡**（bias 修正路由）。',
        detail: [
          'MoE 的目标函数等价于"用条件计算换参数规模"：FFN 层被替换为 N 个专家，每个 token 经路由器打分只走 Top-K 个。DeepSeekMoE 的第一处改造是"细粒度"：把传统的大专家再切成 m 份小专家、激活数同比放大（V2：160 路由选 6 + 2 共享；V3：256 路由选 8 + 1 共享）。同样激活参数下，可组合的专家集合从 C(N,K) 变为 C(mN,mK)，组合数呈指数增长，专家分工可以更细。',
          '第二处改造是"共享专家隔离"：固定保留 1（V2 为 2）个对所有 token 强制激活的共享专家，专门承载通用模式；这样路由专家之间不必再各自冗余学习共性知识，参数利用更充分。V3 中前 3 层为稠密 FFN，其余层为 MoE 层。',
          '路由公式上，V3 采用 sigmoid 打分 + 可学习偏置 b_j 的 Top-K 选择：b_j 只参与"选谁"，不参与门控权重的归一化，通过训练中动态增减 b_j 把负载拉回均衡 —— 这就是"无辅助损失的负载均衡"，避免了传统辅助损失（auxiliary loss）对主损失的干扰。',
          '系统层配合：V3 还使用设备受限路由（device-limited routing），控制每个 token 命中的专家所在设备数，把 All-to-All 通信的规模压住；叠加互补的序列级辅助损失（极小系数）防止单条序列内的极端失衡。最终 V3 以 671B 总参 / 37B 激活实现接近稠密旗舰的效果，激活比例约 1/18。',
        ],
        math: [
          { label: 'MoE 层输出（共享 + 路由）', html: 'h′<sub>t</sub> = u<sub>t</sub> + ∑<sub>i=1..N<sub>s</sub></sub> FFN<sub>i</sub><sup>s</sup>(u<sub>t</sub>) + ∑<sub>j∈TopK(s′<sub>j</sub>)</sub> g′<sub>j</sub>·FFN<sub>j</sub><sup>r</sup>(u<sub>t</sub>)' },
          { label: '路由打分（bias 修正，只影响选择）', html: 's′<sub>j</sub> = σ(u<sub>t</sub>ᵀe<sub>j</sub>) + b<sub>j</sub>' },
          { label: '门控权重（Top-K 内归一化）', html: 'g′<sub>j</sub> = s′<sub>j</sub> / ∑<sub>i∈TopK</sub> s′<sub>i</sub>' },
          { label: '组合空间（细粒度的意义）', html: 'Top-8 of 256 ≈ 4.1×10¹⁴ 种专家组合 ≫ Top-8 of 32 ≈ 10⁷' },
        ],
        specs: [
          ['V2 配置', '160 路由专家选 6 + 2 共享'],
          ['V3 配置', '256 路由专家选 8 + 1 共享（前 3 层稠密）'],
          ['总参 / 激活', '671B / 约 37B（V3）'],
          ['负载均衡', '无辅助损失（动态 bias）+ 序列级小系数辅助'],
          ['通信优化', '设备受限路由（device-limited routing）'],
        ],
        points: [
          '细粒度 + 共享专家：同等激活预算下专家分工更细、参数冗余更少',
          '无辅助损失均衡避免主损失被干扰，训练更稳',
          '激活比约 1/18：条件计算把"大参数、低成本"变成现实',
        ],
        refs: [
          'DeepSeek-V2 Technical Report（arXiv:2405.04434）',
          'DeepSeek-V3 Technical Report（arXiv:2412.19437）',
        ],
      },
      {
        id: 'fp8', name: 'FP8 混合精度训练', tag: '训练', since: 'V3（2024-12）', diagram: 'fp8',
        summary: 'GEMM 用 **FP8**（前向 E4M3 / 反向 E5M2）+ **细粒度 tile 级缩放** + **高精度累加**，主权重与敏感环节保留 BF16/FP32。',
        detail: [
          '训练显存的三座大山是权重、梯度与优化器状态（Adam 系需额外存一阶/二阶动量）。FP8 把参与 GEMM 的操作数从 16 位压到 8 位，显存与 HBM 带宽压力接近减半；在大规模集群上，通信量（如 All-Reduce / 分片权重传输）也随之下降。',
          '格式分工：E4M3 有 3 位尾数、精度较高，用于对误差更敏感的前向传播；E5M2 有 5 位指数、动态范围大，用于梯度易溢出的反向传播。',
          '量化误差控制的三件套：① 细粒度缩放——激活按 1×128 tile、权重按 128×128 block 分别计算缩放因子（离群值只污染自己所在的 tile，而不是整张矩阵）；② 高精度累加——Tensor Core 的 FP8 乘加结果每 128 个元素提升（promotion）到 CUDA Core 的 FP32 寄存器累加一次；③ 关键路径保护——主权重、嵌入、输出头、归一化、Adam 状态等保持 BF16/FP32，部分算子在线量化（每步重算 amax）。',
          '综合效果：V3 在 14.8T tokens 上完成预训练仅用 2.788M H800 GPU 时，按每 GPU 时 2 美元计约 557.6 万美元 —— 首次把万亿参数级模型的训练成本压到"中小公司可讨论"的量级，直接改变了行业对低精度训练的预期。',
        ],
        math: [
          { label: '细粒度量化（tile 级缩放）', html: 'act：1×128 tile 独立缩放 ｜ weight：128×128 block 独立缩放 → x̂ = s·Q(x/s)' },
          { label: '格式分工', html: '前向 GEMM：E4M3（3 位尾数，重精度）｜ 反向 GEMM：E5M2（5 位指数，防溢出）' },
          { label: '高精度累加', html: 'FP8 Tensor Core 乘加 → 每 128 元素 promotion 到 CUDA Core FP32 累加' },
          { label: '训练规模（V3）', html: '14.8T tokens · 2.788M H800 GPU·h ≈ $5.576M（$2/GPU·h 口径）' },
        ],
        specs: [
          ['引入版本', 'V3（2024-12）'],
          ['量化粒度', '激活 1×128 tile / 权重 128×128 block'],
          ['前向 / 反向', 'E4M3 / E5M2'],
          ['累加与敏感环节', 'FP32 累加；主权重等保持 BF16/FP32'],
          ['训练成本', '≈ $5.576M（2.788M H800 GPU·h）'],
        ],
        points: [
          '显存与带宽接近减半，几乎不掉点的大规模验证',
          '训练成本数量级下探，改变行业对前沿模型训练门槛的预期',
          '推动推理框架与芯片把 FP8 作为一等公民支持',
        ],
        refs: [
          'DeepSeek-V3 Technical Report（arXiv:2412.19437）· FP8 Mixed Precision 章节',
        ],
      },
      {
        id: 'mtp', name: 'MTP 多 token 预测', tag: '训练 / 推理', since: 'V3（2024-12）', diagram: 'mtp',
        summary: '按"深度"**串行挂载**轻量预测模块，每个位置**多监督一路未来 token**：训练信号更密、推理可作**自投机草稿**。',
        detail: [
          '自回归语言模型的训练目标是单点预测：每个位置只监督紧邻的下一个 token。Meta 此前的 Multi-Token Prediction 研究表明多位置联合预测有利于规划能力，DeepSeek 把它工程化为"可插拔的深度模块"并保留了推理时的价值。',
          'V3 的 MTP 为 D=1（单个额外深度）：每个 MTP 模块包含一个投影矩阵 M（把上一深度的隐藏态与"实际下一个 token"的嵌入拼接后映射回模型维度）、一个轻量 Transformer 块，并与主模型共享词表输出头。各深度串行连接：先主模型算出 h，再由 MTP 块在该基础上预测下一个位置。',
          '训练收益：每个位置从"1 路监督"变成"2 路监督"，等效于对"提前规划"施加了直接梯度；同时密集信号对数据效率与表示学习都有增益（论文消融显示主要指标小幅提升）。',
          '推理收益：MTP 模块天然是自投机（self-speculative）草稿器 —— 草稿与验证共享同一套主模型权重（无需另训草稿模型），接受率高于独立草稿器；配合 batch 验证可显著提升解码吞吐。部署时也可选择丢弃 MTP 模块、只保留主模型，灵活不侵入。',
        ],
        math: [
          { label: '深度 k 的输入（拼接上一深度状态与真实下一 token）', html: 'h<sub>i</sub><sup>0</sup> = Norm(M<sub>i</sub>[concat(h<sub>i−1</sub><sup>k</sup>, Emb(t<sub>i+1</sub>))])' },
          { label: '深度内 Transformer 块', html: 'h<sub>i</sub><sup>k</sup> = T<sup>(k)</sup><sub>MTP</sub>(h<sub>i</sub><sup>0</sup>)' },
          { label: '共享输出头预测未来位置', html: 'p<sub>i+1+k</sub> = OutHead(h<sub>i</sub><sup>k</sup>)（V3 取 D=1，多预测 1 个 token）' },
        ],
        specs: [
          ['引入版本', 'V3（2024-12）'],
          ['模块深度', 'D = 1（每位置多监督 1 个 token）'],
          ['结构', '投影 M + 轻量 Transformer 块 + 共享输出头'],
          ['推理用法', '自投机解码草稿 / 可整体丢弃'],
        ],
        points: [
          '训练：每位置双路监督，数据效率与规划能力小幅增益',
          '推理：共享权重的自投机解码，吞吐提升且不损质量',
          '与 MLA 组合成"缓存省 + 解码快"的完整效率方案',
        ],
        refs: [
          'DeepSeek-V3 Technical Report（arXiv:2412.19437）· Multi-Token Prediction 章节',
          'Better & Faster Large Language Models via Multi-token Prediction（Meta, arXiv:2404.19737）',
        ],
      },
      {
        id: 'grpo', name: 'GRPO 纯强化学习（R1）', tag: '推理训练', since: 'R1（2025-01）', diagram: 'grpo',
        summary: '**组内相对优势**替代 critic：对同一问题采样一组回答、以组均值当基线；R1-Zero 证明**纯 RL** 可直接涌现长思维链。',
        detail: [
          'PPO 训练 LLM 需要四套模型协同：策略、参考、奖励、价值（critic）。critic 与策略同规模，显存翻倍且其价值估计本身是训练不稳定的来源之一。',
          'GRPO（组相对策略优化，源自 DeepSeekMath）的做法：对每个问题 q 采样 G 个回答 {o_1..o_G}，用可验证奖励（如答案正确性、格式合规）打分得到 {r_1..r_G}，然后以组均值/组标准差归一化出每个回答的优势 —— 同一回答中的所有 token 共享这一优势。基线由组内互相比得出，critic 被完全移除。',
          '策略更新沿用 PPO 的 clipped surrogate 目标，KL 约束改用无偏的 k3 估计量（π_ref/π_θ − log(π_ref/π_θ) − 1），比 k1/k2 估计方差更低。',
          'R1-Zero 实验：在"答案正确 + 格式正确"的规则奖励下对 base 模型直接做 GRPO，不做任何 SFT —— 训练过程中出现了著名的 "aha moment"：回答长度自发增长，反思（"wait, wait, wait"式自我纠正）、多路径验证、回退重算等行为涌现，AIME 准确率随训练持续爬升。代价是可读性差与语言混杂，于是正式版 R1 改为四段流水线：少量冷启动 SFT → 推理导向 RL（加语言一致性奖励）→ 拒绝采样生成 SFT 数据（约 60 万推理 + 20 万非推理）→ 全场景 RL（对齐有用性与无害性）。',
          '生态影响：MIT 协议开源 + 允许蒸馏，R1 的思维链被广泛用于训练小模型（蒸馏 SFT 即可让 7B~32B 模型获得强推理），直接引发 2025 年全球推理模型与"复现 R1"浪潮。',
        ],
        math: [
          { label: '组相对优势（无 critic，全 token 共享）', html: 'Â<sub>i,t</sub> = (r<sub>i</sub> − mean(r<sub>1..G</sub>)) / std(r<sub>1..G</sub>)' },
          { label: '策略目标（clipped surrogate）', html: 'J(θ) = E[ (1/G)∑<sub>i</sub> min(ρ<sub>i</sub>Â<sub>i</sub>, clip(ρ<sub>i</sub>, 1−ε, 1+ε)Â<sub>i</sub>) − β·D<sub>KL</sub> ]，ρ<sub>i</sub> = π<sub>θ</sub>(o<sub>i</sub>)/π<sub>θold</sub>(o<sub>i</sub>)' },
          { label: 'KL 无偏估计（k3，低方差）', html: 'D<sub>KL</sub>(π<sub>θ</sub>‖π<sub>ref</sub>) ≈ π<sub>ref</sub>/π<sub>θ</sub> − log(π<sub>ref</sub>/π<sub>θ</sub>) − 1' },
        ],
        specs: [
          ['提出', 'DeepSeekMath（2024-02），R1 系列发扬'],
          ['基线来源', '组均值（G 个采样回答互比）'],
          ['R1-Zero', '规则奖励 + 纯 RL，无 SFT'],
          ['R1 流水线', '冷启动 SFT → 推理 RL → 拒绝采样 SFT → 全场景 RL'],
          ['开源', 'MIT 协议，支持蒸馏'],
        ],
        points: [
          '省掉 critic：显存与工程复杂度显著低于 PPO 路线',
          '可验证奖励 + 纯 RL 涌现反思/验证/回退等推理行为（aha moment）',
          'MIT 开源 + 可蒸馏，引爆全球推理模型与复现浪潮',
        ],
        refs: [
          'DeepSeekMath: Pushing the Limits of Mathematical Reasoning（GRPO 提出，arXiv:2402.03300）',
          'DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via RL（arXiv:2501.12948）',
        ],
      },
      {
        id: 'dsa', name: 'DSA 动态稀疏注意力', tag: '注意力', since: 'V3.2-Exp（2025-09）', diagram: 'dsa',
        summary: '低维**闪电索引器**先给每个 query 打出关键 token 分数，注意力只在 **Top-K** 上精算：O(n²) → **O(n·k)**。',
        detail: [
          '稠密注意力的计算量随序列长度平方增长：n=128K 时，注意力本身的 FLOPs 与 KV 读取都成为服务成本大头。已有稀疏方案多依赖固定模式（滑窗/分块）或离线统计，query 相关性利用不足。',
          'DSA 的第一级是"闪电索引器"（lightning indexer）：一条与主注意力并行的轻量分支，用低维（64 头量级）、低精度的打分函数为每个 (query, key) 对计算相关性分数 I。它本身是稠密 GEMM、能吃满 Tensor Core，单条开销远小于省下的主注意力计算。',
          '第二级：对每个 query 取索引分数最高的 Top-K（V3.2 为 2048 量级）个 token，主注意力只在这 K 个键值上做精细计算。序列越长，K 固定带来的节省越显著，复杂度从 O(n²·d) 降为 O(n·d) 索引 + O(n·k·d) 精算。',
          '训练侧：索引器与主模型联合训练（索引分数以注意力分布为对齐目标），使"筛出的 K 个 token"覆盖真实注意力质量的主要部分；实测在 128K 长文本上效果与稠密注意力几乎持平。',
          '落地节奏：V3.2-Exp（2025-09-29）以实验版上线并同步把 API 价格减半，随后转正为 V3.2 正式版 —— "架构换成本"直接反映在定价上，也为 V4 系列的 1M 上下文提供了成本基础。',
        ],
        math: [
          { label: '索引分数（低维低精度，稠密 GEMM）', html: 'I<sub>t,s</sub> = ∑<sub>j</sub> ReLU( q̃<sub>t,j</sub><sup>ᵀ</sup>k̃<sub>s</sub> )，索引头维度 64 量级' },
          { label: '稀疏集合（query 相关 Top-K）', html: 'S<sub>t</sub> = TopK<sub>s</sub>( I<sub>t,·</sub>, k )，k = 2048 量级' },
          { label: '复杂度对比', html: '稠密：O(n²·d) ｜ DSA：O(n·d) 索引 + O(n·k·d) 精算（k ≪ n）' },
        ],
        specs: [
          ['引入版本', 'V3.2-Exp（2025-09-29），已转正 V3.2'],
          ['两级结构', '索引器（粗筛）+ 稀疏注意力（精算）'],
          ['Top-K', '2048 量级（V3.2 配置口径）'],
          ['效果', '128K 长文本效果≈稠密，服务成本大降'],
        ],
        points: [
          '长上下文 API 价格减半的架构基础',
          '索引器设计硬件友好（稠密低精度 GEMM 吃满算力）',
          '为 V4 系列 1M 上下文提供成本可行性',
        ],
        refs: [
          'DeepSeek-V3.2-Exp: Boosting Long-Context Efficiency 官方技术说明（2025-09）',
        ],
      },
      {
        id: 'v4', name: 'V4 / V4.1 全新结构', tag: '新一代', since: 'V4 预览（2026-04）起', diagram: 'ced',
        summary: '**全新结构系列**首发 V4.1-Flash：**CED 因果编码器-解码器** + **CSA2 稀疏注意力** + **FP4 KV 缓存**，全局 KV 压至 ≈890 bytes/token；MIT 开源、原生多模态、1M 上下文。',
        detail: [
          '官方 2026-09-10 发布 V4.1-Flash（API 名 deepseek-flash）并同日开源 MIT 权重：全新结构系列的最小尺寸款，总参 763B（主干 552B + Engram 条件记忆 196B），每 token 激活 8B（prefill）/ 16B（decode），原生多模态、1M 上下文，推理强度支持 1–100 连续调节。旧 V4-Flash / V4-Flash-Vision-Exp 调用名暂时路由至新模型，API 价格同步下调。',
          '架构（官方模型卡口径）：核心是因果编码器-解码器（CED, Causal Encoder-Decoder）——40 层 Transformer 拆为 20 层编码器 + 20 层解码器，解码器的全局 KV 缓存直接由编码器末层隐状态投影而来，而非逐 token 重新计算；注意力采用 CSA2 稀疏方案，分 Full / Reindex / Reuse 三种静态模式，共享 KV 与索引器 K、复用 Top-K 索引；主 KV 缓存以 FP4 存储，配合 SWA Bounded Replay 把全局 KV 压到约 890 bytes/token。',
          'KV 压缩量级：官方称约为 V4-Flash 的 1/4、对比 V4 初代约 1/437 —— 模型的标题卖点即为 "Pushing the Limits of KV Cache Compression"。MoE 侧每层 1 个共享专家 + 384 个路由专家，每 token 激活 6 个；另配套 Single-Pass mHC、Engram 条件记忆（196B 参数）与 DSpark 推测解码；视觉端为 DeepSeek-ViT 加 2 层 MLP 投影器。',
          '训练：45T tokens 多模态语料从零训练，64K 序列长度下训练稀疏注意力、在 34T tokens 时扩展到 1M；后训练流水线为 SFT → RL → 在线策略蒸馏。官方成绩（最高推理强度）：GPQA Diamond 90.9、HLE 36.8（含工具 63.9）、DeepSWE 1.1 74.2、Terminal-Bench 3.0 30.0、MathArena Apex 65.6、MMMU-Pro 56.5。',
          '边界说明：V4-Pro / V4 基座的架构细节仍未公开，V4.1-Flash 的结构是否与其同源官方未作说明 —— 本卡片仅收录官方模型卡可核实的内容，其余不做推测。',
        ],
        math: [
          { label: 'KV 缓存压缩（官方口径）', html: '全局 KV ≈ 890 bytes/token ≈ V4-Flash 的 1/4 ≈ V4 初代的 1/437（FP4 主 KV + SWA Bounded Replay）' },
          { label: 'CED：解码器全局 KV 的来源', html: 'Decoder 全局 KV ← 投影( Encoder 末层隐状态 )，Encoder/Decoder 各 20 层' },
          { label: 'MoE 路由（V4.1-Flash）', html: '每层 1 shared + 384 routed，激活 6 routed/token；激活参数 8B（prefill）/ 16B（decode）' },
          { label: '训练配方', html: '45T tokens 多模态从零训练 · 64K 序列 → 34T tokens 时扩至 1M · SFT → RL → 在线策略蒸馏' },
        ],
        specs: [
          ['首发', 'V4.1-Flash（2026-09-10，API: deepseek-flash）'],
          ['总参 / 激活', '763B（552B 主干 + 196B Engram）/ 8B prefill · 16B decode'],
          ['核心结构', 'CED 20+20 层 + CSA2 稀疏注意力 + FP4 KV'],
          ['KV 缓存', '≈890 bytes/token（≈V4-Flash 的 1/4）'],
          ['开源', 'MIT（HF 官方权重同日上架）'],
          ['待披露', 'V4-Pro / V4 基座架构细节'],
        ],
        points: [
          'KV 缓存压缩成为新结构的第一卖点，直接决定长上下文服务成本',
          '更小的激活参数在多项 Agent / 科学基准上追平或超过更大模型',
          'MIT 开源 + 1M 上下文 + 连续推理强度，兼顾研究与生产',
        ],
        refs: [
          'DeepSeek-V4.1-Flash 官方模型卡（Hugging Face, 2026-09-10）',
          'DeepSeek 官方 API 更新日志（2026-09-10 条目）',
        ],
      },
    ],
  },
};
