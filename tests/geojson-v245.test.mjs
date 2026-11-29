// URME 2.4.5 — export GeoJSON (puncte marcate + traseu înregistrat). Rulare: PW_ROOT=... CHROMIUM_PATH=... node tests/geojson-v245.test.mjs
import {createRequire} from 'module'; import path from 'node:path'; import fs from 'node:fs'; import {fileURLToPath} from 'node:url';
const require = createRequire(process.env.PW_ROOT || import.meta.url); const {chromium} = require('playwright');
const FILE = 'file://' + path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html');
let ok = 0, bad = 0; const t = (n, c, x) => { if (c) { ok++; console.log('  ok  ', n); } else { bad++; console.log('  FAIL', n, x ?? ''); } };
const b = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--no-sandbox']});
const STOPS = [{tg: 'padurea', lb: 'A', la: 45.380123456, lo: 26.400987654, ac: 8, r: 50, v: 0}, {tg: 'fosile', lb: 'Fără poziție', la: null, lo: null, ac: null, r: 100, v: 0}];
async function open(stops, locale) {
  const ctx = await b.newContext({viewport: {width: 390, height: 900}, locale, acceptDownloads: true});
  await ctx.route(/^https?:/, r => r.abort());
  if (stops) await ctx.addInitScript((s) => { try { if (!localStorage.getItem('urme.guide')) localStorage.setItem('urme.guide', JSON.stringify({v: 1, stops: s})); } catch (e) {} }, stops);
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(FILE); await p.waitForTimeout(700); return {ctx, p, errs};
}
{
  const {ctx, p, errs} = await open(STOPS, 'ro-RO');
  const [d] = await Promise.all([p.waitForEvent('download'), p.click('#gdGeo')]);
  t('nume urme_puncte_AAAALLZZ.geojson', /^urme_puncte_\d{8}\.geojson$/.test(d.suggestedFilename()), d.suggestedFilename());
  const j = JSON.parse(fs.readFileSync(await d.path(), 'utf8'));
  t('FeatureCollection cu 1 punct (cel fără poziție omis)', j.type === 'FeatureCollection' && j.features.length === 1, j.features.length);
  t('coordonate [lon, lat]', j.features[0].geometry.coordinates[0] === 26.400987654 && j.features[0].geometry.coordinates[1] === 45.380123456);
  t('fără erori', errs.length === 0, errs); await ctx.close();
}
{
  const {ctx, p} = await open(null, 'en-US'); t('en: buton tradus', /Export GeoJSON/.test(await p.textContent('#gdGeo'))); await ctx.close();
}
await b.close(); console.log(`\nURME geojson: ${ok} ok, ${bad} eșuate`); process.exit(bad ? 1 : 0);
