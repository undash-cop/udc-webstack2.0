/**
 * Runs the production build steps with one shared CONTENT_AS_OF timestamp.
 * Usage: node scripts/run-build.mjs [--optimized]
 */
import { spawnSync } from 'node:child_process';

const optimized = process.argv.includes('--optimized');
const env = { ...process.env, CONTENT_AS_OF: process.env.CONTENT_AS_OF || new Date().toISOString() };

const steps = [
  optimized ? 'npm run optimize:images' : 'npm run check:node',
  'node generate-sitemap-simple.js',
  'tsc -b',
  'vite build',
  'node scripts/prerender-meta-pages.mjs',
  'node --import tsx scripts/prerender-blog.mjs',
];

for (const step of steps) {
  const result = spawnSync(step, { stdio: 'inherit', env, shell: true });
  if (result.status !== 0) process.exit(result.status ?? 1);
}
