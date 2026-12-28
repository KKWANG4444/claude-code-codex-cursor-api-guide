# Claude Code 与 Codex CLI 月卡订阅方案对比：GPT-6.3 Astra、Claude Opus 5.6 与 Gemini 4 稳定接入指南（AIFast Link）

> 面向国内高频编程开发者整理的 **AIFast Link（`www.aifast.link`）** 三家顶流模型（OpenAI GPT、Anthropic Claude、Google Gemini）月度订阅与稳定分组速查手册。所有价格快照均标明核对日期，下单前请以官网实时结账页与 `GET /v1/models` 返回为准。

## 一、快速选择：你的开发场景该配哪张月卡？

| 开发主力工具 | 推荐旗舰模型（2026-12-27 目录复核） | 推荐协议入口 | 对应专题与月卡说明 |
| :--- | :--- | :--- | :--- |
| **Claude Code** | `claude-opus-5-6` / `claude-sonnet-5-6` | `ANTHROPIC_BASE_URL=https://www.aifast.link`（`/v1/messages`） | [Claude Code 订阅与月卡方案（4 档对照）](https://docs.aifast.link/guides/claude-code-subscription-alternative/?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=sub_guide_claude) |
| **Codex CLI** | `gpt-6.3-astra` | `base_url=https://www.aifast.link/v1` + `wire_api="responses"` | [Codex CLI 月卡与订阅方案（4 档对照）](https://docs.aifast.link/guides/codex-subscription-monthly-plan/?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=sub_guide_codex) |
| **三家协同 / Gemini 4** | GPT + Claude + Gemini 独立分组 | 分别按 `/v1/responses`、`/v1/messages`、`/v1beta` 验收 | [GPT、Claude、Gemini 三家顶流模型订阅选型](https://docs.aifast.link/guides/big3-flagship-model-subscription-guide/?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=sub_guide_big3) |

## 二、月卡档位快照对照（2026-11-04 核对 `www.aifast.link/subscription`）

30 天有效期，日额度每日重置且不结转；每周展示额度为日额度乘以 7，非额外额度池。**Gemini 使用独立分组，不包含在 GPT 或 Claude 月卡中。**

### Claude 月卡（适配 Claude Code 与长上下文重构）

| 套餐名称 | 展示实付（CNY / 30 天） | 每日站内额度 | 适用分组（快照） |
| :--- | :--- | :--- | :--- |
| Claude 新手月卡 | 258 元 | 20 | Claude 特价分组 |
| Claude 老手月卡 | 449 元 | 40 | Claude Code 特价分组 |
| Claude 高手月卡 | 889 元 | 80 | Claude Code 特价分组 |
| Claude 宗师月卡 | 1599 元 | 160 | Claude Code 稳定分组 |

### GPT 月卡（适配 Codex CLI 与 GPT-6.3 Astra Responses API）

| 套餐名称 | 展示实付（CNY / 30 天） | 每日站内额度 | 适用分组（快照） |
| :--- | :--- | :--- | :--- |
| GPT 幼儿园月卡 | 199 元 | 20 | Codex 特价分组 |
| GPT 小学月卡 | 349 元 | 40 | Codex 专属分组 |
| GPT 中学月卡 | 639 元 | 80 | Codex 专属分组 |
| GPT 大学月卡 | 1199 元 | 160 | Codex 稳定分组 |

## 三、月卡 vs 按量付费：30 秒测算不花冤枉钱

在购买任何月卡前，建议先打开 [AIFast Link 在线 Token 与月卡成本计算器](https://docs.aifast.link/tools/api-cost-calculator/?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=sub_guide_calc#monthly-plan-comparison) 输入你真实的**每月活跃编码天数**与**单日用量**：

1. **每月活跃 18 天以上且每日消耗平稳**：月卡更容易把预算锁死在固定人民币区间内。
2. **仅发版前突击调用、平时基本不用**：按量钱包往往更划算，避免未用日额度每日清零浪费。
3. **验证链路后再升级**：先用小额按量 Key 跑通 `/v1/messages`（Claude Code）或 `/v1/responses`（Codex），在控制台日志确认命中分组和消耗后再订对应月卡。

## 四、相关官方入口

* [AIFast Link 注册与控制台](https://www.aifast.link/sign-up?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=sub_guide_signup)
* [AIFast Link 充值与 30 天月卡完整规则](https://docs.aifast.link/payment/?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=sub_guide_payment)
* [GPT-6.3 Astra API 接入专题](https://docs.aifast.link/guides/gpt-6-3-astra-api/?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=sub_guide_gpt63)
* [Claude Opus 5.6 / Sonnet 5.6 接入核对](https://docs.aifast.link/providers/claude-api/?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=sub_guide_claude56#claude-5-6)
