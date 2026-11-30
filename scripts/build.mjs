import { cp, mkdir, rm } from 'node:fs/promises';
import { buildOfflineWorker } from './build-pwa.mjs';

await rm('dist', { recursive: true, force: true });
await mkdir('dist', { recursive: true });
await cp('src', 'dist', { recursive: true });
for (const path of ['LICENSE', 'ATTRIBUTION.md', 'licenses']) await cp(path, `dist/${path}`, { recursive: true });
await buildOfflineWorker('dist');
console.log('ChemistryQuiz built in dist/');
