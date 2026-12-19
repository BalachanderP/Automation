#!/usr/bin/env node
// Validates the .github agent/governance configuration.
// Usage: node .github/scripts/validate-agent-config.mjs   (run from the repository root)
// Optional: `npm i -D ajv ajv-formats` enables JSON-schema validation of the registries.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const GH = path.resolve(here, "..");           // .github
const ROOT = path.dirname(GH);                  // repository root
const rel = (p) => path.relative(ROOT, p).split(path.sep).join("/");

const errors = [];
const warnings = [];
const err = (m) => errors.push(m);
const warn = (m) => warnings.push(m);

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : [p];
  });

const all = walk(GH);
const mdFiles = all.filter((f) => f.endsWith(".md"));
const jsonFiles = all.filter((f) => f.endsWith(".json"));
const read = (f) => fs.readFileSync(f, "utf8").replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");

function frontMatter(text) {
  const m = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) return null;
  const out = {};
  for (const line of m[1].split("\n")) {
    const kv = line.match(/^([A-Za-z][\w-]*):\s*(.*)$/);
    if (kv) out[kv[1]] = kv[2].replace(/^["']|["']$/g, "").trim();
  }
  return out;
}

// ---- 1. JSON parse -------------------------------------------------------
const json = {};
for (const f of jsonFiles) {
  try { json[f] = JSON.parse(read(f)); } catch (e) { err(`${rel(f)}: invalid JSON (${e.message})`); }
}

// ---- 2. Markdown hygiene --------------------------------------------------
const mdText = {};
for (const f of mdFiles) {
  const t = read(f);
  mdText[f] = t;
  const name = rel(f);
  const fm = frontMatter(t);
  const isAgent = f.endsWith(".agent.md");
  const isPrompt = f.includes(`${path.sep}prompts${path.sep}`);
  const isInstr = f.includes(`${path.sep}instructions${path.sep}`);

  if (!fm) err(`${name}: missing YAML front matter`);
  else if (isAgent || isPrompt || isInstr) {
    if (!fm.name) err(`${name}: front matter needs name`);
    if (!fm.description) err(`${name}: front matter needs description`);
  } else {
    for (const k of ["title", "version", "lastReviewed", "owner", "status", "type", "ssotFor"])
      if (!fm[k]) err(`${name}: front matter missing ${k}`);
  }
  if (/\bssofFor\b/.test(t)) err(`${name}: typo 'ssofFor' (use 'ssotFor')`);
  if (/(?<![\w-])(0[0-9]|1[0-3])-(api-test|contract|openapi|playwright|test-)[\w-]*\.md/.test(t.replace(/^\|\s*\d+\.\d+\.\d+\s*\|.*$/gm, ""))) err(`${name}: references a removed numbered agent playbook file`);
  if (/\[cite:\s*\d/.test(t)) err(`${name}: stray [cite: N] token`);
  if (t.includes("\uFFFD")) err(`${name}: contains replacement character (encoding damage)`);

  // Markdown fences close only with the same marker and at least the opening length.
  let openFence = null;
  t.split("\n").forEach((line, i) => {
    const match = line.match(/^\s*(`{3,}|~{3,})(.*)$/);
    if (!match) return;
    const [, marker, suffix] = match;
    if (!openFence) {
      openFence = { character: marker[0], length: marker.length, line: i + 1 };
      return;
    }
    if (marker[0] === openFence.character && marker.length >= openFence.length && /^\s*$/.test(suffix))
      openFence = null;
  });
  if (openFence) warn(`${name}: code fence opened at line ${openFence.line} is never closed`);

  // character-substitution damage: letter*lowercase-letter outside code/bold
  t.split("\n").forEach((line, i) => {
    const s = line.replace(/`[^`\n]*`/g, "").replace(/\*\*[^*\n]+\*\*/g, "");
    if (/[A-Za-z]\*[a-z]/.test(s) && !/^\s*(\/\*|\*\/|\s\*)/.test(line)) err(`${name}:${i + 1}: suspicious '*' inside a word (text corruption?)`);
  });
}

// ---- 3. Links and path mentions --------------------------------------------
const exists = (p) => fs.existsSync(p);
for (const f of mdFiles) {
  const t = mdText[f], name = rel(f);
  let inFence = false;
  t.split("\n").forEach((line, i) => {
    if (line.trim().startsWith("```")) { inFence = !inFence; return; }
    if (inFence) return;
    for (const m of line.matchAll(/\]\(([^)\s#]+)(?:#[^)]*)?\)/g)) {
      const l = m[1];
      if (/^(https?:|mailto:)/.test(l)) continue;
      if (!exists(path.resolve(path.dirname(f), l))) err(`${name}:${i + 1}: broken link ${l}`);
    }
    if (/^\|\s*\d+\.\d+\.\d+\s*\|/.test(line)) return;               // version-history rows are historical
    for (const m of line.matchAll(/`?(\.github\/[\w\-./]+\.(?:md|json|yml|mjs))`?/g))
      if (!exists(path.join(ROOT, m[1]))) err(`${name}:${i + 1}: path does not exist ${m[1]}`);
  });
}

// ---- 4. Manifest <-> files -------------------------------------------------
const manifestPath = path.join(GH, "governance", "agent-manifest.md");
if (exists(manifestPath)) {
  const mt = mdText[manifestPath];
  const rows = [...mt.matchAll(/^\|[^|\n]*\|[^|\n]*\|\s*`([^`]+)`\s*\|\s*([0-9]+\.[0-9]+\.[0-9]+)\s*\|\s*([^|\n]+?)\s*\|/gm)]
    .map((m) => ({ file: m[1], version: m[2], status: m[3] }));
  const registered = new Set();
  for (const r of rows) {
    if (r.file.includes("*")) continue;
    const p = path.join(ROOT, r.file);
    if (!exists(p)) { err(`manifest: ${r.file} listed but missing`); continue; }
    registered.add(p);
    if (p.endsWith(".md")) {
      const fm = frontMatter(mdText[p] ?? read(p));
      if (fm?.version && fm.version !== r.version) err(`manifest: ${r.file} is ${r.version} but file front matter says ${fm.version}`);
    } else if (p.endsWith(".json") && json[p]) {
      const v = json[p].metadata?.version ?? json[p].version;
      if (v && v !== r.version) err(`manifest: ${r.file} is ${r.version} but file says ${v}`);
    }
  }
  for (const f of mdFiles.filter((x) => x.endsWith(".agent.md")))
    if (!registered.has(f) && !mt.includes(rel(f))) err(`manifest: ${rel(f)} is not registered`);
  const mfm = frontMatter(mt);
  const top = mt.match(/^\|\s*(\d+\.\d+\.\d+)\s*\|\s*\d{4}-\d{2}-\d{2}\s*\|/m);
  if (mfm && top && mfm.version !== top[1]) err(`manifest: front matter version ${mfm.version} != newest history row ${top[1]}`);

  // master agents allowlist == registered specialist agent names
  const master = mdText[path.join(GH, "agents", "reitsuite-api-master-agent.agent.md")];
  if (master) {
    const list = master.match(/^agents:\n((?:\s+-\s.*\n)+)/m);
    const allow = list ? [...list[1].matchAll(/-\s+(.*)/g)].map((m) => m[1].trim()) : [];
    const names = mdFiles.filter((f) => f.includes(`${path.sep}sub-agents${path.sep}`) && f.endsWith(".agent.md"))
      .map((f) => frontMatter(mdText[f])?.name).filter(Boolean);
    for (const n of names) if (!allow.includes(n)) err(`master agents allowlist is missing '${n}'`);
    for (const n of allow) if (!names.includes(n)) err(`master agents allowlist names '${n}' but no such sub-agent exists`);
  }
} else err("agent-manifest.md not found");

// ---- 5. Registry and handoff schemas -----------------------------------------
{
  const Ajv = (await import("ajv/dist/2020.js")).default;
  const addFormats = (await import("ajv-formats")).default;
  const ajv = new Ajv({ allErrors: true, strict: false });
  addFormats(ajv);
  const regDir = path.join(GH, "knowledge", "registries");
  const schDir = path.join(GH, "knowledge", "schemas");
  for (const f of fs.readdirSync(regDir).filter((x) => x.endsWith(".json"))) {
    const s = path.join(schDir, f.replace(/\.json$/, ".schema.json"));
    if (!exists(s)) { warn(`registry ${f}: no schema`); continue; }
    const validate = ajv.compile(JSON.parse(read(s)));
    if (!validate(json[path.join(regDir, f)])) for (const e of validate.errors) err(`registry ${f}: ${e.instancePath || "/"} ${e.message}`);
  }
  const cache = new Map();
  const hDir = path.join(GH, "knowledge", "handoffs");
  for (const f of fs.readdirSync(hDir).filter((x) => x.endsWith(".json"))) {
    const doc = json[path.join(hDir, f)];
    const ref = doc?.$schema && !/^https?:/.test(doc.$schema) ? path.resolve(hDir, doc.$schema) : null;
    if (!ref || !exists(ref)) { err(`handoff ${f}: missing or unresolvable $schema`); continue; }
    if (!cache.has(ref)) cache.set(ref, ajv.compile(JSON.parse(read(ref))));
    const validate = cache.get(ref);
    if (!validate(doc)) for (const e of validate.errors) err(`handoff ${f}: ${e.instancePath || "/"} ${e.message}`);
  }
  // Compile the handoff contract and validate complete handoff examples embedded in agent instructions.
  const hs = path.join(schDir, "handoff.schema.json");
  if (exists(hs)) {
    const hj = JSON.parse(read(hs));
    if (!ajv.validateSchema(hj)) {
      for (const e of ajv.errors ?? []) err(`handoff.schema.json: invalid schema (${e.instancePath || "/"} ${e.message})`);
    }
    if (!hj.$defs?.reuseEvidenceItem) err("handoff.schema.json: $defs.reuseEvidenceItem is missing");
    const validateHandoff = ajv.compile(hj);
    for (const f of mdFiles) {
      const t = mdText[f];
      const examples = t.matchAll(/```json\s*\r?\n([\s\S]*?)\r?\n```/gi);
      for (const [, body] of examples) {
        if (!/"handoffType"\s*:\s*"(?:contract|analysis|script-generation)"/.test(body)) continue;
        let handoff;
        try {
          handoff = JSON.parse(body);
        } catch (e) {
          err(`${rel(f)}: invalid handoff JSON example (${e.message})`);
          continue;
        }
        if (!validateHandoff(handoff)) {
          for (const e of validateHandoff.errors ?? [])
            err(`${rel(f)}: invalid ${handoff.handoffType} handoff example (${e.instancePath || "/"} ${e.message})`);
        }
      }
    }
  }
}

// ---- report --------------------------------------------------------------------
for (const w of warnings) console.warn(`WARN  ${w}`);
for (const e of errors) console.error(`ERROR ${e}`);
console.log(`\n${mdFiles.length} markdown + ${jsonFiles.length} JSON files checked: ${errors.length} error(s), ${warnings.length} warning(s)`);
process.exit(errors.length ? 1 : 0);
