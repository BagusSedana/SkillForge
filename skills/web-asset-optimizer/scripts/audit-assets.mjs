#!/usr/bin/env node
/**
 * Web Asset & HTML Performance Auditor (Zero Dependencies)
 * Bundled inside SkillForge's `web-asset-optimizer` skill.
 *
 * Usage: node audit-assets.mjs <target-directory>
 */

import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(process.argv[2] || '.');
if (!fs.existsSync(root)) {
  console.error(`[ERROR] Target directory not found: ${root}`);
  process.exit(1);
}

const IMG_EXTS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif', '.avif', '.svg']);
const IGNORED_DIRS = new Set(['node_modules', '.git', 'dist', 'build', '.next']);

const files = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (IGNORED_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else files.push(full);
  }
}
walk(root);

let totalBytes = 0;
const largeImages = [];
const htmlIssues = [];

for (const file of files) {
  const stat = fs.statSync(file);
  const rel = path.relative(root, file);
  const ext = path.extname(file).toLowerCase();
  totalBytes += stat.size;

  if (IMG_EXTS.has(ext) && stat.size > 300 * 1024) {
    largeImages.push({ rel, kb: (stat.size / 1024).toFixed(1), ext });
  }

  if (ext === '.html') {
    const html = fs.readFileSync(file, 'utf8');
    const imgs = [...html.matchAll(/<img\b[^>]*>/gi)].map(m => m[0]);
    const missingAlt = imgs.filter(tag => !/\balt\s*=/i.test(tag)).length;
    const missingLazy = imgs.filter(tag => !/\bloading\s*=/i.test(tag)).length;
    const blockingFonts = [...html.matchAll(/<link\b[^>]*fonts\.googleapis\.com[^>]*rel=["']stylesheet["'][^>]*>/gi)].length;
    const syncHeadScripts = [...html.matchAll(/<head[\s\S]*?<\/head>/gi)]
      .flatMap(h => [...h[0].matchAll(/<script\b(?![^>]*(?:defer|async|type=["'](?:module|importmap|application\/ld\+json)["']))[^>]*src=/gi)]).length;

    if (missingAlt || missingLazy || blockingFonts || syncHeadScripts) {
      htmlIssues.push({ rel, imgCount: imgs.length, missingAlt, missingLazy, blockingFonts, syncHeadScripts });
    }
  }
}

console.log(`\n=== Web Asset Performance Audit: ${root} ===`);
console.log(`Files scanned : ${files.length}`);
console.log(`Total size    : ${(totalBytes / 1024).toFixed(1)} KB\n`);

if (largeImages.length === 0) {
  console.log('[OK] No images larger than 300 KB found.');
} else {
  console.log(`[WARN] ${largeImages.length} image(s) > 300 KB (consider WebP / resizing):`);
  for (const img of largeImages) {
    console.log(`  - ${img.rel} (${img.kb} KB)`);
  }
}

console.log('');
if (htmlIssues.length === 0) {
  console.log('[OK] No common HTML performance/a11y red flags found.');
} else {
  console.log('[INFO] HTML Audit Findings:');
  for (const h of htmlIssues) {
    console.log(`  - ${h.rel} (${h.imgCount} <img> tags): missingAlt=${h.missingAlt}, missingLazy=${h.missingLazy}, blockingGoogleFonts=${h.blockingFonts}, syncHeadScripts=${h.syncHeadScripts}`);
  }
}
console.log('');
