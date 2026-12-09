# Claude Code, Codex, Cursor, Cline, Roo Code, OpenCode & CC Switch API Setup Guide (AIFast Link)

[简体中文](README.md) · [**Sign up & create API Key**](https://www.aifast.link/sign-up?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=en_top_signup) · [Live Model Pricing](https://www.aifast.link/pricing?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=en_top_pricing) · [Web Guide](https://kkwang4444.github.io/claude-code-codex-cursor-api-guide/) · [Official Docs](https://docs.aifast.link/en/)

This repository provides credential-free configuration templates, 401/404/429 troubleshooting guides, and a zero-dependency Base URL validator for **AIFast Link (`www.aifast.link`)** — a stable, full-weight, non-degraded LLM API relay supporting GPT, Claude (including Max-tier long-context and Claude Code workflows), and Gemini via native protocol passthrough.

> Note: This is an independent open-source setup guide for `www.aifast.link`. Exact model IDs, group eligibility, declared endpoints, and live rates are governed by the [AIFast Link Live Catalog](https://www.aifast.link/pricing).

## Popular Model Catalog Pages

* [GPT-6.2 Astra API Setup & Specs](https://www.aifast.link/pricing/gpt-6.2-astra?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=en_model_astra)
* [Claude Opus 5 API Setup & Groups](https://www.aifast.link/pricing/claude-opus-5?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=en_model_opus5)
* [Claude Sonnet 5.5 API Setup & Groups](https://www.aifast.link/pricing/claude-sonnet-5-5?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=en_model_sonnet55)
* [Gemini 4 Neon API Setup & Separate Group](https://www.aifast.link/pricing/gemini-4-neon?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=en_model_gemini4neon)

---

## 1. Claude Code & Prompt Caching Setup

Claude Code uses the native Anthropic Messages endpoint (`/v1/messages`) and appends `/v1/messages` automatically — **do NOT append `/v1`** to `ANTHROPIC_BASE_URL`.

```bash
export ANTHROPIC_BASE_URL="https://www.aifast.link"
export ANTHROPIC_AUTH_TOKEN="YOUR_AIFAST_LINK_API_KEY"
# Optional: copy exact model ID from https://www.aifast.link/pricing
export ANTHROPIC_MODEL="claude-sonnet-5-5"
```

* **Prompt Caching verification**: For multi-turn coding sessions, check `cache_read_input_tokens` and per-request model usage logs inside your AIFast Link console.
* Full docs: [Claude Code guide](https://docs.aifast.link/en/tools/claude-code/?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=en_claude_code_doc)

---

## 2. Codex CLI Custom Provider (`wire_api = "responses"`)

Add an isolated provider entry in `~/.codex/config.toml`:

```toml
model_provider = "aifast_link"
model = "gpt-6.2-astra"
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

* Full docs: [Codex guide](https://docs.aifast.link/en/tools/codex/?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=en_codex_doc)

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

## 6. Quick Troubleshooting (401 / 404 / 429)

| Status | Likely Cause | Fix |
| :--- | :--- | :--- |
| **404 Not Found** | Extra `/v1` in Claude Code or missing `/v1` in OpenAI clients | Validate with `check-config.mjs` and copy exact model ID |
| **401 / Unauthorized** | API Key lacks permission for the model's group | Verify group eligibility on the [Live Pricing Page](https://www.aifast.link/pricing) |
| **429 / Stream Drop** | Rate limit or oversized context | Switch to a dedicated/stable group and test with a small request first |

* Sign up & create API Key: [https://www.aifast.link/sign-up](https://www.aifast.link/sign-up?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=en_footer_signup)
* Cost calculator & SDK examples: [aifast-link-api-examples](https://github.com/KKWANG4444/aifast-link-api-examples)
* Support: [https://www.aifast.link/customersupport](https://www.aifast.link/customersupport?utm_source=github&utm_medium=repository&utm_campaign=dev_tools_guide&utm_content=en_footer_support)
