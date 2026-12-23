# 🛰️ AI 模型观测站 —— 国内外大模型追踪应用

一个**纯静态、零依赖**的大模型追踪应用：双击 `index.html` 即可在浏览器中打开，无需安装 Node、无需构建、无需联网。

## 📦 运行方式

直接双击 `index.html`，或：

```bash
# 任意静态服务器均可（可选）
cd ai-model-tracker
python -m http.server 8080
# 浏览器访问 http://localhost:8080
```

需要临时公网分享时，推荐使用随项目提供的 `serve.py`（禁用缓存，更新数据后刷新即可，不必重新建链接）：

```bash
python serve.py 8765
# 另开终端，用隧道工具把 8765 端口转发为临时公网 URL（例如 Tunnelmole）
```

> 同一公网 URL 仅在隧道进程持续运行时保持不变；隧道重启、电脑休眠或断网后，免费临时链接可能变化。

## 🌐 在线访问（GitHub Pages）

已部署到 GitHub Pages：<https://yanglizong.github.io/ai-model-tracker/>

仓库 `main` 分支根目录即站点源；更新数据后提交并推送到 GitHub，Pages 会自动重新发布，链接保持不变。

## 🧩 八大模块

| 模块 | 说明 |
|------|------|
| 📡 总览 | 行业格局速读、统计面板、最近 8 条发布、国内外各厂商现役旗舰 |
| 🔥 最新发布 | 全部发布记录，可通过顶部并列按钮切换「按时间顺序」或「按模型厂商」；两种模式均将国外模型放在上方、国内模型放在下方。厂商模式下优先按 OpenAI→Anthropic→Google（国外）、DeepSeek→Kimi→GLM（国内）排列，其余厂商按最近发布时间倒序，组内按时间倒序 |
| 🏢 厂商图鉴 | 14 家厂商档案卡；点击进入厂商详情，可看**每个阶段的模型演进史**（按年分组） |
| 🗂️ 模型库 | 全量模型数据库：拆分为【国内模型】【国外模型】两大板块、板块内按发布时间倒序（最新置顶）/ 搜索·厂商·开源筛选 / 点行展开参数·优势·基准·评测排名 / 加入对比 |
| 📈 发布时间线 | 可视化时间轴（按年分组），可切换只看国外 / 国内 |
| ⚖️ 模型对比 | 最多选 4 个模型，横向对比发布时间、参数、上下文、模态、优势、定价、基准成绩 |
| 💰 价格榜 | 有公开 API 定价的模型按输入/输出单价排名（每百万 tokens），支持国内外筛选；勾选 2~4 个模型可并排对比输入/输出价格 |
| 🏆 性能榜 | SWE-bench / AIME / HLE / GPQA / MMLU 等 10 项基准的模型成绩排行榜（奖牌 + 条形图），附多基准矩阵总览 |
| 🧠 DeepSeek 架构 | 架构图解专题：MLA / 细粒度 MoE / FP8 / MTP / GRPO / DSA 逐个拆解，配纯 CSS 示意图与演进脉络 |
| 🔐 登录演示 | 手机号注册/登录：短信验证码 + 密码 + 图形验证码三套流程；**纯前端模拟**（无真实短信/后端），账号存浏览器 localStorage |

## 📊 收录厂商（14 家）

- **国外（6）**：OpenAI（ChatGPT/GPT）、Anthropic（Claude）、Google DeepMind（Gemini）、xAI/SpaceXAI（Grok）、Meta（Llama/Muse）、Mistral AI（Mistral 5）
- **国内（8）**：字节跳动（豆包）、阿里巴巴（通义 Qwen）、深度求索（DeepSeek）、月之暗面（Kimi）、智谱AI（GLM）、MiniMax（海螺）、腾讯（混元 Hunyuan）、小米（MiMo）

每条模型记录包含：**发布时间、参数规模、上下文窗口、支持模态、开源/闭源、定位标签、简介、核心优势、基准成绩、评测排名、API 定价、信息来源**。

## 🔄 如何更新数据

所有数据集中在 `js/data.js`，文件头部有完整字段注释。例如新增一条模型：

```js
{
  id: 'gpt-6',                    // 唯一英文 id
  companyId: 'openai',            // 对应 COMPANIES 里的厂商 id
  name: 'GPT-6',                  // 模型名
  date: '2026-12-01',             // 发布日期，支持 YYYY / YYYY-MM / YYYY-MM-DD
  params: '未公开',                // 参数规模
  context: '1M',                  // 上下文窗口
  modalities: ['文本', '图像'],     // 支持模态
  open: false,                    // true 开源 / false 闭源 / undefined 未明确
  tags: ['旗舰'],                  // 定位标签
  desc: '一句话简介',
  highlights: ['核心优势1', '核心优势2'],
  scores: [{ name: 'SWE-bench', value: '85%' }],  // 基准成绩，可空
  pricing: '',                    // API 定价，可空
  status: 'released',             // released / preview(训练中) / rumor(传闻)
  confidence: 'official',         // official / media(媒体) / community(待证实)
}
```

保存后刷新页面即可，页面其余部分自动适配，无需改任何逻辑代码。

### 结构化定价（价格榜模块）

「价格榜」的数据来自 `js/data.js` 末尾的 `PRICES` 表，key 对应模型 id：

```js
const PRICES = {
  'gpt-5': { input: 1.25, output: 10, cur: 'USD', note: '备注' },
  //       输入价/输出价（每百万 tokens），cur: 'USD' 美元 | 'CNY' 人民币，null=未公开
};
```

人民币价格按 1 USD ≈ 7.2 CNY 折算参与排序；开源权重模型可免费自部署，不列入价格榜。

### 模型原理与特点

每个模型的「原理组成」与「模型特点」存放在 `js/tech.js`，key 对应模型 id：

```js
const TECH = {
  'deepseek-v3': {
    arch: 'MLA + DeepSeekMoE + FP8 混合精度训练 + MTP 多 token 预测',  // 原理组成
    traits: ['FP8 训练开创', 'MTP 解码加速', '极致性价比'],              // 模型特点
  },
};
```

展示位置：模型详情弹窗、模型库展开行、模型对比表（"原理组成 / 模型特点"两行）。

### 基准成绩（性能榜模块）

「性能榜」数据存放在 `js/bench.js`：`BENCHMARKS` 定义基准维度，`BENCH` 按模型 id 存成绩：

```js
const BENCH = {
  'claude-4-5-opus': { swe: { v: 80.9 } },            // v = 数值
  'grok-3': { aime: { v: 93, note: 'cons@64' } },     // note = 评测口径备注
};
```

未披露的成绩留空即可（页面显示 —，不做估算）；新增基准在 `BENCHMARKS` 加一项即可自动出现在标签页与矩阵中。

### 评测排名（模型库展开行 / 详情弹窗 / 对比表）

各主流评测网站的排名信息存放在 `js/rank.js`：`RANK_SOURCES` 定义评测来源（LMArena Elo / Artificial Analysis 智能指数 / 司南 OpenCompass 均分），`RANK` 按模型 id 存成绩：

```js
const RANK = {
  'gpt-5':  { lmarena: { v: 1450, note: '2025-05 登顶，约值' }, aa: { v: 63, note: '约值' } },
  // key = 模型 id；v = 数值；note = 口径/来源备注（约值、榜单日期等）
};
```

数据纪律：数值为公开榜单/媒体报道的大致水平，一律在 note 中标注；**拿不准的条目留空**（页面显示 —），不编造。2026 年新模型多未上榜，后续可自行补充。

### 状态持久化

筛选条件、模型对比/价格对比的勾选、模型库展开行、性能榜标签等状态会自动保存到浏览器 localStorage（key: `aims-state-v1`），刷新或重开页面后自动恢复。

## 🏷️ 数据置信度标注

| 徽标 | 含义 |
|------|------|
| （无徽标） | 官方渠道确认 |
| <span>媒体</span> | 来自媒体报道，可能与最终官方口径有出入 |
| <span>待证实</span> | 社区/第三方消息，以官方公告为准 |
| <span>训练中/预告</span> | 尚未正式发布 |

## 📚 主要信息来源

- OpenAI 新闻页 · Anthropic 官方 · Google 官方博客 / DeepMind · xAI 官方 · Meta AI 博客 · Mistral AI 官方
- 火山引擎（豆包）· 阿里云模型更新文档 · DeepSeek API 更新日志 · 月之暗面开放平台 · 智谱 AI 开放文档 · MiniMax 开放平台 · 腾讯混元官方

数据整理自各厂商官方渠道与公开报道（截至 2026-12）。基准成绩与定价可能随时间变化，商用决策请以官方文档为准。

## 🗂️ 文件结构

```
ai-model-tracker/
├── index.html        # 页面骨架（导航 + 视图容器 + 弹窗）
├── css/
│   └── style.css     # 深色科技风主题、响应式样式
├── js/
│   ├── data.js       # ★ 数据模块：14 家厂商 + 全部模型条目 + 定价表（更新数据改这里）
│   ├── tech.js       # ★ 技术原理库：每个模型的原理组成与特点（key 对应模型 id）
│   ├── bench.js      # ★ 基准测试库：各基准成绩（BENCHMARKS 定义基准，BENCH 存成绩）
│   ├── rank.js       # ★ 评测排名库：LMArena / Artificial Analysis / 司南 排名信息
│   ├── arch.js       # ★ 架构图解库：DeepSeek 架构要点与示意图数据
│   └── app.js        # 应用逻辑：路由 + 模块渲染 + 交互
└── README.md
```
