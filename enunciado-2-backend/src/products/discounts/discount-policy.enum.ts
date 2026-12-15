import { registerEnumType } from '@nestjs/graphql';

export enum DiscountPolicy {
  NONE = 'NONE',
  TEN_PERCENT = 'TEN_PERCENT',
  TWENTY_PERCENT = 'TWENTY_PERCENT',
}

registerEnumType(DiscountPolicy, {
  name: 'DiscountPolicy',
  description: 'Políticas de descuento disponibles (patrón Strategy)',
});
