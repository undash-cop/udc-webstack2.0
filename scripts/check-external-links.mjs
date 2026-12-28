import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.join(__dirname, '..');

/** Coarse HTTPS URL extractor for TS/JS/CSS under src/. */
const urlRe = /https?:\/\/[^\s"'`\)<>]+/g;

function trimTrailingJunk(raw) {
  let u = raw;
  while (/[.).,];]$/.test(u)) u = u.slice(0, -1);
  return u.replace(/\\\)$/, '');
}

/** Placeholders / non-URLs mistaken by the regex walk. */
function isPlaceholder(urlStr) {
  if (
    urlStr.includes('${') ||
    urlStr.endsWith('/...') ||
    urlStr === 'https://...' ||
    urlStr.includes('encodeURIComponent(query') ||
    urlStr.includes('GA_TRACKING_ID')
  )
    return true;
  /** embed iframes are not reliable with fetch/HEAD in CI. */
  if (urlStr.includes('google.com/maps/embed')) return true;
  try {
    new URL(urlStr);
  } catch {
    return true;
  }
  return false;
}

function collectFromDir(dir, outSet) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      if (ent.name === 'node_modules') continue;
      collectFromDir(p, outSet);
      continue;
    }
    if (!/\.(tsx?|jsx?|css|json)$/i.test(ent.name)) continue;
    const s = fs.readFileSync(p, 'utf8');
    for (const m of s.matchAll(urlRe)) outSet.add(trimTrailingJunk(m[0]));
  }
}

function shouldSkip(urlStr) {
  let u;
  try {
    u = new URL(urlStr);
  } catch {
    return true;
  }
  const h = u.hostname.replace(/^www\./, '');
  if (/^localhost$|^127\.0\.0\.1$/.test(h)) return true;
  if (h === 'undash-cop.com' || h.endsWith('.undash-cop.com')) return true;
  if (urlStr.includes('schema.org')) return true;
  if (h === 'w3.org') return true;
  return false;
}

async function probe(urlStr) {
  /** Omit custom product tokens — some hosts (e.g. Meta) reject the request outright. */
  const headers = {
    'User-Agent':
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
    Accept: '*/*'
  };

  function ok(code) {
    return (code >= 200 && code < 400) || code === 429;
  }

  /** Many .gov/CDN setups mishandle HEAD or throttle custom UAs — prefer a tiny ranged GET first. */
  const attempts = [
    () =>
      fetch(urlStr, {
        method: 'GET',
        redirect: 'follow',
        signal: AbortSignal.timeout(15000),
        headers: { ...headers, Range: 'bytes=0-4095' }
      }),
    () =>
      fetch(urlStr, {
        method: 'HEAD',
        redirect: 'follow',
        signal: AbortSignal.timeout(15000),
        headers
      }),
    () =>
      fetch(urlStr, {
        method: 'GET',
        redirect: 'follow',
        signal: AbortSignal.timeout(15000),
        headers
      })
  ];

  let lastStatus = null;
  for (const run of attempts) {
    try {
      const res = await run();
      const c = res.status;
      await res.body?.cancel().catch(() => {});
      lastStatus = c;
      if (ok(c)) return c;
      /** Facebook and others reject ranged GET from fetch() with 400; retry HEAD / plain GET. */
      if ([400, 403, 404, 405, 416, 501].includes(c)) continue;
      return c;
    } catch {
      continue;
    }
  }
  return lastStatus;
}

/** Retry network errors and server errors, which are often transient. */
async function probeWithRetry(urlStr) {
  let code = await probe(urlStr);
  for (let retry = 1; retry <= 2 && (code == null || code >= 500); retry += 1) {
    await new Promise((resolve) => setTimeout(resolve, retry * 2000));
    code = await probe(urlStr);
  }
  return code;
}

async function mapWithConcurrency(items, limit, fn) {
  const results = new Array(items.length);
  let next = 0;
  const worker = async () => {
    while (next < items.length) {
      const i = next++;
      results[i] = await fn(items[i]);
    }
  };
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return results;
}

const set = new Set();
collectFromDir(path.join(projectRoot, 'src'), set);
const urls = [...set].filter((u) => !shouldSkip(u) && !isPlaceholder(u)).sort();

const failures = [];

const codes = await mapWithConcurrency(urls, 6, probeWithRetry);

for (const [i, u] of urls.entries()) {
  const code = codes[i];
  /**
   * Social networks frequently rate-limit/block bot probes while links still work in browsers:
   * - LinkedIn can return 999 / 429
   * - Facebook can return 400 to scripted fetch requests
   */
  const ok =
    code != null &&
    (
      (code >= 200 && code < 400) ||
      code === 429 ||
      (/linkedin\.com\//i.test(u) && code === 999) ||
      (/facebook\.com\//i.test(u) && code === 400)
    );
  const line = `${ok ? 'OK ' : 'BAD'} ${code == null ? 'ERR' : code} ${u}`;
  console.log(line);
  if (!ok) failures.push({ url: u, code });
}

if (failures.length) {
  console.error('\nBroken or unreachable URLs:', failures.length);
  failures.forEach((f) => console.error(f.code, f.url));
  process.exit(1);
}
