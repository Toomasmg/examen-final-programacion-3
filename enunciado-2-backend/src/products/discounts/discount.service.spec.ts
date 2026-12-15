import { DiscountPolicy } from './discount-policy.enum.js';
import { DiscountService } from './discount.service.js';
import { NoDiscountStrategy, PercentageDiscountStrategy } from './discount.strategy.js';

describe('DiscountService (patrón Strategy)', () => {
  const service = new DiscountService([
    new NoDiscountStrategy(),
    new PercentageDiscountStrategy(DiscountPolicy.TEN_PERCENT, 10),
    new PercentageDiscountStrategy(DiscountPolicy.TWENTY_PERCENT, 20),
  ]);

  it.each([
    [DiscountPolicy.NONE, 1000],
    [DiscountPolicy.TEN_PERCENT, 900],
    [DiscountPolicy.TWENTY_PERCENT, 800],
  ])('con %s un precio de 1000 queda en %d', (policy, expected) => {
    expect(service.apply(1000, policy)).toBe(expected);
  });

  it('redondea a 2 decimales', () => {
    expect(service.apply(99.99, DiscountPolicy.TEN_PERCENT)).toBe(89.99);
  });

  it('falla si la política no tiene estrategia registrada', () => {
    const empty = new DiscountService([]);
    expect(() => empty.apply(100, DiscountPolicy.NONE)).toThrow();
  });
});
