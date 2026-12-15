const currency = new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS' });

export const formatPrice = (price: number): string => currency.format(price);
