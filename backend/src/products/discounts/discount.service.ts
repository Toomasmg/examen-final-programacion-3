import { Inject, Injectable } from '@nestjs/common';
import { DiscountPolicy } from './discount-policy.enum.js';
import { DISCOUNT_STRATEGIES, type DiscountStrategy } from './discount.strategy.js';

/**
 * Contexto del patrón Strategy: elige la estrategia según la política pedida.
 * Agregar una política nueva es registrar otra estrategia en el módulo;
 * este código no cambia (no hay if/switch por cada descuento).
 */
@Injectable()
export class DiscountService {
  private readonly strategies: ReadonlyMap<DiscountPolicy, DiscountStrategy>;

  constructor(@Inject(DISCOUNT_STRATEGIES) strategies: DiscountStrategy[]) {
    this.strategies = new Map(strategies.map((strategy) => [strategy.policy, strategy]));
  }

  apply(price: number, policy: DiscountPolicy): number {
    const strategy = this.strategies.get(policy);
    if (!strategy) throw new Error(`No hay estrategia registrada para ${policy}`);

    return Math.round(strategy.apply(price) * 100) / 100;
  }
}
