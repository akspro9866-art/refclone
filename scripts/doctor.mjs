#!/usr/bin/env node
/**
 * One-pass environment check, replacing the manual multi-step checklist in
 * docs/TROUBLESHOOTING.md ("Before you debug the pipeline, debug the checkout").
 * Exits 0 only when every check below passes; prints a clear reason otherwise.
 *
 * Usage: node scripts/doctor.mjs   (or `npm run doctor`)
 */
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const results = [];

function check(name, fn) {
  try {
    const detail = fn();
    results.push({ name, ok: true, detail: detail || 'ok' });
  } catch (err) {
    results.push({ name, ok: false, detail: err.message });
  }
}

function run(command, args) {
  const result = spawnSync(command, args, { encoding: 'utf8', shell: process.platform === 'win32' });
  if (result.error || result.status !== 0) {
    throw new Error(`\`${command} ${args.join(' ')}\` failed${result.error ? `: ${result.error.message}` : ` (exit ${result.status})`}`);
  }
  return result.stdout.trim().split('\n')[0];
}

check('Node.js >= 24', () => {
  const major = Number(process.versions.node.split('.')[0]);
  if (major < 24) throw new Error(`running Node ${process.versions.node}; AGENTS.md and package.json require >=24`);
  return `Node ${process.versions.node}`;
});

check('npm ci has run (node_modules present)', () => {
  const nodeModules = path.join(repo, 'node_modules');
  if (!existsSync(nodeModules)) throw new Error('node_modules/ is missing — run `npm ci` first');
  const sdk = path.join(nodeModules, '@modelcontextprotocol', 'sdk');
  if (!existsSync(sdk)) throw new Error('node_modules/ exists but @modelcontextprotocol/sdk is missing — re-run `npm ci`');
  return 'node_modules present';
});

check('ffmpeg on PATH', () => run('ffmpeg', ['-version']));
check('ffprobe on PATH', () => run('ffprobe', ['-version']));

check('cavalry-mcp dist/ is built', () => {
  const core = path.join(repo, 'node_modules', 'cavalry-mcp', 'dist', 'core-exports.js');
  if (!existsSync(core)) {
    throw new Error(
      'node_modules/cavalry-mcp/dist/core-exports.js is missing — the pinned commit ships ' +
      'no built dist/ (see CHANGELOG.md "Known issue"); strict-lane checks will fail until ' +
      'cavalry-mcp is re-pinned to a tagged release that includes a build'
    );
  }
  return 'dist/core-exports.js present';
});

check('config.json MCP path is configured', () => {
  const configPath = path.join(repo, 'config.json');
  const config = JSON.parse(readFileSync(configPath, 'utf8'));
  const args = config?.mcp?.args ?? [];
  if (args.some((arg) => String(arg).includes('REPLACE_ME'))) {
    throw new Error('config.json mcp.args still holds the shipped REPLACE_ME placeholder — see docs/IDE_SETUP.md Step 0');
  }
  return `mcp.args: ${JSON.stringify(args)}`;
});

const width = Math.max(...results.map((r) => r.name.length));
let failed = false;
for (const r of results) {
  const mark = r.ok ? 'OK  ' : 'FAIL';
  if (!r.ok) failed = true;
  console.log(`[${mark}] ${r.name.padEnd(width)}  ${r.detail}`);
}

if (failed) {
  console.error('\ndoctor: one or more checks failed — fix the FAIL lines above before running the pipeline.');
  process.exit(1);
}
console.log('\ndoctor: environment looks healthy.');
