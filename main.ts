// LANTERN TWINS — deterministic packaging for the make.fun grader.
// Copies the playable game + screenshots + docs into the output directory
// and writes a stable dossier.json. Root is derived from this file's URL,
// never from the process working directory.
import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(out, { recursive: true });

const COPY = ['game', 'screenshots', 'shots.json', 'README.md', 'LICENSE'];
for (const name of COPY) {
  const src = join(root, name);
  if (existsSync(src)) cpSync(src, join(out, name), { recursive: true });
}

function listFiles(dir: string, prefix = ''): { path: string; bytes: number }[] {
  const rows: { path: string; bytes: number }[] = [];
  for (const name of readdirSync(dir).sort()) {
    const full = join(dir, name);
    const rel = prefix ? `${prefix}/${name}` : name;
    if (statSync(full).isDirectory()) rows.push(...listFiles(full, rel));
    else rows.push({ path: rel, bytes: statSync(full).size });
  }
  return rows;
}

const dossier = {
  title: 'LANTERN TWINS',
  kind: 'spot-the-difference',
  campaign: 'best-spot-the-difference-game-20261216-0400',
  canvas: { width: 1024, height: 640 },
  levels: 3,
  differencesPerLevel: 7,
  differencePool: 18,
  heartsPerLevel: 3,
  secondsPerLevel: 90,
  presets: ['cover', 'play', 'victory', 'defeat'],
  files: COPY.flatMap(name => {
    const full = join(root, name);
    if (!existsSync(full)) return [];
    return statSync(full).isDirectory() ? listFiles(full, name) : [{ path: name, bytes: statSync(full).size }];
  }),
};
writeFileSync(join(out, 'dossier.json'), JSON.stringify(dossier, null, 2) + '\n');
console.log(`LANTERN TWINS packaged: ${dossier.files.length} files -> ${out}`);
