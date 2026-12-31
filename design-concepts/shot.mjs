// Screenshots of single builds: node design-concepts/shot.mjs <deck> <outDir> 9/4 13/1 …
import { createRequire } from 'node:module'; import path from 'node:path'; import os from 'node:os';
const { chromium } = createRequire(path.join(os.homedir(), 'presentation-architect/package.json'))('playwright');
const [deck, out, ...states] = process.argv.slice(2);
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
await p.goto('file://' + path.resolve('design-concepts', deck, 'presentation.html') + '?noui&motion=none'); await p.waitForFunction(() => window.PA && document.documentElement.getAttribute('data-pa-ready') === '1');
for (const s of states) { const [i, k] = s.split('/').map(Number); await p.evaluate(([i, k]) => PA.go(i - 1, { step: k, instant: true }), [i, k]); await p.waitForTimeout(900); await p.screenshot({ path: `${out}/${deck}-${i}-${k}.png` }); }
await b.close();
