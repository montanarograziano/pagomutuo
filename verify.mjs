import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import vm from 'node:vm';

const html = readFileSync('index.html', 'utf8');
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
const script = scripts.find((s) => s.includes('const payment ='));
assert(script, 'app inline script not found');
new vm.Script(script); // syntax check without executing browser code

const start = script.indexOf('const payment =');
const end = script.indexOf('function unitInfo');
assert(start >= 0 && end > start, 'finance functions not found');
const context = {};
vm.runInNewContext(
  `${script.slice(start, end)}; result = { payment, schedule, aggregate };`,
  context,
  { timeout: 1_000 }
);
const { payment, schedule, aggregate } = context.result;

const principal = 240_000;
const months = 25 * 12;
const monthlyRate = 0.032 / 12;
const instalment = payment(principal, monthlyRate, months);
const rows = schedule(principal, monthlyRate, months, instalment);
const close = (actual, expected, tolerance = 0.01) =>
  assert(Math.abs(actual - expected) <= tolerance, `${actual} != ${expected}`);

assert.equal(rows.length, months);
close(rows.at(-1).balance, 0);
close(rows.reduce((sum, row) => sum + row.principal, 0), principal);
close(payment(120_000, 0, 120), 1_000);
assert.equal(aggregate(rows, 12).length, 25);

for (const asset of ['sw.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png']) {
  assert(existsSync(asset), `missing asset: ${asset}`);
}
try {
  JSON.parse(readFileSync('manifest.webmanifest', 'utf8'));
} catch (error) {
  assert.fail(`invalid manifest: ${error.message}`);
}

const cspMeta = html.match(/<meta http-equiv="Content-Security-Policy" content="([^"]+)">/)?.[1];
assert(cspMeta, 'CSP meta tag not found');
const hash = createHash('sha256').update(script).digest('base64');
assert(cspMeta.includes(`'sha256-${hash}'`), 'CSP script hash is stale');

process.stdout.write('PagoMutuo verification passed.\n');
