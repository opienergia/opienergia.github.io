// Unica fonte dei dati ufficiali di Opi Energia.
// Se cambia un dato (telefono, orari, sede, REA) si cambia solo qui.

export const site = {
  // false = anteprima: noindex su ogni pagina e robots.txt chiuso.
  // Diventa true solo al lancio (fase 9), quando il REA e nel fondo pagina.
  lancio: false,

  nome: 'Opi Energia',
  url: 'https://opienergia.it',

  telefono: '351 647 1394',
  telefonoLink: 'tel:+393516471394',
  whatsapp: '393516471394',
  email: 'info@opienergia.it',

  sede: { via: 'Via Vieusseux 18/1', cap: '18100', citta: 'Imperia' },
  orari: {
    it: ['Lunedì e venerdì 8:30-18:30', 'Da martedì a giovedì 8:30-12:30 e 15:00-18:30'],
    en: ['Monday and Friday 8:30am-6:30pm', 'Tuesday to Thursday 8:30am-12:30pm and 3pm-6:30pm'],
  },

  legale: {
    ragioneSociale: 'Punto Noleggio S.N.C. di Fabio Operti e Claudio Sparago',
    sedeLegale: 'Viale Giacomo Matteotti 25, 18100 Imperia',
    piva: '01670770088',
    rea: 'IM-209138', // dalla visura del 26/08/2025
    pec: 'puntonoleggio@arubapec.it',
  },

  // URL della web app Apps Script del modulo bolletta (fase 4). Vuoto = modulo non attivo.
  moduloUrl: 'https://script.google.com/macros/s/AKfycbzGBLbidAuEXtCoGIfhdHsUuVn2wuwCmZE0IQ9gYYOTXr84sBCymxV8mUVtBRyqyCdj/exec',

  portaleArera: 'https://www.ilportaleofferte.it/',
} as const;

export function rigaLegale(lang: 'it' | 'en' = 'it'): string {
  const l = site.legale;
  const rea = l.rea ? ` · REA ${l.rea}` : '';
  if (lang === 'en') {
    return `Opi Energia is a brand of ${l.ragioneSociale} · Registered office ${l.sedeLegale}, Italy · VAT and tax code ${l.piva}${rea}`;
  }
  return `Opi Energia è un marchio di ${l.ragioneSociale} · Sede legale ${l.sedeLegale} · P.IVA e C.F. ${l.piva}${rea}`;
}

export function linkWhatsApp(testo: string): string {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(testo)}`;
}

export const testiWhatsApp = {
  it: 'Ciao Lorenzo, ti mando la mia bolletta',
  en: "Hi Lorenzo, I'd like you to check my bill",
};
