# Claude Code, Codex, Cursor, Cline, Roo Code, OpenCode & CC Switch API Setup Guide (AIFast Link)

[简体中文](README.md) · [**Sign up & create API Key**](https://www.aifast.link/sign-up?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=en_top_signup) · [Live Model Pricing](https://www.aifast.link/pricing?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=en_top_pricing) · [Web Guide](https://kkwang4444.github.io/claude-code-codex-cursor-api-guide/) · [Official Docs](https://docs.aifast.link/en/)

This repository provides credential-free configuration templates, 401/404/429 troubleshooting guides, and a zero-dependency Base URL validator for **AIFast Link (`www.aifast.link`)** — dedicated to **monthly subscriptions and stable, high-reliability daily usage of the Big 3 flagship AI model families: OpenAI GPT, Anthropic Claude, and Google Gemini** (native protocol passthrough across stable, dedicated, and special-price groups).

> Note: This is an independent open-source setup guide for `www.aifast.link`. Exact model IDs, group eligibility, declared endpoints, and live rates are governed by the [AIFast Link Live Catalog](https://www.aifast.link/pricing).

## Subscription Guides & Popular Model Catalog Pages

* [**Claude Code Monthly Plans & Opus 5.6 Setup Guide**](https://docs.aifast.link/en/guides/claude-code-subscription-alternative/?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=en_sub_claude)
* [**Codex CLI Monthly Plans & GPT-6.3 Astra Guide**](https://docs.aifast.link/en/guides/codex-subscription-monthly-plan/?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=en_sub_codex)
* [**GPT, Claude & Gemini Big-3 Subscription Selection Guide**](https://docs.aifast.link/en/guides/big3-flagship-model-subscription-guide/?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=en_sub_big3)
* [GPT-6.3 Astra API Setup Guide (Responses & Codex)](https://docs.aifast.link/en/guides/gpt-6-3-astra-api/?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=en_gpt63_guide) · [GPT-6.3 Astra Live Pricing](https://www.aifast.link/pricing/gpt-6.3-astra?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=en_model_astra63)
* [GPT-6.2 Astra API Setup & Specs](https://www.aifast.link/pricing/gpt-6.2-astra?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=en_model_astra)
* [Claude Opus 5 API Setup & Groups](https://www.aifast.link/pricing/claude-opus-5?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=en_model_opus5)
* [Claude Opus 5.6 API Setup & Groups](https://www.aifast.link/pricing/claude-opus-5-6?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=en_model_opus56)
* [Claude Sonnet 5.6 API Setup & Groups](https://www.aifast.link/pricing/claude-sonnet-5-6?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=en_model_sonnet56)
* [Claude Sonnet 5.5 API Setup & Groups](https://www.aifast.link/pricing/claude-sonnet-5-5?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=en_model_sonnet55)
* [Gemini 4 Neon API Setup & Separate Group](https://www.aifast.link/pricing/gemini-4-neon?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=en_model_gemini4neon)

---

## 1. Claude Code & Prompt Caching Setup

The example uses `claude-sonnet-5-6`. To try Claude Opus 5.6, set `ANTHROPIC_MODEL` to `claude-opus-5-6`. Verify the exact ID with your Link group key before testing streaming and tool calls. [Claude 5.6 group and endpoint checks](https://docs.aifast.link/en/providers/claude-api/?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=claude56-clients-en#claude-5-6)

Claude Code uses the native Anthropic Messages endpoint (`/v1/messages`) and appends `/v1/messages` automatically — **do NOT append `/v1`** to `ANTHROPIC_BASE_URL`.

```bash
export ANTHROPIC_BASE_URL="https://www.aifast.link"
export ANTHROPIC_AUTH_TOKEN="YOUR_AIFAST_LINK_API_KEY"
# Optional: copy exact model ID from https://www.aifast.link/pricing
export ANTHROPIC_MODEL="claude-sonnet-5-6"
```

* **Prompt Caching verification**: For multi-turn coding sessions, check `cache_read_input_tokens` and per-request model usage logs inside your AIFast Link console.
* Full docs: [Claude Code guide](https://docs.aifast.link/en/tools/claude-code/?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=en_claude_code_doc)

---

## 2. Codex CLI Custom Provider (`wire_api = "responses"`)

Add an isolated provider entry in `~/.codex/config.toml`:

```toml
model_provider = "aifast_link"
model = "gpt-6.3-astra" # Or copy another verified ID such as gpt-6.2-astra from the catalog
model_reasoning_effort = "medium"

[model_providers.aifast_link]
name = "AIFast Link"
base_url = "https://www.aifast.link/v1"
wire_api = "responses"
requires_openai_auth = true
```

Put your key in `~/.codex/auth.json`:

```json
{
  "OPENAI_API_KEY": "YOUR_AIFAST_LINK_API_KEY"
}
```

* Full docs: [Codex guide](https://docs.aifast.link/en/tools/codex/?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=en_codex_doc) · [GPT-6.3 Astra Responses guide](https://docs.aifast.link/en/guides/gpt-6-3-astra-api/?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=en_codex_gpt63)

---

## 3. Cursor, Cline, Roo Code, OpenCode, CC Switch & Cherry Studio (BYOK)

| Tool / Client | Protocol | Base URL | Notes |
| :--- | :--- | :--- | :--- |
| **Cursor** | OpenAI Compatible | `https://www.aifast.link/v1` | Override OpenAI Base URL in Models settings |
| **Cline / Roo Code** | OpenAI Compatible / Anthropic | `https://www.aifast.link/v1` (or `https://www.aifast.link` for Anthropic) | Supports tool calling & Prompt Caching |
| **OpenCode** | OpenAI Compatible | `https://www.aifast.link/v1` | Configure via `/connect` or provider wizard |
| **CC Switch** | Anthropic / Codex | `https://www.aifast.link` (Claude) / `https://www.aifast.link/v1` (Codex) | Fast profile switching across groups |
| **Cherry Studio / Dify** | OpenAI Compatible | `https://www.aifast.link/v1` | Unified multi-model access with one API Key |

---

## 4. Gemini Native Endpoint (Separate Group)

Gemini uses a separate group and is not included in GPT/Claude monthly plans. Native requests target `/v1beta`:

```bash
curl https://www.aifast.link/v1beta/models/gemini-4-neon:generateContent \
  -H "Content-Type: application/json" \
  -H "x-goog-api-key: YOUR_AIFAST_LINK_API_KEY" \
  -d '{"contents":[{"parts":[{"text":"Hello"}]}]}'
```

* Full docs: [Gemini API guide](https://docs.aifast.link/en/providers/gemini-api/?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=en_gemini_doc)

---

## 5. Offline Base URL Validator (Zero Dependencies)

```bash
git clone https://github.com/KKWANG4444/claude-code-codex-cursor-api-guide.git
cd claude-code-codex-cursor-api-guide
node scripts/check-config.mjs --client claude-code --url https://www.aifast.link
node --test
```

---

## 6. Pay-as-you-go vs. 30-Day GPT / Claude Monthly Plans

* **Pay-as-you-go wallet**: Best for variable usage, multi-model testing, or small initial validation runs; billed by actual tokens and group multipliers.
* **30-day GPT / Claude monthly plans**: Designed for steady daily coding workloads (daily allowance resets every 24h, valid only in specified groups, **does not include the separate Gemini group**, and is not a consumer ChatGPT / Claude subscription).
* Estimate your workload first with the [Online Token & Monthly Plan Cost Calculator](https://docs.aifast.link/en/tools/api-cost-calculator/?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=en_billing_calc), review [Pay-as-you-go & Monthly Plan Rules](https://docs.aifast.link/en/payment/?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=en_billing_rules), and run the [AIFast Link Online Model Check](https://docs.aifast.link/en/model-check/?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=en_link_model_check).

---

## 7. Quick Troubleshooting & Domain Split (401 / 404 / 429 / 502)

| Verbatim Error / Status | Likely Cause | Fix |
| :--- | :--- | :--- |
| **`unexpected status 401 unauthorized: incorrect api key provided:`** | Stale shell env var or key from another gateway | Test `/v1/models` with `curl` first, then follow the [401 troubleshooting guide](https://docs.aifast.link/en/troubleshooting/401-invalid-api-key/?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=en_err_401) |
| **`model not found` / 404** | Extra `/v1` in Claude Code, missing `/v1` in OpenAI clients, or unpermitted group | Validate with `check-config.mjs` and review [model not found checks](https://docs.aifast.link/en/troubleshooting/model-not-found/?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=en_err_mnf) |
| **`stream disconnected before completion: bad gateway`** | SSE timeout, proxy buffering, or upstream stream drop | Compare short `stream=false` vs `stream=true`; see [502 stream drop guide](https://docs.aifast.link/en/troubleshooting/502-stream-disconnected/?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=en_err_502) |
| **429 / Rate Limit** | Concurrency limit or oversized single context | Switch to a dedicated/stable group and honor `Retry-After` backoff |

### Site Specialization (Link for API Access · HK for Quality Verification)

* **API Setup & Model Catalog (AIFast Link)**: [GPT-6.3 Astra Setup Guide](https://docs.aifast.link/en/guides/gpt-6-3-astra-api/?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=en_split_gpt63) · [GPT-6.3 Astra Pricing](https://www.aifast.link/pricing/gpt-6.3-astra?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=en_split_pricing)
* **Model Quality & Downgrade Checks (AIFast HK)**: [Online Model Check Tool](https://docs.aifast.hk/en/model-check/?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=en_split_check) · [Degradation Test Checklist](https://docs.aifast.hk/en/guides/model-api-downgrade-detection/?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=en_split_downgrade)

* Sign up & create API Key: [https://www.aifast.link/sign-up](https://www.aifast.link/sign-up?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=en_footer_signup)
* Cost calculator & SDK examples: [aifast-link-api-examples](https://github.com/KKWANG4444/aifast-link-api-examples)
* Support: [https://www.aifast.link/customersupport](https://www.aifast.link/customersupport?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=en_footer_support)
