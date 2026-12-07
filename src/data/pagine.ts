// Menu e collegamenti tra pagine. href null = pagina non ancora pubblicata (si mostra solo il testo).
export type Voce = { testo: string; href: string | null };
export type Lingua = 'it' | 'en';

export const menu: Record<Lingua, Voce[]> = {
  it: [
    { testo: 'Famiglie', href: '/famiglie/' },
    { testo: 'Seconde case', href: '/seconde-case/' },
    { testo: 'Condomini', href: '/condomini/' },
    { testo: 'Imprese', href: '/imprese/' },
    { testo: 'Guide', href: '/guide/' },
    { testo: 'Chi siamo', href: '/chi-siamo/' },
  ],
  en: [
    { testo: 'How it works', href: '/en/#how' },
    { testo: 'Second homes', href: '/en/second-homes/' },
    { testo: 'Moving to Italy', href: '/en/guides/setting-up-utilities-when-moving-to-italy/' },
    { testo: 'About us', href: '/en/about/' },
    { testo: 'Send your bill', href: '/en/send-your-bill/' },
  ],
};

export const piede: Record<Lingua, { perChi: Voce[]; utili: Voce[] }> = {
  it: {
    perChi: [
      { testo: 'Famiglie', href: '/famiglie/' },
      { testo: 'Seconde case', href: '/seconde-case/' },
      { testo: 'Condomini', href: '/condomini/' },
      { testo: 'Imprese', href: '/imprese/' },
    ],
    utili: [
      { testo: 'Guide', href: '/guide/' },
      { testo: 'Manda la bolletta', href: '/manda-la-bolletta/' },
      { testo: 'Chi siamo', href: '/chi-siamo/' },
      { testo: 'Privacy', href: '/privacy/' },
      { testo: 'Cookie', href: '/cookie/' },
    ],
  },
  en: {
    perChi: [
      { testo: 'Second homes', href: '/en/second-homes/' },
      { testo: 'Moving to Italy', href: '/en/guides/setting-up-utilities-when-moving-to-italy/' },
      { testo: 'Send your bill', href: '/en/send-your-bill/' },
      { testo: 'About us', href: '/en/about/' },
    ],
    utili: [
      { testo: 'Italian website', href: '/' },
      { testo: 'Privacy', href: '/en/privacy/' },
      { testo: 'Cookies', href: '/en/cookies/' },
    ],
  },
};

// Coppie di pagine gemelle italiano -> inglese (selettore lingua e hreflang).
// Solo queste pagine hanno hreflang. Le pagine senza gemella portano alla home dell'altra lingua.
const coppie: [string, string][] = [
  ['/', '/en/'],
  ['/seconde-case/', '/en/second-homes/'],
  ['/chi-siamo/', '/en/about/'],
  ['/manda-la-bolletta/', '/en/send-your-bill/'],
  ['/privacy/', '/en/privacy/'],
  ['/cookie/', '/en/cookies/'],
];

export const gemelle: Record<string, string> = Object.fromEntries([
  ...coppie,
  ...coppie.map(([it, en]) => [en, it] as [string, string]),
]);

// Restituisce { it, en } se la pagina ha una gemella, altrimenti null.
export function coppiaDi(percorso: string): { it: string; en: string } | null {
  const altra = gemelle[percorso];
  if (!altra) return null;
  return percorso.startsWith('/en/') ? { it: altra, en: percorso } : { it: percorso, en: altra };
}
