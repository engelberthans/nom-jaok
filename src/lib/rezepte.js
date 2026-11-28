import { load as yamlLoad } from 'js-yaml';
import { marked } from 'marked';
import { html } from './menge.js';
import { STUFEN, stufeFuer } from '../data/kinder.js';
import FAKTOREN from '../data/faktoren.json';
import QUELLEN from '../data/quellen.json';

const dateien = import.meta.glob('../content/rezepte/*.md', { query: '?raw', import: 'default', eager: true });

// Akzentfarben aus dem Poster-Konzept; für Gerichte ohne Poster passend ergänzt.
const kurzname = (n) => n.replace(/\s*\(.*?\)/g, '');

const AKZENT = {
  A1: '#24603A', A2: '#C63D2B', A3: '#4E8A3A', A4: '#B5452B', A5: '#8C1C46', A6: '#8A5A2E', A7: '#E3A21A',
  B1: '#5C6B3A', B2: '#C9962B', B3: '#D9641E', B4: '#C8371F', B5: '#6E8B3D', B6: '#B8742A', B7: '#D9A21B',
  X1: '#BF3A21', X2: '#D9641E', X3: '#4E7A3A', X4: '#D06A2A', X5: '#B5452B', X6: '#4E8A3A',
};

export const TAGE = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'];
import { SAISON, saisonFuer } from './saison.js';
export { SAISON, saisonFuer };

function heuteBerlin() {
  const s = new Date().toLocaleDateString('en-CA', { timeZone: 'Europe/Berlin' });
  const [y, m, d] = s.split('-').map(Number);
  return { monat: m, tag: Math.floor(Date.UTC(y, m - 1, d) / 864e5) };
}

function abschnitte(body) {
  const teile = body.split(/^## (.+)$/m);
  const out = {};
  for (let i = 1; i < teile.length; i += 2) out[teile[i].trim()] = teile[i + 1].trim();
  return out;
}

function lade(pfad, raw) {
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  const fm = yamlLoad(m[1]);
  const datei = pfad.split('/').pop().replace(/\.md$/, '');
  const slug = datei.replace(/^[ABX]\d+_/, '');
  return { ...fm, slug, datei, akzent: AKZENT[fm.id] || '#6B5A50', teile: abschnitte(m[2]) };
}

export const REZEPTE = Object.entries(dateien)
  .map(([p, raw]) => lade(p, raw))
  .sort((a, b) => a.id.localeCompare(b.id));

export const rotation = (woche) => REZEPTE.filter((r) => r.woche === woche)
  .sort((a, b) => TAGE.indexOf(a.wochentag) - TAGE.indexOf(b.wochentag));
export const alternativen = () => REZEPTE.filter((r) => r.woche === 'X');

/** Plan für das Skript der Startseite: [woche][wochentag 0=Mo] -> slug */
export const plan = () => ({ A: rotation('A').map((r) => r.slug), B: rotation('B').map((r) => r.slug) });

// ---------- Rendering ----------

export function standard() {
  const h = heuteBerlin();
  const st = stufeFuer(h.tag);
  return { erwachsene: 2, kinder: 1, stufe: st, saison: saisonFuer(h.monat), monat: h.monat };
}

function alleZutaten(r) {
  const map = new Map(r.zutaten.map((z) => [z.name, z]));
  for (const b of Object.values(r.saison || {})) for (const z of b.zutaten || []) if (!map.has(z.name)) map.set(z.name, z);
  return map;
}

export function md(r, quelltext, f) {
  if (!quelltext) return '';
  const map = alleZutaten(r);
  let s = quelltext.replace(/\{\{(\w+)\}\}/g, (_, k) => {
    const z = map.get(k);
    return z ? `<span class="m" data-z="${k}">${html(z, f)}</span>` : k;
  });
  s = s.replace(/\[(q\d+)\]/g, (_, q) => `<a class="ref" href="#${q}" aria-label="Quelle ${q.slice(1)}">${q.slice(1)}</a>`);
  s = s.replace(/\*\*([^*]*Baby[^*]*)\*\*/g, '<strong class="kind-hinweis">$1</strong>');
  s = s.replace(/Baby-Portion(en)?/g, (w) => `<span class="kind-wort" data-n="${w.endsWith('en') ? 'p' : 's'}">${w}</span>`);
  return marked.parse(s);
}

/** kcal je Erwachsenenportion, Beiträge absteigend */
export function kalorien(r) {
  const liste = r.zutaten.filter((z) => !z.optional && z.kcal_pro_100g > 0)
    .map((z) => ({ name: kurzname(z.anzeige), kcal: (z.kcal_pro_100g * z.gewicht_g) / 100 / r.portionen_basis }))
    .sort((a, b) => b.kcal - a.kcal);
  return { summe: liste.reduce((s, x) => s + x.kcal, 0), liste: liste.filter((x) => x.kcal >= 1) };
}

/** CO2e (kg) und Materialinput (kg) je Erwachsenenportion */
export function nachhaltigkeit(r) {
  let co2 = 0, mi = 0, gesamt = 0, erfasst = 0;
  const beitrag = [];
  for (const z of r.zutaten) {
    if (z.optional) continue;
    const kgMenge = z.gewicht_g / 1000 / r.portionen_basis;
    gesamt += kgMenge;
    const f = FAKTOREN[z.name];
    if (!f) continue;
    erfasst += kgMenge;
    co2 += kgMenge * f.co2; mi += kgMenge * f.mi;
    beitrag.push({ name: kurzname(z.anzeige), co2: kgMenge * f.co2, mi: kgMenge * f.mi, co2_basis: f.co2_basis, mi_basis: f.mi_basis });
  }
  return {
    co2, mi, abdeckung: gesamt ? erfasst / gesamt : 0,
    top: [...beitrag].sort((a, b) => b.co2 - a.co2).slice(0, 3),
    topMi: [...beitrag].sort((a, b) => b.mi - a.mi).slice(0, 3),
    naeherungen: beitrag.filter((b) => b.co2_basis.startsWith('~') || b.mi_basis.startsWith('~')).length,
  };
}

export function quellen(r) {
  const ids = new Set((r.quellen || []).map((q) => q.id));
  ['q6', 'q10', 'q17', 'q18', 'q19', 'q20'].forEach((q) => ids.add(q));
  for (const t of Object.values(r.teile)) for (const m of t.matchAll(/\[(q\d+)\]/g)) ids.add(m[1]);
  const eigene = Object.fromEntries((r.quellen || []).map((q) => [q.id, q]));
  return [...ids].sort((a, b) => +a.slice(1) - +b.slice(1)).map((id) => ({
    id,
    titel: QUELLEN[id]?.titel || eigene[id]?.titel || id,
    herkunft: QUELLEN[id]?.herkunft || eigene[id]?.url_oder_herkunft || '',
    wofuer: eigene[id]?.wofuer || QUELLEN[id]?.wofuer || '',
  }));
}

export { STUFEN };
