// Menu e collegamenti tra pagine. href null = pagina non ancora pubblicata (si mostra solo il testo).
export type Voce = { testo: string; href: string | null };

export const menu: Record<'it' | 'en', Voce[]> = {
  it: [
    { testo: 'Famiglie', href: '/famiglie/' },
    { testo: 'Seconde case', href: '/seconde-case/' },
    { testo: 'Condomini', href: '/condomini/' },
    { testo: 'Imprese', href: '/imprese/' },
    { testo: 'Guide', href: '/guide/' },
    { testo: 'Chi siamo', href: '/chi-siamo/' },
  ],
  en: [],
};

export const piede = {
  it: {
    perChi: [
      { testo: 'Famiglie', href: '/famiglie/' },
      { testo: 'Seconde case', href: '/seconde-case/' },
      { testo: 'Condomini', href: '/condomini/' },
      { testo: 'Imprese', href: '/imprese/' },
    ] as Voce[],
    utili: [
      { testo: 'Guide', href: '/guide/' },
      { testo: 'Manda la bolletta', href: '/manda-la-bolletta/' },
      { testo: 'Chi siamo', href: '/chi-siamo/' },
      { testo: 'Privacy', href: null },
      { testo: 'Cookie', href: null },
    ] as Voce[],
  },
};

// Pagina gemella nell'altra lingua (per il selettore lingua e hreflang). Si completa nella fase 6.
export const gemelle: Record<string, string> = {};
