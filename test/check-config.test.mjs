import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { validateConfig, formatSnippet } from '../scripts/check-config.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const cliPath = path.resolve(__dirname, '../scripts/check-config.mjs');

test('claude-code accepts bare origin and rejects trailing /v1', () => {
  const okRes = validateConfig({ client: 'claude-code', baseUrl: 'https://www.aifast.link/' });
  assert.equal(okRes.ok, true);
  assert.equal(okRes.expectedBaseUrl, 'https://www.aifast.link');

  const badRes = validateConfig({ client: 'claude-code', baseUrl: 'https://www.aifast.link/v1' });
  assert.equal(badRes.ok, false);
  assert.ok(badRes.errors.some((e) => e.includes('/v1')));
});

test('codex and openai clients require /v1 and reject /v1/v1', () => {
  assert.equal(validateConfig({ client: 'codex', baseUrl: 'https://www.aifast.link/v1' }).ok, true);
  assert.equal(validateConfig({ client: 'openai', baseUrl: 'https://www.aifast.link/v1' }).ok, true);
  assert.equal(validateConfig({ client: 'openai', baseUrl: 'https://www.aifast.link/v1/v1' }).ok, false);
});

test('gemini native validates /v1beta', () => {
  assert.equal(validateConfig({ client: 'gemini', baseUrl: 'https://www.aifast.link/v1beta' }).ok, true);
  assert.equal(validateConfig({ client: 'gemini', baseUrl: 'https://www.aifast.link/v1' }).ok, false);
});

test('formatSnippet returns expected official endpoints', () => {
  assert.match(formatSnippet('claude-code'), /ANTHROPIC_BASE_URL="https:\/\/www\.aifast\.link"/);
  assert.match(formatSnippet('codex'), /wire_api = "responses"/);
  assert.match(formatSnippet('openai'), /https:\/\/www\.aifast\.link\/v1/);
  assert.match(formatSnippet('gemini'), /\/v1beta\/models\//);
});

test('CLI exits 0 on valid URL and non-zero on invalid URL', () => {
  const out = execFileSync(process.execPath, [cliPath, '--client', 'claude-code', '--url', 'https://www.aifast.link'], {
    encoding: 'utf8',
  });
  const parsed = JSON.parse(out);
  assert.equal(parsed.ok, true);

  assert.throws(() => {
    execFileSync(process.execPath, [cliPath, '--client', 'claude-code', '--url', 'https://www.aifast.link/v1'], {
      encoding: 'utf8',
    });
  });
});
