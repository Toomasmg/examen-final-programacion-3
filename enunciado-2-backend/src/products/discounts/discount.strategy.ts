import { DiscountPolicy } from './discount-policy.enum.js';

/** Patrón Strategy: cada política de descuento es una estrategia intercambiable. */
export interface DiscountStrategy {
  readonly policy: DiscountPolicy;
  apply(price: number): number;
}

export const DISCOUNT_STRATEGIES = Symbol('DISCOUNT_STRATEGIES');

export class NoDiscountStrategy implements DiscountStrategy {
  readonly policy = DiscountPolicy.NONE;

  apply(price: number): number {
    return price;
  }
}

export class PercentageDiscountStrategy implements DiscountStrategy {
  constructor(
    readonly policy: DiscountPolicy,
    private readonly percentage: number,
  ) {}

  apply(price: number): number {
    return price * (1 - this.percentage / 100);
  }
}
