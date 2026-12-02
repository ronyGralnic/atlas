#!/usr/bin/env node
// Rebuild the map from every src/issues/<date>.json, oldest first.
// `build.mjs --add` replaces an issue that is already present, so this is idempotent:
// a new weekly file is merged, and old ones are re-applied without duplicates.
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

const files = fs.readdirSync('src/issues')
  .filter((f) => /^\d{4}-\d{2}-\d{2}\.json$/.test(f))
  .sort();
if (!files.length) throw new Error('No issue files in src/issues');
for (const f of files) {
  console.log(`→ merging ${f}`);
  execFileSync('node', ['tools/build.mjs', '--add', `src/issues/${f}`], { stdio: 'inherit' });
}
