#!/usr/bin/env node
/**
 * SkillForge Validator — Zero-dependency validator for Agent Skills (SKILL.md)
 * Checks YAML frontmatter, folder-name alignment, trigger description quality,
 * required instructional sections, and relative file references.
 *
 * Usage: node scripts/validate-skills.mjs [skills-dir]
 */

import fs from 'node:fs';
import path from 'node:path';

const targetRoot = path.resolve(process.argv[2] || 'skills');

if (!fs.existsSync(targetRoot)) {
  console.error(`[ERROR] Directory not found: ${targetRoot}`);
  process.exit(1);
}

const dirs = fs.readdirSync(targetRoot, { withFileTypes: true })
  .filter(d => d.isDirectory())
  .map(d => d.name)
  .sort();

if (dirs.length === 0) {
  console.error(`[ERROR] No skill folders found inside ${targetRoot}`);
  process.exit(1);
}

const VAGUE_PATTERNS = [
  /you are an expert/i,
  /helpful assistant/i,
  /do your best/i,
  /write good/i
];

let totalErrors = 0;
let totalWarnings = 0;

function parseFrontmatter(content) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return null;
  const raw = match[1];
  const fields = {};
  for (const line of raw.split(/\r?\n/)) {
    const idx = line.indexOf(':');
    if (idx <= 0 || /^\s/.test(line)) continue;
    const key = line.slice(0, idx).trim();
    const val = line.slice(idx + 1).trim().replace(/^['"]|['"]$/g, '');
    fields[key] = val;
  }
  return { fields, body: content.slice(match[0].length).trim() };
}

console.log(`\nSkillForge Validator — Scanning ${dirs.length} skill(s) in ${targetRoot}\n`);

for (const dir of dirs) {
  const skillDir = path.join(targetRoot, dir);
  const skillFile = path.join(skillDir, 'SKILL.md');
  const errors = [];
  const warnings = [];

  if (!fs.existsSync(skillFile)) {
    errors.push('Missing required SKILL.md file');
  } else {
    const content = fs.readFileSync(skillFile, 'utf8');
    const parsed = parseFrontmatter(content);

    if (!parsed) {
      errors.push('Missing valid YAML frontmatter block (--- ... ---) at top of SKILL.md');
    } else {
      const { fields, body } = parsed;

      if (!fields.name) {
        errors.push('Frontmatter missing required "name" field');
      } else {
        if (!/^[a-z0-9][a-z0-9-_]*$/.test(fields.name) && !dir.startsWith('_')) {
          errors.push(`Invalid "name" format "${fields.name}" — use lowercase kebab-case (a-z, 0-9, -)`);
        }
        if (!dir.startsWith('_') && fields.name !== dir) {
          warnings.push(`Frontmatter name "${fields.name}" differs from folder name "${dir}"`);
        }
      }

      if (!fields.description) {
        errors.push('Frontmatter missing required "description" field');
      } else {
        if (fields.description.length < 40) {
          warnings.push(`"description" is very short (${fields.description.length} chars) — add clear trigger keywords & when to use`);
        }
        if (fields.description.length > 350) {
          warnings.push(`"description" is long (${fields.description.length} chars) — keep concise to avoid context bloat`);
        }
      }

      if (body.length < 180) {
        warnings.push('Body instructions are very thin — include concrete workflow steps and hard constraints');
      }

      const lineCount = content.split(/\r?\n/).length;
      if (lineCount > 350) {
        warnings.push(`SKILL.md has ${lineCount} lines — move bulky reference tables into references/ for progressive disclosure`);
      }

      for (const pat of VAGUE_PATTERNS) {
        if (pat.test(body)) {
          warnings.push(`Contains generic prompt phrase matching ${pat} — replace with concrete verifiable rules`);
        }
      }

      // Check local relative file references like references/foo.md or scripts/bar.mjs
      const refMatches = body.matchAll(/`((?:references|templates|scripts)\/[A-Za-z0-9._/-]+)`/g);
      for (const m of refMatches) {
        const rel = m[1];
        if (!fs.existsSync(path.join(skillDir, rel))) {
          errors.push(`Referenced local asset not found: ${rel}`);
        }
      }
    }
  }

  totalErrors += errors.length;
  totalWarnings += warnings.length;

  const badge = errors.length > 0 ? 'FAIL' : warnings.length > 0 ? 'WARN' : 'PASS';
  console.log(`[${badge}] ${dir}`);
  for (const e of errors) console.log(`       ERROR: ${e}`);
  for (const w of warnings) console.log(`       WARN : ${w}`);
}

console.log(`\nSummary: ${dirs.length} skill(s) checked — ${totalErrors} error(s), ${totalWarnings} warning(s).\n`);
process.exit(totalErrors > 0 ? 1 : 0);
