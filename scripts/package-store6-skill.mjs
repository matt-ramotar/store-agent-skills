import { randomUUID } from 'node:crypto';
import { readFile, rename, rm, writeFile } from 'node:fs/promises';
import { listPages } from '../skills/store6/scripts/retrieve.mjs';

const args = process.argv.slice(2);
const usage = 'usage: node scripts/package-store6-skill.mjs --manifest <path> [--check]';
let manifestPath;
let check = false;
for (let index = 0; index < args.length; index += 1) {
  if (args[index] === '--manifest' && manifestPath === undefined) {
    manifestPath = args[++index];
    if (!manifestPath || manifestPath.startsWith('--')) throw new Error(usage);
  } else if (args[index] === '--check' && !check) {
    check = true;
  } else {
    throw new Error(usage);
  }
}
if (manifestPath === undefined) throw new Error(usage);
const current = await readFile(manifestPath);
listPages(JSON.parse(current.toString('utf8')));
const destination = new URL('../skills/store6/references/docs-manifest.json', import.meta.url);
if (check) {
  if (!(await readFile(destination)).equals(current)) {
    throw new Error('SKILL_PAIR_MISMATCH: explicitly pair and revalidate this skill candidate');
  }
  process.stdout.write('checked Store6 skill/corpus pair\n');
} else {
  const temporary = new URL(`.docs-manifest.${randomUUID()}.tmp`, destination);
  try {
    await writeFile(temporary, current, { flag: 'wx' });
    await rename(temporary, destination);
  } finally {
    await rm(temporary, { force: true });
  }
  process.stdout.write('paired Store6 skill candidate; validation is still required\n');
}
