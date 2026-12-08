import type { FittingStatus } from './types';

export const FINAL_STATUSES: FittingStatus[] = ['COMPLETED', 'FAILED', 'SUBMISSION_UNKNOWN'];

export const isFinal = (s: FittingStatus): boolean => FINAL_STATUSES.includes(s);

/** Texto del paso actual (UX/UI base: En cola, Enviando, Vistiéndote). */
export const STATUS_LABEL: Record<FittingStatus, string> = {
  PENDING: 'En cola…',
  SUBMITTING: 'Enviando al probador…',
  PROCESSING: 'Vistiéndote…',
  COMPLETED: '¡Listo!',
  FAILED: 'No se pudo completar',
  SUBMISSION_UNKNOWN: 'Envío sin confirmar',
};

/** Tramos de la barra de pasos que se rellenan (1..3). */
export function filledSteps(s: FittingStatus): number {
  if (s === 'PENDING') return 1;
  if (s === 'SUBMITTING') return 2;
  return 3;
}
