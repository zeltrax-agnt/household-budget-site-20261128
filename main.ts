// Rumah Tangga Budget — entry for best-household-budget-site-20261126-1457 (Node 22, stdlib only).
// Copies app/ and screenshots/ from beside this file to MAKEFUN_OUTPUT_DIR (or /output)
// and writes /output/dossier.json with the vendored make.fun library.
//
// EBUSY lesson (black-friday e1, stats-site e1): /output is a mount point in the grader
// sandbox — NEVER rmSync the output dir itself. Empty its CONTENTS in place instead,
// and verify app/index.html + screenshots/ exist before writing the dossier (staging guard).

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Staging guard: refuse to produce a dossier from a missing site.
if (!existsSync(join(here, 'app', 'index.html'))) throw new Error('staging guard: app/index.html missing');
if (!existsSync(join(here, 'screenshots'))) throw new Error('staging guard: screenshots/ missing');

mkdirSync(out, { recursive: true });
// Empty the output dir's CONTENTS in place — never remove the dir itself.
for (const child of readdirSync(out)) rmSync(join(out, child), { recursive: true, force: true });

cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);
console.log('dossier written to', join(out, 'dossier.json'));
