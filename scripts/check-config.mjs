#!/usr/bin/env node
/**
 * Zero-dependency offline validator for Claude Code, Codex, Cursor, Cline,
 * Roo Code, OpenCode, and CC Switch Base URL configurations targeting AIFast Link.
 */

const OFFICIAL_ORIGIN = 'https://www.aifast.link';
const OFFICIAL_V1 = 'https://www.aifast.link/v1';
const OFFICIAL_V1BETA = 'https://www.aifast.link/v1beta';

const CLIENT_RULES = {
  'claude-code': {
    label: 'Claude Code (Anthropic Messages)',
    expectedBaseUrl: OFFICIAL_ORIGIN,
    envVar: 'ANTHROPIC_BASE_URL',
    rejectSuffixes: ['/v1', '/v1/messages'],
    note: 'Claude Code 会自动拼接 /v1/messages，填入裸域名 https://www.aifast.link 即可，不要追加 /v1。',
  },
  codex: {
    label: 'Codex CLI (OpenAI Responses)',
    expectedBaseUrl: OFFICIAL_V1,
    envVar: 'base_url in ~/.codex/config.toml',
    rejectSuffixes: ['/v1/v1', '/responses'],
    note: 'Codex 使用 wire_api = "responses"，base_url 填 https://www.aifast.link/v1。',
  },
  openai: {
    label: 'Cursor / Cline / Roo Code / OpenCode / CC Switch (OpenAI Compatible)',
    expectedBaseUrl: OFFICIAL_V1,
    envVar: 'OPENAI_BASE_URL',
    rejectSuffixes: ['/v1/v1', '/chat/completions'],
    note: 'OpenAI 兼容客户端需要以 /v1 结尾：https://www.aifast.link/v1。',
  },
  gemini: {
    label: 'Gemini Native API',
    expectedBaseUrl: OFFICIAL_V1BETA,
    envVar: 'Base URL (/v1beta)',
    rejectSuffixes: ['/v1', '/v1beta/models'],
    note: 'Gemini 原生接口使用 /v1beta，且使用独立 Gemini 分组（不包含在 GPT/Claude 月卡内）。',
  },
};

export function validateConfig({ client = 'claude-code', baseUrl = '' } = {}) {
  const rule = CLIENT_RULES[client];
  if (!rule) {
    return {
      ok: false,
      client,
      errors: [`Unsupported client "${client}". Use: ${Object.keys(CLIENT_RULES).join(', ')}`],
      expectedBaseUrl: null,
    };
  }

  const trimmed = String(baseUrl).trim().replace(/\/+$/, '');
  const errors = [];

  if (!trimmed) {
    errors.push('Base URL 不能为空。');
  } else {
    if (!trimmed.startsWith('https://')) {
      errors.push('必须使用 https:// 协议。');
    }
    if (trimmed.includes('?')) {
      errors.push('Base URL 不应包含查询参数。');
    }
    for (const suffix of rule.rejectSuffixes) {
      if (trimmed.endsWith(suffix)) {
        errors.push(`检测到多余后缀 "${suffix}"，会导致路径拼接错误（如 404 /v1/v1/...）。`);
      }
    }
    if (trimmed !== rule.expectedBaseUrl && errors.length === 0) {
      errors.push(`推荐官方入口为 ${rule.expectedBaseUrl}（当前填写为 ${trimmed}）。`);
    }
  }

  return {
    ok: errors.length === 0,
    client,
    label: rule.label,
    envVar: rule.envVar,
    input: trimmed,
    expectedBaseUrl: rule.expectedBaseUrl,
    note: rule.note,
    errors,
  };
}

export function formatSnippet(client = 'claude-code') {
  if (client === 'claude-code') {
    return [
      'export ANTHROPIC_BASE_URL="https://www.aifast.link"',
      'export ANTHROPIC_AUTH_TOKEN="你的_AIFast_Link_API_Key"',
      '# 从 https://www.aifast.link/pricing 复制精确模型 ID，如 claude-opus-5-6 / claude-sonnet-5-6',
    ].join('\n');
  }
  if (client === 'codex') {
    return [
      'model_provider = "aifast_link"',
      'model = "gpt-6.3-astra"',
      'model_reasoning_effort = "medium"',
      '',
      '[model_providers.aifast_link]',
      'name = "AIFast Link"',
      'base_url = "https://www.aifast.link/v1"',
      'wire_api = "responses"',
      'requires_openai_auth = true',
    ].join('\n');
  }
  if (client === 'gemini') {
    return [
      'curl https://www.aifast.link/v1beta/models/gemini-4-neon:generateContent \\',
      '  -H "Content-Type: application/json" \\',
      '  -H "x-goog-api-key: 你的_AIFast_Link_API_Key" \\',
      '  -d \'{"contents":[{"parts":[{"text":"你好"}]}]}\'',
    ].join('\n');
  }
  return [
    'Base URL: https://www.aifast.link/v1',
    'API Key:  你的_AIFast_Link_API_Key',
    'Live Catalog: https://www.aifast.link/pricing',
  ].join('\n');
}

function parseArgs(argv) {
  const args = { client: 'claude-code', baseUrl: '' };
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === '--client' && argv[i + 1]) {
      args.client = argv[i + 1];
      i += 1;
    } else if (argv[i] === '--url' && argv[i + 1]) {
      args.baseUrl = argv[i + 1];
      i += 1;
    }
  }
  return args;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const parsed = parseArgs(process.argv.slice(2));
  const result = validateConfig(parsed);
  console.log(JSON.stringify({ ...result, recommendedConfig: formatSnippet(parsed.client) }, null, 2));
  if (!result.ok) {
    process.exitCode = 1;
  }
}
