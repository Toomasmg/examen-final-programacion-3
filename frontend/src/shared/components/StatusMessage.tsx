interface StatusMessageProps {
  variant: 'loading' | 'error' | 'success' | 'empty';
  children: React.ReactNode;
}

/** Mensaje de estado accesible: los lectores de pantalla lo anuncian al aparecer. */
export function StatusMessage({ variant, children }: StatusMessageProps) {
  const role = variant === 'error' ? 'alert' : 'status';

  return (
    <p className={`status status--${variant}`} role={role}>
      {variant === 'loading' && <span className="spinner" aria-hidden="true" />}
      {children}
    </p>
  );
}
