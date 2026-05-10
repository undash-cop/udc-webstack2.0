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
  /** Google Fonts preconnect origins return 404 to automated HEAD probes; browsers still use them. */
  if (urlStr === 'https://fonts.googleapis.com' || urlStr === 'https://fonts.gstatic.com')
    return true;
  /** embed iframes are not reliable with fetch/HEAD in CI. */
  if (urlStr.includes('google.com/maps/embed')) return true;
  try {
    const { pathname } = new URL(urlStr);
    /** Worker API base path — probes should use `/api/health`, not `/api`. */
    if (/\.workers\.dev$/i.test(new URL(urlStr).hostname) && /^\/api\/?$/i.test(pathname)) return true;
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
    if (!/\.(tsx?|jsx?|css)$/i.test(ent.name)) continue;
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
  const opts = {
    redirect: 'follow',
    signal: AbortSignal.timeout(22000),
    headers: {
      'User-Agent': 'UndashCopLinkCheck/1.0 (+build integrity check)',
      Accept: '*/*'
    }
  };

  async function okStatus(response) {
    const c = response.status;
    return c >= 200 && c < 400 || c === 429;
  }

  try {
    const headRes = await fetch(urlStr, { ...opts, method: 'HEAD' });
    if (await okStatus(headRes)) return headRes.status;
    if ([403, 405, 410, 501].includes(headRes.status)) {
      const getRes = await fetch(urlStr, { ...opts, method: 'GET', headers: { ...opts.headers, Range: 'bytes=0-1023' } });
      return getRes.status;
    }
    return headRes.status;
  } catch {
    try {
      const getRes = await fetch(urlStr, { ...opts, method: 'GET' });
      return getRes.status;
    } catch {
      return null;
    }
  }
}

const set = new Set();
collectFromDir(path.join(projectRoot, 'src'), set);
const urls = [...set].filter((u) => !shouldSkip(u) && !isPlaceholder(u)).sort();

const failures = [];

for (const u of urls) {
  const code = await probe(u);
  /** LinkedIn often returns HTML “999” to non-browser probes; profiles work in-browser. */
  const ok =
    code != null &&
    ((code >= 200 && code < 400) || code === 429 || (/linkedin\.com\//i.test(u) && code === 999));
  const line = `${ok ? 'OK ' : 'BAD'} ${code == null ? 'ERR' : code} ${u}`;
  console.log(line);
  if (!ok) failures.push({ url: u, code });
}

if (failures.length) {
  console.error('\nBroken or unreachable URLs:', failures.length);
  failures.forEach((f) => console.error(f.code, f.url));
  process.exit(1);
}
