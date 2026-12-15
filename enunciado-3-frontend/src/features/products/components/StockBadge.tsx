interface StockBadgeProps {
  inStock: boolean;
}

/** Estado del stock con ícono y texto, no solo color, para que se entienda siempre. */
export function StockBadge({ inStock }: StockBadgeProps) {
  return (
    <span className={`badge ${inStock ? 'badge--available' : 'badge--sold-out'}`}>
      <span aria-hidden="true">{inStock ? '●' : '✕'}</span>
      {inStock ? 'Disponible' : 'Agotado'}
    </span>
  );
}
