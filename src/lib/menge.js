// Mengen umrechnen und lesbar formatieren. Wird beim Bauen und im Browser genutzt.

const BRUCH = { 0.25: '¼', 0.5: '½', 0.75: '¾' };

export function runde(v, einheit) {
  if (einheit === 'g' || einheit === 'ml') {
    if (v < 10) return Math.max(1, Math.round(v));
    if (v < 100) return Math.round(v / 5) * 5;
    if (v < 500) return Math.round(v / 10) * 10;
    return Math.round(v / 25) * 25;
  }
  // Salz, Pfeffer & Co. nicht linear hochrechnen, sondern grob runden
  if (einheit === 'Prise') return Math.max(1, Math.round(Math.sqrt(v) * 1.2 - 0.2));
  const q = v < 2 ? Math.round(v * 4) / 4 : Math.round(v * 2) / 2;
  return Math.max(0.25, q);
}

export function zahl(v) {
  const ganz = Math.floor(v + 1e-9);
  const rest = Math.round((v - ganz) * 100) / 100;
  if (rest === 0) return String(ganz);
  if (BRUCH[rest]) return (ganz || '') + BRUCH[rest];
  return String(v).replace('.', ',');
}

/** Liefert { menge, einheit, name } für eine Zutat bei gegebenem Faktor (1 = Rezeptbasis). */
export function teile(z, faktor) {
  const v = runde(z.menge * faktor, z.einheit);
  const mehrzahl = v > 1 && z.anzeige_plural;
  const name = mehrzahl ? z.anzeige_plural : z.anzeige;
  const einheit = z.einheit === 'Stück' ? '' : z.einheit === 'Prise' && v > 1 ? 'Prisen' : z.einheit;
  return { menge: zahl(v), einheit, name };
}

export function text(z, faktor) {
  const t = teile(z, faktor);
  return [t.menge, t.einheit, t.name].filter(Boolean).join(' ');
}

/** Faktor gegenüber der Rezeptbasis (Mengen gelten für 2 Erwachsene). */
export function faktor(erwachsene, kinder, anteilKind, basis = 2) {
  return (erwachsene + kinder * anteilKind) / basis;
}

/** HTML für Mengen im Fließtext: Zahl in Mono, Name normal. */
export function html(z, faktor) {
  const t = teile(z, faktor);
  const esc = (x) => x.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  return `<span class="mz">${esc([t.menge, t.einheit].filter(Boolean).join(' '))}</span> ${esc(t.name)}`;
}

export const kg = (v) => (Math.round(v * 10) / 10).toFixed(1).replace('.', ',');
