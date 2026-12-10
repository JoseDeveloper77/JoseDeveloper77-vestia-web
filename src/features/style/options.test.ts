import { describe, expect, it } from 'vitest';
import { EMPTY_ANSWERS, summarize, toggle } from './options';

describe('ficha de estilo', () => {
  it('toggle añade, quita y respeta el máximo', () => {
    expect(toggle(['a'], 'b')).toEqual(['a', 'b']);
    expect(toggle(['a', 'b'], 'a')).toEqual(['b']);
    expect(toggle(['a', 'b', 'c'], 'd', 3)).toEqual(['a', 'b', 'c']);
  });
  it('resume la ficha en frases que la persona puede revisar', () => {
    const lines = summarize({ ...EMPTY_ANSWERS, words: ['clásico'], avoid: ['cintura'] });
    expect(lines).toContain('Te describes como clásico.');
    expect(lines).toContain('Prefieres no marcar: cintura.');
    expect(lines.at(-1)).toBe('Talla M arriba y M abajo, hasta 80 € por prenda.');
  });
  it('muestra las inspiraciones en el resumen', () => {
    const lines = summarize({ ...EMPTY_ANSWERS, inspirations: [{ kind: 'musica', name: 'Rock de los 90' }, { kind: 'deportista', name: 'Serena Williams' }] });
    expect(lines).toContain('Te inspiran: Rock de los 90 (música), Serena Williams (deportista).');
  });
});
