// Welches Gericht ist heute dran? Ungerade Kalenderwoche = Woche A, gerade = Woche B.
// Gerechnet wird mit deutscher Zeit, gewechselt wird um Mitternacht.

export function berlinHeute(jetzt = new Date()) {
  const s = jetzt.toLocaleDateString('en-CA', { timeZone: 'Europe/Berlin' });
  const [y, m, d] = s.split('-').map(Number);
  return { y, m, d, tag: Math.floor(Date.UTC(y, m - 1, d) / 864e5) };
}

export function isoWoche(y, m, d) {
  const t = new Date(Date.UTC(y, m - 1, d));
  const wt = (t.getUTCDay() + 6) % 7; // 0 = Montag
  t.setUTCDate(t.getUTCDate() - wt + 3); // Donnerstag dieser Woche
  const jahr = t.getUTCFullYear();
  const erster = new Date(Date.UTC(jahr, 0, 4));
  const kw = 1 + Math.round(((t - erster) / 864e5 - 3 + ((erster.getUTCDay() + 6) % 7)) / 7);
  return { kw, wochentag: wt };
}

export function heutigesGericht(plan, jetzt) {
  const h = berlinHeute(jetzt);
  const { kw, wochentag } = isoWoche(h.y, h.m, h.d);
  const woche = kw % 2 === 1 ? 'A' : 'B';
  return { woche, kw, wochentag, slug: plan[woche][wochentag], monat: h.m, tag: h.tag };
}
