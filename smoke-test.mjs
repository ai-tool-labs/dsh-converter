/**
 * 冒烟测试：dsh-converter
 *
 * 覆盖：
 *   1. 插件在真实 Cordis 上下文 + 真实 dsh-tools 注册表中加载；
 *   2. convert_file：vcf → csv（纯 JS 转换器，无需外部 CLI）—— 产物落盘、内容正确；
 *   3. convert_file：不支持的格式对 → 返回 availableTargets 帮助模型纠正；
 *   4. list_conversions：格式矩阵查询；
 *   5. 插件卸载后工具注销。
 *
 * 运行：node smoke-test.mjs（需先 pnpm build）
 */
import { Context } from '@deepseek-ai/cordis';
import { ToolRuntime } from '@deepseek-ai/dsh-tools';
import { SkillRegistry } from '@deepseek-ai/dsh-skill';
import { mkdtempSync, writeFileSync, readFileSync, existsSync, rmSync } from 'fs';
import { tmpdir } from 'os';
import { join } from 'path';

const plugin = await import('./build/index.js');

// ---- 最小工具执行上下文（模拟 agent 会话内的工具调用） ----
function makeExec() {
  const controller = new AbortController();
  return {
    signal: controller.signal,
    agent: undefined,
    callId: 'smoke-call',
    token: 'smoke-token',
    name: 'convert_file',
  };
}

// ---- 挂载真实注册表 + 插件 ----
const ctx = new Context();
const sysPromptStub = { tools: () => {}, section: () => () => {} };
ctx.provide('systemPrompt', sysPromptStub);
await (await ctx.plugin(ToolRuntime, { mode: 'native' })).await();
await (await ctx.plugin(SkillRegistry, {})).await();

const config = { enableTools: true, enableSkill: true, maxFileSizeMb: 500, timeoutMs: 30_000 };
const fiber = ctx.plugin(plugin, config);
await fiber.await();

const tools = ctx.tools;
const convertFile = tools.get('convert_file');
const listConversions = tools.get('list_conversions');
const checkConverters = tools.get('check_converters');
if (!convertFile || !listConversions || !checkConverters) {
  throw new Error('expected 3 tools to be registered');
}
console.log('[1] PASS: plugin loaded, 3 tools registered');

// ---- 2) vcf → csv（纯 JS 转换，不依赖外部 CLI） ----
const workDir = mkdtempSync(join(tmpdir(), 'dsh-converter-smoke-'));
try {
  const vcfContent = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    'FN:John Doe',
    'N:Doe;John;;;',
    'TEL:+1-555-0100',
    'EMAIL:john@example.com',
    'ORG:Example Corp',
    'END:VCARD',
    'BEGIN:VCARD',
    'VERSION:3.0',
    'FN:Jane Roe',
    'N:Roe;Jane;;;',
    'TEL:+1-555-0101',
    'END:VCARD',
  ].join('\n');
  const inputPath = join(workDir, 'contacts.vcf');
  writeFileSync(inputPath, vcfContent);

  const result = await convertFile.execute(
    { inputPath, to: 'csv' },
    makeExec(),
  );
  console.log('[2] convert result:', JSON.stringify(result));
  if (!result.success) throw new Error(`vcf→csv should succeed: ${JSON.stringify(result)}`);
  if (!existsSync(result.outputPath)) throw new Error(`output file missing: ${result.outputPath}`);

  const csv = readFileSync(result.outputPath, 'utf8');
  if (!csv.includes('"John Doe"') || !csv.includes('"jane@example.com"'.replace('jane', 'john'))) {
    throw new Error(`unexpected csv content: ${csv}`);
  }
  console.log('[2] PASS: vcf → csv converted, output at', result.outputPath);

  // ---- 3) 不支持的格式对 → 提供可用目标 ----
  const bad = await convertFile.execute({ inputPath, to: 'docx' }, makeExec());
  console.log('[3] unsupported result:', JSON.stringify(bad));
  if (bad.success) throw new Error('vcf→docx should fail');
  if (!Array.isArray(bad.availableTargets) || bad.availableTargets.length === 0) {
    throw new Error('expected availableTargets hint on unsupported pair');
  }
  console.log('[3] PASS: unsupported pair returns availableTargets =', bad.availableTargets.join(','));

  // ---- 4) list_conversions：格式矩阵 ----
  const withFrom = await listConversions.execute({ from: 'png' }, makeExec());
  console.log('[4] png targets:', JSON.stringify(withFrom.targets));
  if (!withFrom.success || typeof withFrom.targets !== 'object') {
    throw new Error('list_conversions(from=png) failed');
  }
  const all = await listConversions.execute({}, makeExec());
  if (!all.success || !all.categories || typeof all.totalFormats !== 'number' || all.totalFormats < 100) {
    throw new Error(`list_conversions() should return 100+ formats, got ${JSON.stringify(all).slice(0, 200)}`);
  }
  console.log(`[4] PASS: list_conversions ok (${all.totalFormats} formats)`);

  // ---- 5) check_converters：本机检测（不要求任何转换器存在） ----
  const checks = await checkConverters.execute({}, makeExec());
  if (!checks.success) throw new Error('check_converters failed');
  console.log(`[5] PASS: check_converters ok (${checks.available.length} available, ${checks.unavailable.length} unavailable)`);
  const vcfAvailable = (checks.available ?? []).some((c) => c.name === 'vcf');
  console.log('     note: vcf is pure-JS (always works); ffmpeg installed =',
    (checks.available ?? []).some((c) => c.name === 'ffmpeg'));

  // ---- 6) 卸载后工具注销 ----
  await fiber.dispose();
  if (tools.get('convert_file') !== undefined) {
    throw new Error('convert_file still registered after dispose');
  }
  console.log('[6] PASS: tools unregistered on plugin dispose');
} finally {
  rmSync(workDir, { recursive: true, force: true });
}

console.log('\nSMOKE TEST PASSED');
