import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const args = process.argv.slice(2);
const targetArg = args.find((x) => x.startsWith('--target='));
const target = path.resolve(targetArg ? targetArg.slice(9) : process.cwd());
const here = path.dirname(fileURLToPath(import.meta.url));
const overlay = path.join(here, 'overlay');

const required = [
  path.join(target, 'src', 'routes', 'index.tsx'),
  path.join(target, 'src', 'routes', 'live.tsx'),
  path.join(target, 'src', 'routes', 'api', 'journey.ts'),
  path.join(target, 'src', 'routes', 'api', 'live.ts'),
  path.join(target, 'src', 'lib', 'gtfs.server.ts'),
];
if (required.some((p) => !fs.existsSync(p))) {
  console.error('STOP: target does not look like the existing SRTOS QLD Lovable/TanStack source.');
  console.error('Download/export the current SRTOS QLD website source first, then run this script with --target=C:\\path\\to\\project');
  process.exit(2);
}

const stamp = new Date().toISOString().replace(/[:.]/g, '-');
const backup = path.join(target, `A3_BACKUP_${stamp}`);
let changed = 0;

function walk(dir) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const src = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      walk(src);
      continue;
    }
    const rel = path.relative(overlay, src);
    const dst = path.join(target, rel);
    if (fs.existsSync(dst)) {
      const b = path.join(backup, rel);
      fs.mkdirSync(path.dirname(b), { recursive: true });
      fs.copyFileSync(dst, b);
    }
    fs.mkdirSync(path.dirname(dst), { recursive: true });
    fs.copyFileSync(src, dst);
    console.log('Applied', rel);
    changed++;
  }
}

walk(overlay);
console.log(`\nApplied ${changed} Assessment 3 source files.`);
if (fs.existsSync(backup)) console.log('Original replaced files backed up at:', backup);
console.log('Integration method: source-code overlay/manual merge. No Base44 and no Lovable AI prompt generation.');
