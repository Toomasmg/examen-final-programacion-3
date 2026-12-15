import { useEffect, useRef, useState, type SubmitEvent } from 'react';
import { StatusMessage } from '../../../shared/components/StatusMessage';
import { useCreateProduct } from '../hooks/useCreateProduct';

const EMPTY_FORM = { name: '', price: '', stock: '' };
const SUCCESS_MESSAGE_MS = 4000;

/**
 * Formulario de alta. La validación nativa del navegador (required, min, step)
 * bloquea el envío y enfoca el primer campo inválido; el backend vuelve a
 * validar y sus errores se muestran debajo.
 */
export function ProductForm() {
  const [fields, setFields] = useState(EMPTY_FORM);
  const [createdName, setCreatedName] = useState<string | null>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const { createProduct, isSaving, error, clearError } = useCreateProduct();

  useEffect(() => {
    if (!createdName) return;
    const timer = setTimeout(() => setCreatedName(null), SUCCESS_MESSAGE_MS);
    return () => clearTimeout(timer);
  }, [createdName]);

  const updateField = (field: keyof typeof EMPTY_FORM, value: string) => {
    setFields((current) => ({ ...current, [field]: value }));
    if (error) clearError();
  };

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    const product = await createProduct({
      name: fields.name.trim(),
      price: Number(fields.price),
      stock: Number(fields.stock),
    });

    if (product) {
      setCreatedName(product.name);
      setFields(EMPTY_FORM);
      nameInputRef.current?.focus();
    }
  };

  return (
    <form className="product-form" onSubmit={handleSubmit} aria-labelledby="product-form-title">
      <h2 id="product-form-title">Registrar producto</h2>

      <div className="field">
        <label htmlFor="product-name">
          Nombre <span aria-hidden="true">*</span>
        </label>
        <input
          ref={nameInputRef}
          id="product-name"
          name="name"
          value={fields.name}
          onChange={(event) => updateField('name', event.target.value)}
          required
          maxLength={100}
          autoComplete="off"
        />
      </div>

      <div className="field-row">
        <div className="field">
          <label htmlFor="product-price">
            Precio <span aria-hidden="true">*</span>
          </label>
          <input
            id="product-price"
            name="price"
            type="number"
            inputMode="decimal"
            min={0}
            step={0.01}
            value={fields.price}
            onChange={(event) => updateField('price', event.target.value)}
            required
            aria-describedby="product-price-hint"
          />
          <span id="product-price-hint" className="hint">
            0 o más, hasta 2 decimales
          </span>
        </div>

        <div className="field">
          <label htmlFor="product-stock">
            Stock <span aria-hidden="true">*</span>
          </label>
          <input
            id="product-stock"
            name="stock"
            type="number"
            inputMode="numeric"
            min={0}
            step={1}
            value={fields.stock}
            onChange={(event) => updateField('stock', event.target.value)}
            required
            aria-describedby="product-stock-hint"
          />
          <span id="product-stock-hint" className="hint">
            Unidades enteras, 0 o más
          </span>
        </div>
      </div>

      <button type="submit" className="button" disabled={isSaving}>
        {isSaving ? 'Guardando…' : 'Registrar producto'}
      </button>

      {error && <StatusMessage variant="error">{error}</StatusMessage>}
      {createdName && <StatusMessage variant="success">Se registró «{createdName}».</StatusMessage>}
    </form>
  );
}
