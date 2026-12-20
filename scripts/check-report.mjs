import { readFile, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const errors = [];
const files = [];
async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) await walk(full);
    else if (entry.name.endsWith('.md')) files.push(full);
  }
}
async function statCaseInsensitive(targetPath) {
  try { return { resolvedPath: targetPath, info: await stat(targetPath) }; }
  catch {
    const rel = path.relative(root, targetPath);
    if (rel.startsWith('..')) throw new Error('outside root');
    let cur = root;
    for (const seg of rel.split(path.sep).filter(Boolean)) {
      const entries = await readdir(cur);
      const match = entries.find(e => e.toLowerCase() === seg.toLowerCase());
      if (!match) throw new Error('not found');
      cur = path.join(cur, match);
    }
    return { resolvedPath: cur, info: await stat(cur) };
  }
}

await walk(path.join(root, 'content'));
let drafts = 0;
let reviewed = 0;
let images = 0;
for (const file of files) {
  const relative = path.relative(root, file).replaceAll('\\', '/');
  const source = await readFile(file, 'utf8');
  const parts = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!parts) { errors.push(`${relative}: missing YAML front matter`); continue; }
  const [, front, body] = parts;
  for (const key of ['title', 'date', 'weight', 'chapter', 'draft']) {
    if (!new RegExp(`^${key}:`, 'm').test(front)) errors.push(`${relative}: missing ${key}`);
  }
  const draft = /^draft:\s*true\s*$/m.test(front);
  draft ? drafts++ : reviewed++;
  if (!draft && /\bTODO\b|KHUNG BÁO CÁO/.test(body)) errors.push(`${relative}: unfinished marker in reviewed page`);
  if (/Nguyễn Văn A|Anguyenvan|IoT Weather Platform|2025-08-12/.test(body)) errors.push(`${relative}: unrelated template sample`);
  const sibling = file.endsWith('.vi.md') ? file.replace(/\.vi\.md$/, '.md') : file.replace(/\.md$/, '.vi.md');
  try {
    const other = await readFile(sibling, 'utf8');
    for (const key of ['weight', 'draft']) {
      const match = source.match(new RegExp(`^${key}:\\s*(.+)$`, 'm'))?.[1];
      const otherMatch = other.match(new RegExp(`^${key}:\\s*(.+)$`, 'm'))?.[1];
      if (match !== otherMatch) errors.push(`${relative}: bilingual ${key} mismatch`);
    }
  } catch { errors.push(`${relative}: missing language sibling`); }
  for (const m of body.matchAll(/!\[[^\]]*\]\((\/images\/[^\s)]+)\)/g)) {
    images++;
    try { await stat(path.join(root, 'static', m[1])); }
    catch { errors.push(`${relative}: missing image ${m[1]}`); }
  }
  for (const m of body.matchAll(/(?<!!)\[[^\]]+\]\(([^\s)]+)\)/g)) {
    const target = m[1];
    if (/^(?:[a-z]+:|\/|#)/i.test(target)) continue;
    const cleanTarget = target.split('#')[0];
    const resolved = path.resolve(path.dirname(file), cleanTarget);
    const evidenceMatch = cleanTarget.match(/(?:^|\/)(evidence\/.+)$/);
    try {
      const { resolvedPath, info } = await statCaseInsensitive(resolved);
      if (info.isDirectory()) {
        const index = file.endsWith('.vi.md') ? '_index.vi.md' : '_index.md';
        await stat(path.join(resolvedPath, index));
      }
    } catch {
      if (evidenceMatch) {
        try { await statCaseInsensitive(path.join(root, 'static', evidenceMatch[1])); }
        catch { errors.push(`${relative}: missing local target ${target}`); }
      } else {
        errors.push(`${relative}: missing local target ${target}`);
      }
    }
  }
  // Obvious credential signatures only; visual screenshot review is separate.
  if (/(?:AKIA|ASIA)[A-Z0-9]{16}|\b\d{8,12}:[A-Za-z0-9_-]{30,}\b|-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/.test(source)) {
    errors.push(`${relative}: possible credential; inspect before committing`);
  }
}
const workshopCount = files.filter(f => f.includes(`${path.sep}5-Workshop${path.sep}`)).length;
if (workshopCount !== 36) errors.push(`Expected 18 bilingual Workshop pages (36 files), found ${workshopCount}`);
for (let i = 1; i <= 7; i++) {
  const dirs = await readdir(path.join(root, 'content'));
  if (!dirs.some(d => d.startsWith(`${i}-`))) errors.push(`Missing template section ${i}`);
}
if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Report source checks passed: ${files.length} Markdown files; ${drafts} drafts, ${reviewed} reviewed; ${images} image references; 18 bilingual Workshop pages.`);
  console.log('This verifies structure and local references, not AWS deployment or technical acceptance.');
}
