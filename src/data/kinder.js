// Kinderstufen. Anteil = Portion des Kindes im Verhältnis zu einer Erwachsenenportion.
// Ab 1 Jahr: DGE-Richtwerte Energie (PAL 1,4) Kind / Mittel Erwachsene (2 150 kcal) [q19];
// im 1. Lebensjahr eigene Schätzung, da Milch Hauptnahrung bleibt [q20].
// `rezept` verweist auf die Stufe in den Rezeptdateien (baby[].alter_monate).
export const STUFEN = [
  { id: 's1', label: '6–8 Monate', anteil: 0.1, rezept: '6–8', salz: 'ohne Salz, Brühe und Schärfe' },
  { id: 's2', label: '9–12 Monate', anteil: 0.2, rezept: '9–12', salz: 'ohne Salz, Brühe und Schärfe' },
  { id: 's3', label: '1–3 Jahre', anteil: 0.55, rezept: '12+', salz: 'sehr wenig Salz, mild' },
  { id: 's4', label: '4–6 Jahre', anteil: 0.65, rezept: null, salz: 'wenig Salz, mild gewürzt' },
  { id: 's5', label: '7–9 Jahre', anteil: 0.8, rezept: null, salz: 'wie die Familie, Schärfe nach Geschmack' },
  { id: 's6', label: 'ab 10 Jahre', anteil: 0.9, rezept: null, salz: 'wie die Familie' },
];
// Wechseltermine als Tageszahl (Tage seit 1.1.1970), damit kein Datum lesbar im Code steht.
// Index i = Beginn von STUFEN[i].
export const WECHSEL = [20772, 20864, 20953, 22049, 23145, 24241];

export function stufeFuer(tag) {
  let i = 0;
  for (let k = 0; k < WECHSEL.length; k++) if (tag >= WECHSEL[k]) i = k;
  return STUFEN[i];
}
