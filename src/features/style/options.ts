/** Opciones de la ficha de estilo. Deben coincidir con el backend (style-profile.ts). */
export const SIZES = ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL', '4XL'] as const;
export const STYLE_WORDS = [
  'tranquilo', 'atrevido', 'clásico', 'creativo', 'práctico',
  'elegante', 'deportivo', 'romántico', 'minimalista', 'urbano',
] as const;
export const BODY_AREAS = ['hombros', 'brazos', 'cintura', 'caderas', 'piernas', 'espalda', 'escote', 'abdomen'] as const;

export const SECTION_LABEL = { mujer: 'Mujer', hombre: 'Hombre', todo: 'Sin preferencia' } as const;
export const OCCASION_LABEL = {
  trabajo: 'Trabajo', casual: 'Día a día', fiesta: 'Fiestas', boda: 'Bodas y eventos',
  cita: 'Citas', noche: 'Noche', verano: 'Verano', invierno: 'Frío', deporte: 'Deporte',
} as const;
export const FIT_LABEL = { holgado: 'Holgado', ajustado: 'Ajustado', indiferente: 'Me da igual' } as const;
export const COLORS_LABEL = { neutros: 'Neutros', vivos: 'Vivos', ambos: 'Ambos' } as const;
export const PRINTS_LABEL = { si: 'Sí', no: 'No', a_veces: 'A veces' } as const;
export const HEELS_LABEL = { si: 'Sí', no: 'No', indiferente: 'Me da igual' } as const;

export const INSPIRATION_LABEL = {
  musica: 'Música',
  artista: 'Artista',
  deportista: 'Deportista',
  personaje: 'Personaje',
} as const;
export const MAX_INSPIRATIONS = 8;

export const REASON_LABEL = {
  no_es_mi_estilo: 'No es mi estilo',
  muy_caro: 'Muy caro',
  no_me_veo_comodo: 'No me veo cómodo',
  ya_tengo_algo_asi: 'Ya tengo algo así',
} as const;

export type Size = (typeof SIZES)[number];
export type StyleWord = (typeof STYLE_WORDS)[number];
export type BodyArea = (typeof BODY_AREAS)[number];
export type FeedbackReason = keyof typeof REASON_LABEL;

export interface StyleAnswers {
  forWhom: 'yo' | 'menor';
  sections: (keyof typeof SECTION_LABEL)[];
  words: StyleWord[];
  comfort: {
    fit: keyof typeof FIT_LABEL;
    colors: keyof typeof COLORS_LABEL;
    prints: keyof typeof PRINTS_LABEL;
    heels: keyof typeof HEELS_LABEL;
  };
  occasions: (keyof typeof OCCASION_LABEL)[];
  highlight: BodyArea[];
  avoid: BodyArea[];
  topSize: Size;
  bottomSize: Size;
  budgetMaxEur: number;
  note: string;
  /** Qué o quién inspira su estética: inspiración de estilo, no un dato sobre la persona. */
  inspirations: { kind: keyof typeof INSPIRATION_LABEL; name: string }[];
}

export const EMPTY_ANSWERS: StyleAnswers = {
  forWhom: 'yo',
  sections: ['todo'],
  words: [],
  comfort: { fit: 'indiferente', colors: 'ambos', prints: 'a_veces', heels: 'indiferente' },
  occasions: [],
  highlight: [],
  avoid: [],
  topSize: 'M',
  bottomSize: 'M',
  budgetMaxEur: 80,
  note: '',
  inspirations: [],
};

/** Añade o quita un valor de una lista, con un máximo opcional. */
export function toggle<T>(list: T[], value: T, max = Infinity): T[] {
  if (list.includes(value)) return list.filter((v) => v !== value);
  return list.length >= max ? list : [...list, value];
}

/** Resumen legible de la ficha: «lo que la IA cree de ti», para que la persona lo revise. */
export function summarize(a: StyleAnswers): string[] {
  const lines: string[] = [];
  if (a.forWhom === 'menor') lines.push('Es para un menor a tu cargo.');
  if (a.words.length) lines.push(`Te describes como ${a.words.join(', ')}.`);
  lines.push(
    `Comodidad: ${FIT_LABEL[a.comfort.fit].toLowerCase()}, colores ${COLORS_LABEL[a.comfort.colors].toLowerCase()}, ` +
      `estampados ${PRINTS_LABEL[a.comfort.prints].toLowerCase()}, tacones ${HEELS_LABEL[a.comfort.heels].toLowerCase()}.`,
  );
  if (a.occasions.length) lines.push(`Te vistes sobre todo para: ${a.occasions.map((o) => OCCASION_LABEL[o].toLowerCase()).join(', ')}.`);
  if (a.highlight.length) lines.push(`Te gusta destacar: ${a.highlight.join(', ')}.`);
  if (a.avoid.length) lines.push(`Prefieres no marcar: ${a.avoid.join(', ')}.`);
  lines.push(`Talla ${a.topSize} arriba y ${a.bottomSize} abajo, hasta ${a.budgetMaxEur} € por prenda.`);
  if (a.inspirations.length) {
    lines.push(`Te inspiran: ${a.inspirations.map((i) => `${i.name} (${INSPIRATION_LABEL[i.kind].toLowerCase()})`).join(', ')}.`);
  }
  if (a.note) lines.push(`Nota: «${a.note}»`);
  return lines;
}
