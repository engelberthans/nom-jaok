# nom.jaok.eu – Leckermäulchen Institut

Unser vegetarischer Essensplan als Webseite: 14 Gerichte im Zwei-Wochen-Rhythmus plus Alternativen.
Gebaut mit [Astro](https://astro.build), veröffentlicht über GitHub Pages.

## Wo was liegt

| Was | Wo |
|---|---|
| Rezepte (einzige Quelle) | `src/content/rezepte/<ID>_<slug>.md` |
| CO₂e- und Materialfaktoren je Zutat | `src/data/faktoren.json` |
| Quellen | `src/data/quellen.json` |
| Kinderstufen und Portionsanteile | `src/data/kinder.js` |
| Logo (mit beweglicher Zunge) | `src/assets/logo.svg` |
| Poster | `public/poster/<slug>.svg`, im Rezept `poster_datei: <slug>.svg` eintragen |

## Rezept ändern

Jede Rezeptdatei hat oben einen Datenblock (YAML) und darunter den Text.

- **Mengen** stehen unter `zutaten` und gelten für **2 Erwachsene**. Die Seite rechnet für die eingestellten Erwachsenen und Kinder um.
- Wenn du eine Menge änderst, auch `gewicht_g` anpassen (wird für Kalorien, CO₂e und Material genutzt).
- `gruppe: einkaufen` landet in der kopierbaren Einkaufsliste, `gruppe: grundzutat` nicht.
- Im Text steht `{{name}}` für eine Zutat; die Seite setzt dort Menge und Namen ein.
- `[q12]` verweist auf Quelle 12.
- Abschnitte im Text: `## Zubereitung kurz`, `## Zubereitung ausführlich`, optional `## Tipp`, `## Nährstoffe`, `## Entscheidungen` und `## Brokkoli-Alternative (…)` (erscheint Dezember bis April).

## Regeln der Seite

- Startseite öffnet das heutige Gericht: ungerade Kalenderwoche = Woche A, gerade = Woche B, Wechsel um Mitternacht deutscher Zeit.
- Saisonvorschlag in Zwei-Monats-Blöcken, angezeigt wird nur der aktuelle.
- Eine Erwachsenenportion ist auf 650–800 kcal ausgelegt (Stand: Richtwerte, noch nicht einzeln gegen den BLS geprüft).

## Lokal ansehen

```sh
npm install
npm run dev
```

## Veröffentlichen

Jeder Push auf `main` baut die Seite und veröffentlicht sie (`.github/workflows/deploy.yml`).
Einmalig nötig: im Repo unter *Settings → Pages → Source* „GitHub Actions“ wählen und beim Domain-Anbieter für `nom.jaok.eu` einen CNAME-Eintrag auf `engelberthans.github.io` setzen.
