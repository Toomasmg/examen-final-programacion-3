interface ProductSearchProps {
  value: string;
  onChange: (value: string) => void;
}

export function ProductSearch({ value, onChange }: ProductSearchProps) {
  return (
    <search className="product-search">
      <label htmlFor="product-search">Buscar por nombre</label>
      <input
        id="product-search"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Ej.: yerba"
        autoComplete="off"
        spellCheck={false}
      />
    </search>
  );
}
