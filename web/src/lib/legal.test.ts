import { describe, expect, it } from 'vitest';
import { en } from '../legal/en.tsx';
import { he } from '../legal/he.tsx';
import { LEGAL_IDS, OPERATOR } from './legal.ts';

describe('legal pages', () => {
  it('name a real person and address to contact (fill them in at web/src/lib/legal.ts)', () => {
    expect(OPERATOR.name.trim()).not.toBe('');
    expect(OPERATOR.email).toMatch(/^[^@\s]+@[^@\s]+\.[^@\s]+$/);
  });

  it('say the same things in both languages', () => {
    for (const id of LEGAL_IDS) {
      expect(he[id].sections.length, id).toBe(en[id].sections.length);
    }
  });
});
