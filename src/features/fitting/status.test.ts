import { describe, expect, it } from 'vitest';
import { filledSteps, isFinal } from './status';

describe('status', () => {
  it('detecta estados finales', () => {
    expect(isFinal('COMPLETED')).toBe(true);
    expect(isFinal('SUBMISSION_UNKNOWN')).toBe(true);
    expect(isFinal('PROCESSING')).toBe(false);
  });
  it('rellena los tramos según el estado', () => {
    expect(filledSteps('PENDING')).toBe(1);
    expect(filledSteps('SUBMITTING')).toBe(2);
    expect(filledSteps('PROCESSING')).toBe(3);
  });
});
