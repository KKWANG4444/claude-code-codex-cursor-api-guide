# Claude Code、Codex、Cursor、Cline、Roo Code、OpenCode、CC Switch 国内直连配置与排错指南（AIFast Link）

[English](README.en.md) · [**注册并获取 API Key**](https://www.aifast.link/sign-up?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=zh_top_signup) · [实时模型广场](https://www.aifast.link/pricing?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=zh_top_pricing) · [在线网页指南](https://kkwang4444.github.io/claude-code-codex-cursor-api-guide/) · [官方文档](https://docs.aifast.link/)

本仓库提供开源、无密钥依赖的 AI 编程客户端接入模板、401/404/429 排错表与 Base URL 离线校验工具，面向 **AIFast Link（`www.aifast.link`）**——专注 **OpenAI GPT、Anthropic Claude 与 Google Gemini 三家顶流模型的月度订阅与高频稳定使用**（原厂协议透传，细分稳定分组、专属分组与特价分组，不堆砌泛杂模型）。

> 注：本仓库为 `www.aifast.link` 的独立开源接入指南与离线配置检查工具，具体模型 ID、分组权限、支持协议与实时价格均以 [AIFast Link 实时模型广场](https://www.aifast.link/pricing) 为准。

## 热门订阅专题与模型详情直达（核对月卡、分组、接口与实时价格）

* [**Claude Code 订阅与月卡方案（4 档对照 + Opus 5.6 稳定接入）**](https://docs.aifast.link/guides/claude-code-subscription-alternative/?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=zh_sub_claude) · [仓库速查版](claude-code-codex-monthly-subscription-guide.md)
* [**Codex CLI 月卡与订阅方案（4 档对照 + GPT-6.3 Astra Responses）**](https://docs.aifast.link/guides/codex-subscription-monthly-plan/?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=zh_sub_codex)
* [**GPT、Claude、Gemini 三家顶流模型订阅与稳定选型指南**](https://docs.aifast.link/guides/big3-flagship-model-subscription-guide/?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=zh_sub_big3)
* [GPT-6.3 Astra API 接入专题（Responses / Codex）](https://docs.aifast.link/guides/gpt-6-3-astra-api/?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=zh_gpt63_guide) · [GPT-6.3 Astra 实时价格与分组](https://www.aifast.link/pricing/gpt-6.3-astra?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=zh_model_astra63)
* [GPT-6.2 Astra API 接入与参数](https://www.aifast.link/pricing/gpt-6.2-astra?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=zh_model_astra)
* [Claude Opus 5 API 接入与分组](https://www.aifast.link/pricing/claude-opus-5?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=zh_model_opus5)
* [Claude Opus 5.6 API 接入与分组](https://www.aifast.link/pricing/claude-opus-5-6?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=zh_model_opus56)
* [Claude Sonnet 5.6 API 接入与分组](https://www.aifast.link/pricing/claude-sonnet-5-6?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=zh_model_sonnet56)
* [Claude Sonnet 5.5 API 接入与分组](https://www.aifast.link/pricing/claude-sonnet-5-5?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=zh_model_sonnet55)
* [Gemini 4 Neon API 接入与独立分组](https://www.aifast.link/pricing/gemini-4-neon?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=zh_model_gemini4neon)

---

## 一、Claude Code 国内直连与 Prompt Caching（提示词缓存）配置

示例使用 `claude-sonnet-5-6`。改用 Claude Opus 5.6 时，只把 `ANTHROPIC_MODEL` 改为 `claude-opus-5-6`。先确认所选 Link 分组的 Key 可见目标 ID，再验证流式结束和工具回传。 [Claude 5.6 分组与接口核对](https://docs.aifast.link/providers/claude-api/?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=claude56-clients-zh#claude-5-6)

Claude Code 使用 Anthropic 原生 Messages 协议（`/v1/messages`），客户端会自动在 `ANTHROPIC_BASE_URL` 后拼接路径，因此 **不要在域名后面加 `/v1`**。

```bash
export ANTHROPIC_BASE_URL="https://www.aifast.link"
export ANTHROPIC_AUTH_TOKEN="你的_AIFast_Link_API_Key"
# 可选：从 https://www.aifast.link/pricing 复制模型 ID
export ANTHROPIC_MODEL="claude-sonnet-5-6"
```

* **提示词缓存（Prompt Caching）核对**：多轮长上下文开发时，可在 AIFast Link 控制台的调用日志中查看 `cache_read_input_tokens` 与模型消耗明细，核对缓存透传与实际模型调用。
* 详细教程：[Claude Code 配置与排查](https://docs.aifast.link/tools/claude-code/?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=zh_claude_code_doc)

---

## 二、Codex CLI 自定义 Provider（Responses API）配置

在 `~/.codex/config.toml` 中写入独立 Provider，避免覆盖原有默认配置：

```toml
model_provider = "aifast_link"
model = "gpt-6.3-astra" # 也可从官网实时目录选用 gpt-6.2-astra 等模型 ID
model_reasoning_effort = "medium"

[model_providers.aifast_link]
name = "AIFast Link"
base_url = "https://www.aifast.link/v1"
wire_api = "responses"
requires_openai_auth = true
```

在 `~/.codex/auth.json` 中填入你的 API Key：

```json
{
  "OPENAI_API_KEY": "你的_AIFast_Link_API_Key"
}
```

* 详细教程：[Codex 接入指南](https://docs.aifast.link/tools/codex/?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=zh_codex_doc) · [GPT-6.3 Astra Responses 专题](https://docs.aifast.link/guides/gpt-6-3-astra-api/?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=zh_codex_gpt63)

---

## 三、Cursor / Cline / Roo Code / OpenCode / CC Switch / Cherry Studio（BYOK）

支持 OpenAI 兼容协议的 IDE 插件、客户端与切换工具统一填写以下参数：

| 客户端 / 工具 | 协议类型 | Base URL | 备注 |
| :--- | :--- | :--- | :--- |
| **Cursor** | OpenAI Compatible | `https://www.aifast.link/v1` | 开启自定义 Override OpenAI Base URL |
| **Cline / Roo Code** | OpenAI Compatible / Anthropic | `https://www.aifast.link/v1`（或 Anthropic 填 `https://www.aifast.link`） | 支持工具调用与 Prompt 缓存 |
| **OpenCode** | OpenAI Compatible | `https://www.aifast.link/v1` | 运行 `/connect` 或在配置向导中填写 |
| **CC Switch** | Anthropic / Codex | Claude 填 `https://www.aifast.link`；Codex 填 `https://www.aifast.link/v1` | 适合多分组快速切换 |
| **Cherry Studio / Dify** | OpenAI Compatible | `https://www.aifast.link/v1` | 多模型统一一个 API Key 管理 |

---

## 四、Gemini 原生接口（独立分组）

Gemini 使用独立分组，不包含在 GPT/Claude 月卡内。使用原生协议时请求 `/v1beta`：

```bash
curl https://www.aifast.link/v1beta/models/gemini-4-neon:generateContent \
  -H "Content-Type: application/json" \
  -H "x-goog-api-key: 你的_AIFast_Link_API_Key" \
  -d '{"contents":[{"parts":[{"text":"你好"}]}]}'
```

* 详细教程：[Gemini API 接入协议说明](https://docs.aifast.link/providers/gemini-api/?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=zh_gemini_doc)

---

## 五、离线校验 Base URL（零依赖、不联网）

```bash
git clone https://github.com/KKWANG4444/claude-code-codex-cursor-api-guide.git
cd claude-code-codex-cursor-api-guide
node scripts/check-config.mjs --client claude-code --url https://www.aifast.link
node --test
```

---

## 六、按量计费 vs 30 天 GPT / Claude 月卡速查

* **按量钱包**：适合低频调用、多模型混用或刚起步的小流量验证，按实际 Token 与分组倍率扣费。
* **30 天 GPT / Claude 月卡**：面向高频固定编程工作流（每日额度重置，仅适用于套餐指定分组，**不包含独立 Gemini 分组**，也不是 ChatGPT / Claude 消费者会员）。
* 付款前建议先用 [在线 Token 与月卡成本计算器](https://docs.aifast.link/tools/api-cost-calculator/?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=zh_billing_calc) 估算，再核对 [按量与月卡计费规则](https://docs.aifast.link/payment/?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=zh_billing_rules) 与 [AIFast Link 在线模型检测](https://docs.aifast.link/model-check/?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=zh_link_model_check)。

---

## 七、常见报错快速排查与站点分工（401 / 404 / 429 / 502）

| 报错 / 关键字 | 常见原因 | 排查方法 |
| :--- | :--- | :--- |
| **`unexpected status 401 unauthorized: incorrect api key provided:`** | Codex / SDK 读取旧环境变量、混用他站 Key 或分组无权限 | 先用 `curl` 带 Link Key 直连 `/v1/models`，再到 [401 排错指南](https://docs.aifast.link/troubleshooting/401-invalid-api-key/?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=zh_err_401) 逐项核查 |
| **`model not found` / 404** | Claude Code 多填 `/v1`、OpenAI 漏填 `/v1` 或模型 ID 拼写/权限问题 | 用 `check-config.mjs` 校验路径，并在 [model not found 手册](https://docs.aifast.link/troubleshooting/model-not-found/?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=zh_err_mnf) 核对 `/v1/models` |
| **`stream disconnected before completion: bad gateway`** | 长会话 SSE 断流、反向代理缓冲或读取超时 | 先对照短请求 `stream=false` 与 `stream=true`，参见 [502 断流排查](https://docs.aifast.link/troubleshooting/502-stream-disconnected/?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=zh_err_502) |
| **429 / 并发限流** | 并发超限或单次上下文过长 | 切换至对应模型的**稳定分组**或**专属分组**，核对 `Retry-After` 退避 |

### 双站分工说明（接入查 Link，验真查 HK）

* **API 接入、模型配置与价格目录（AIFast Link）**：[GPT-6.3 Astra 接入指南](https://docs.aifast.link/guides/gpt-6-3-astra-api/?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=zh_split_gpt63) · [实时模型价格](https://www.aifast.link/pricing/gpt-6.3-astra?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=zh_split_pricing)
* **模型质量检测与降智对比（AIFast HK）**：[在线模型兼容检测工具](https://docs.aifast.hk/model-check/?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=zh_split_check) · [大模型降智检测排查清单](https://docs.aifast.hk/guides/model-api-downgrade-detection/?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=zh_split_downgrade)

* 注册创建 API Key：[https://www.aifast.link/sign-up](https://www.aifast.link/sign-up?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=zh_footer_signup)
* 在线成本计算器与算例：[aifast-link-api-examples](https://github.com/KKWANG4444/aifast-link-api-examples)
* 客服支持：[https://www.aifast.link/customersupport](https://www.aifast.link/customersupport?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=zh_footer_support)
