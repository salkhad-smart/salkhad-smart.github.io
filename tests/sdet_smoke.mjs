#!/usr/bin/env node
// Salkhad Smart — Automated SDET Regression Gate ($0, zero npm dependencies)
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = process.cwd();
const fail = (msg) => { console.error('❌ SDET FAIL:', msg); process.exit(1); };
const pass = (msg) => { console.log('✅ SDET PASS:', msg); };

// 1. Required files & non-zero sizes
const REQUIRED = [
  'index.html', 'boot.js', 'core.js', 'ui.js', 'admin.js', 'wasselli.js',
  'sw.js', 'styles.css', 'tailwind.min.css', 'manifest.json', '.nojekyll',
  '.well-known/security.txt', 'icon-512.png', 'icon-512-maskable.png'
];
for (const f of REQUIRED) {
  const p = path.join(ROOT, f);
  if (!fs.existsSync(p)) fail(`Missing required file: ${f}`);
  if (f !== '.nojekyll' && fs.statSync(p).size < 50) fail(`File too small / empty: ${f}`);
}
pass(`All ${REQUIRED.length} required files present & non-zero`);

// 2. Icon 512px size budget (< 65 KB each)
for (const ic of ['icon-512.png', 'icon-512-maskable.png']) {
  const kb = fs.statSync(path.join(ROOT, ic)).size / 1024;
  if (kb > 65) fail(`${ic} exceeds 65 KB budget (${kb.toFixed(1)} KB)`);
}
pass('512px install icons within 65 KB budget');

// 3. Syntax check all JS modules
const JS_FILES = ['boot.js', 'core.js', 'ui.js', 'admin.js', 'wasselli.js', 'sw.js'];
for (const jf of JS_FILES) {
  execFileSync(process.execPath, ['--check', path.join(ROOT, jf)]);
}
pass(`Syntax check passed on all ${JS_FILES.length} JS files`);

// 4. Strict CSP, 0 inline scripts, 0 on*=, 0 eval
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
if (!html.includes("script-src 'self'")) fail("Strict CSP script-src 'self' missing");
if (/<script(?![^>]*\bsrc=)[^>]*>/i.test(html)) fail('Inline <script> detected in index.html');
if (/\son[a-z]+\s*=/i.test(html)) fail('Inline on*= attribute detected in index.html');
const allModules = ['core.js', 'ui.js', 'admin.js', 'wasselli.js'].map(f => fs.readFileSync(path.join(ROOT, f), 'utf8')).join('\n');
if (/\beval\s*\(|new\s+Function\s*\(/.test(allModules)) fail('eval() or new Function() detected');
pass('Strict CSP & zero-eval checks passed');

// 5. Service Worker precache & font cache integrity
const sw = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
if (!sw.includes('salkhad-fonts-v1')) fail('salkhad-fonts-v1 font cache missing in sw.js');
for (const mod of ['core.js', 'ui.js', 'admin.js', 'wasselli.js']) {
  if (!sw.includes(mod)) fail(`sw.js missing precache entry for ${mod}`);
}
if (sw.includes('icon-512.png')) fail('Heavy icon-512.png should not be precached in sw.js');
pass('Service Worker precache & font cache verified');

// 6. Auth & Moderator regression guards (no activeSessionId kick-out, IndexedDB backup, Owner diag)
if (allModules.includes('activeSessionId')) fail('Legacy activeSessionId kick-out logic must not return');
if (!allModules.includes('salkhad_auth_idb_v1')) fail('IndexedDB staff session backup missing');
if (!allModules.includes('__salkhadErrLog')) fail('Owner diagnostic error ring buffer missing');
pass('Auth persistence, mod compatibility & Owner diagnostics verified');

console.log('\n🎉 ALL SDET REGRESSION GATES PASSED!');
