/**
 * UTTAR IndexNow — no dependencies.
 * Modes:
 *   node scripts/indexnow-uttar.mjs                  # preview 13 Q&A URLs
 *   node scripts/indexnow-uttar.mjs --verify         # confirm public key file is live
 *   node scripts/indexnow-uttar.mjs --submit         # submit 13 Q&A URLs, verifies key first
 *   node scripts/indexnow-uttar.mjs --url https://getuttar.com/some-page --submit
 *   node scripts/indexnow-uttar.mjs --sitemap --submit  # all indexed sitemap URLs; use sparingly
 */
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const HOST = 'getuttar.com';
const BASE = `https://${HOST}`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';
const QA_PATHS = [
  '/questions',
  '/questions/how-to-stop-overthinking',
  '/questions/overthinking-in-hindi',
  '/questions/how-to-find-peace-of-mind',
  '/questions/how-to-control-anger',
  '/questions/relationship-problems',
  '/questions/toxic-relationship',
  '/questions/toxic-marriage',
  '/questions/how-to-move-on-after-breakup',
  '/questions/how-to-find-purpose-in-life',
  '/questions/what-is-karma',
  '/questions/what-is-nishkam-karma',
  '/questions/karmic-relationships',
];

function parseArgs(argv) {
  const opts = { submit: false, verify: false, sitemap: false, urls: [] };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--submit') opts.submit = true;
    else if (argv[i] === '--verify') opts.verify = true;
    else if (argv[i] === '--sitemap') opts.sitemap = true;
    else if (argv[i] === '--url') {
      if (!argv[i + 1]) throw new Error('Missing URL after --url');
      opts.urls.push(argv[++i]);
    } else if (argv[i] === '--help' || argv[i] === '-h') {
      console.log('Usage: node scripts/indexnow-uttar.mjs [--verify] [--submit] [--sitemap] [--url https://getuttar.com/path]');
      process.exit(0);
    } else throw new Error(`Unrecognized option: ${argv[i]}`);
  }
  if (opts.sitemap && opts.urls.length) throw new Error('Use either --sitemap or --url, not both');
  return opts;
}

function cleanURL(input) {
  const u = new URL(input, BASE);
  if (u.protocol !== 'https:' || u.hostname !== HOST || u.port || u.username || u.password || u.search || u.hash) {
    throw new Error(`Invalid UTTAR URL: ${input}`);
  }
  if (u.pathname.startsWith('/api/') || u.pathname.startsWith('/admin/') || u.pathname.startsWith('/_next/')) {
    throw new Error(`Non-public page: ${input}`);
  }
  return u.href;
}

async function readKey() {
  const scriptsDir = dirname(fileURLToPath(import.meta.url));
  const filename = resolve(scriptsDir, 'uttar-indexnow-key.txt');
  const key = (await readFile(filename, 'utf8')).trim();
  if (!/^[a-zA-Z0-9-]{8,128}$/.test(key)) throw new Error('Invalid key configuration');
  return key;
}

async function checkLiveKey(key, keyLocation) {
  const response = await fetch(keyLocation, { signal: AbortSignal.timeout(15000), redirect: 'error' });
  if (!response.ok) throw new Error(`Verification file not live: HTTP ${response.status} at ${keyLocation}`);
  const text = (await response.text()).trim();
  if (text !== key) throw new Error('Verification file contents do not match the locally configured key');
  console.log('VERIFIED: public IndexNow key file returns the correct value.');
}

async function sitemapURLs() {
  const r = await fetch(`${BASE}/sitemap.xml`, { signal: AbortSignal.timeout(20000) });
  if (!r.ok) throw new Error(`Cannot read sitemap.xml: HTTP ${r.status}`);
  const xml = await r.text();
  const locs = [...xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)].map(m => m[1].replace(/&amp;/g, '&'));
  if (!locs.length) throw new Error('Sitemap contained no URLs');
  return locs;
}

async function send(payload) {
  const response = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'content-type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(25000),
  });
  const message = (await response.text()).slice(0, 500);
  if (![200, 202].includes(response.status)) {
    throw new Error(`IndexNow rejected submission: HTTP ${response.status}${message ? ` — ${message}` : ''}`);
  }
  console.log(`ACCEPTED: HTTP ${response.status} — ${payload.urlList.length} URLs notified. This is not a guarantee of indexing.`);
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const key = await readKey();
  const keyLocation = `${BASE}/${key}.txt`;
  const sources = opts.sitemap ? await sitemapURLs() : opts.urls.length ? opts.urls : QA_PATHS;
  const urlList = [...new Set(sources.map(cleanURL))];
  if (!urlList.length) throw new Error('No URLs to submit');
  const payload = { host: HOST, key, keyLocation, urlList };
  console.log(`UTTAR IndexNow: ${urlList.length} URL(s).`);
  if (opts.verify || opts.submit) await checkLiveKey(key, keyLocation);
  if (!opts.submit) {
    if (opts.verify) return;
    console.log('PREVIEW ONLY. No URLs submitted.');
    console.log(JSON.stringify(payload, null, 2));
    return;
  }
  for (let i = 0; i < urlList.length; i += 10000) {
    await send({ ...payload, urlList: urlList.slice(i, i + 10000) });
  }
}

main().catch(err => { console.error(`ERROR: ${err.message}`); process.exitCode = 1; });
