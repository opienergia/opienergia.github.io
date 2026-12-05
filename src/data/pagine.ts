// Menu e collegamenti tra pagine. href null = pagina non ancora pubblicata (si mostra solo il testo).
export type Voce = { testo: string; href: string | null };

export const menu: Record<'it' | 'en', Voce[]> = {
  it: [
    { testo: 'Come funziona', href: '/#come' },
    { testo: 'Famiglie', href: '/#per-chi' },
    { testo: 'Imprese', href: '/#per-chi' },
    { testo: 'Condomini', href: '/#per-chi' },
    { testo: 'Guide', href: null },
    { testo: 'Chi siamo', href: '/#chi-risponde' },
  ],
  en: [],
};

export const piede = {
  it: {
    perChi: [
      { testo: 'Famiglie', href: '/#per-chi' },
      { testo: 'Seconde case', href: '/#per-chi' },
      { testo: 'Condomini', href: '/#per-chi' },
      { testo: 'Imprese', href: '/#per-chi' },
    ] as Voce[],
    utili: [
      { testo: 'Guide', href: null },
      { testo: 'Privacy', href: null },
      { testo: 'Cookie', href: null },
    ] as Voce[],
  },
};

// Pagina gemella nell'altra lingua (per il selettore lingua e hreflang). Si completa nelle fasi 3 e 6.
export const gemelle: Record<string, string> = {};
