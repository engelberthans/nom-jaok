// Supermarkt-Reihenfolge für die Einkaufsliste. Die Kategorien werden nicht angezeigt, nur zum Sortieren genutzt.
// Zuordnung über den Zutat-Schlüssel (`name` im Rezept). Nicht gelistete Zutaten kommen ans Ende.
export const REIHENFOLGE = ['obst', 'gemuese', 'konserven', 'oel', 'nudeln', 'reis', 'getreide', 'mehl', 'kaese', 'tofu', 'milch', 'butter'];

const K = {
  obst: 'apfel zitrone limette avocado',
  gemuese: 'kartoffeln_festkochend kartoffeln_mehlig suesskartoffel paprika_rot paprika salatgurke fruehlingszwiebel rote_bete_gegart rote_bete moehren kresse baerlauch schnittlauch radieschen kohlrabi tomaten cherrytomaten dill petersilie feldsalat aubergine zwiebel rote_zwiebel knoblauch lauch babyspinat zucchini hokkaido champignons kraeuterseitlinge knollensellerie staudensellerie brokkoli blumenkohl gruenkohl erbsen spargel_gruen basilikum rosenkohl pastinake gruener_salat chicoree kopfsalat endivie ingwer wirsing koriandergruen kraeuter_frisch pak_choi edamame sojasprossen chinakohl spitzkohl zuckerschoten',
  // Konserven & Gläser
  konserven: 'essiggurken tomatenmark tomaten_stueckig tomaten_gehackt tomaten_passiert weisse_bohnen kichererbsen schwarze_bohnen mais sauerkraut kokosmilch',
  // Öl-, Essig- und Gewürzregal
  oel: 'leinoel olivenoel rapsoel balsamico reisessig salz pfeffer sojasosse paprikapulver oregano thymian kreuzkuemmel muskatbluete muskat koriander_gemahlen currypulver kurkuma chiliflocken garam_masala gemuesebruehpulver gemuesebruehe senf doubanjiang miso_hell chili_crisp',
  nudeln: 'vollkornnudeln ramen_nudeln lasagneplatten',
  reis: 'basmatireis',
  getreide: 'hirse bulgur buchweizen haferflocken rote_linsen',
  // Backregal: Nüsse, Saaten, Muse
  mehl: 'kuerbiskerne walnuesse sonnenblumenkerne erdnuesse erdnussmus tahini',
  kaese: 'hartkaese_veg kaese_gerieben feta ricotta frischkaese',
  tofu: 'raeuchertofu',
  milch: 'milch sojamilch speisequark speisequark_20 joghurt sahne eier',
  butter: 'butter',
};

export const KATEGORIE = Object.fromEntries(Object.entries(K).flatMap(([k, s]) => s.split(/\s+/).map((n) => [n, k])));
export const rang = (name) => { const i = REIHENFOLGE.indexOf(KATEGORIE[name]); return i < 0 ? REIHENFOLGE.length : i; };
