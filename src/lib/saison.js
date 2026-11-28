export const SAISON = { 'jan-feb': 'Januar und Februar', 'mar-apr': 'März und April', 'mai-jun': 'Mai und Juni', 'jul-aug': 'Juli und August', 'sep-okt': 'September und Oktober', 'nov-dez': 'November und Dezember' };
export const saisonFuer = (monat /* 1–12 */) => Object.keys(SAISON)[Math.floor((monat - 1) / 2)];
