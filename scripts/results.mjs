import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { humanFlow, antFlow } from '../web/js/model.js';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'web/data/study.json'), 'utf8'));
const rows = data.densities.map(r => ({ r, h: humanFlow(r), a: antFlow(r) }));
fs.writeFileSync(path.join(root, 'results/results.csv'), ['occupancy,human_flow,ant_flow', ...rows.map(r => `${r.r},${r.h.toFixed(4)},${r.a.toFixed(4)}`)].join('\n') + '\n');
fs.writeFileSync(path.join(root, 'results/RESULTS.md'), [
  '# Results — Why Ants Never Get Stuck in Traffic', '',
  `At **85% lane occupancy**, human Greenshields flow drops to **${(humanFlow(0.85) * 100).toFixed(1)}%**, while cooperative ant flow remains near **${(antFlow(0.85) * 100).toFixed(1)}%**.`, '',
  '## What This Calculation Cannot Say',
  '- Stylized normalized flow curves ignore lane changes, heterogeneous vehicle lengths, and ramp merges.', ''
].join('\n'));
console.log('Wrote ant highway results');
