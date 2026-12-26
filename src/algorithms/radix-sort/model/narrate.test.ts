import { describe, expect, it } from 'vitest';
import { enabledLocales } from '@/config/locales';
import { radixMessages } from '../text';
import { narrate } from './narrate';
import { traceBuckets } from './trace-buckets';
import { traceCounting } from './trace-counting';

describe('narrate', () => {
  const values = [170, 45, 2];
  const { steps, passes } = traceBuckets(values);
  const say = (kind: string, pass: number, hot?: number) =>
    narrate(
      radixMessages('pt-br'),
      steps.find(
        (step) => step.kind === kind && step.pass === pass && step.hot === hot,
      ) as (typeof steps)[number],
      values,
      passes,
    );

  it('names the number, the place and the bucket', () => {
    expect(say('push', 0, 1)).toBe('45: o dígito das unidades é 5, então vai para o balde 5.');
    expect(say('pass', 1)).toBe('Passada 2: olhar só a casa das dezenas.');
    expect(say('collect', 0, 0)).toBe('Recolher do balde 0: 170 volta para a posição 0.');
  });

  it('says why a short number goes to bucket zero', () => {
    expect(say('push', 2, 2)).toBe('2 não chega às centenas, então conta como 0 e vai para o balde 0.');
  });

  it.each(enabledLocales)('has a sentence for every counting step in %s', (locale) => {
    for (const step of traceCounting(values).steps)
      expect(narrate(radixMessages(locale), step, values, passes)).not.toContain('undefined');
  });

  it.each(enabledLocales)('has a sentence for every step in %s', (locale) => {
    for (const step of steps)
      expect(narrate(radixMessages(locale), step, values, passes)).not.toContain('undefined');
    expect(narrate(radixMessages(locale), steps.at(-1) as (typeof steps)[number], values, passes)).toContain(
      '2, 45, 170',
    );
    expect(narrate(radixMessages(locale), steps.at(-1) as (typeof steps)[number], [0, 0], 0)).toContain(
      '0, 0',
    );
  });
});
