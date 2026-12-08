import { describe, expect, it } from 'vitest';
import { choiceKey, flowReducer, initialFlowState, MAX_GARMENTS, validateImageFile, type GarmentChoice } from './flow';

const choice = (id: string, source: 'product' | 'own' = 'product'): GarmentChoice => ({
  key: choiceKey(source, id),
  source,
  id,
  name: id,
  imageUrl: `/x/${id}`,
});

describe('flowReducer', () => {
  it('marca y desmarca prendas', () => {
    let s = flowReducer(initialFlowState, { type: 'garment/toggled', choice: choice('a') });
    expect(s.garments).toHaveLength(1);
    s = flowReducer(s, { type: 'garment/toggled', choice: choice('a') });
    expect(s.garments).toHaveLength(0);
  });

  it('no admite más de 3 prendas', () => {
    let s = initialFlowState;
    for (const id of ['a', 'b', 'c', 'd']) s = flowReducer(s, { type: 'garment/toggled', choice: choice(id) });
    expect(s.garments).toHaveLength(MAX_GARMENTS);
  });

  it('distingue una prenda de la tienda de una propia con el mismo id', () => {
    let s = flowReducer(initialFlowState, { type: 'garment/toggled', choice: choice('x', 'product') });
    s = flowReducer(s, { type: 'garment/toggled', choice: choice('x', 'own') });
    expect(s.garments).toHaveLength(2);
  });

  it('un look sugerido rellena las prendas y la ocasión', () => {
    const s = flowReducer(initialFlowState, { type: 'garments/preset', choices: [choice('a'), choice('b')], occasion: 'boda' });
    expect(s.garments).toHaveLength(2);
    expect(s.occasion).toBe('boda');
  });

  it('reiniciar conserva la foto y vacía las prendas', () => {
    let s = flowReducer(initialFlowState, { type: 'photo/selected', id: 'p', url: '/p' });
    s = flowReducer(s, { type: 'garment/toggled', choice: choice('a') });
    s = flowReducer(s, { type: 'fitting/started', id: 'f1' });
    expect(s.screen).toBe('generating');
    s = flowReducer(s, { type: 'flow/restarted' });
    expect(s.screen).toBe('gallery');
    expect(s.photoId).toBe('p');
    expect(s.garments).toHaveLength(0);
  });
});

describe('validateImageFile', () => {
  it('acepta JPG, PNG y WebP', () => {
    expect(validateImageFile({ type: 'image/webp', size: 1000 })).toBeNull();
  });
  it('rechaza otros tipos y archivos grandes', () => {
    expect(validateImageFile({ type: 'application/pdf', size: 10 })).not.toBeNull();
    expect(validateImageFile({ type: 'image/png', size: 11 * 1024 * 1024 })).not.toBeNull();
  });
});
