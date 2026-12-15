import { useState, type KeyboardEvent } from 'react';
import { KeypadPage } from './features/keypad/components/KeypadPage';
import { ProductsPage } from './features/products/components/ProductsPage';

const TABS = [
  { id: 'products', label: 'Productos', Page: ProductsPage },
  { id: 'keypad', label: 'Teclado (Enunciado 1)', Page: KeypadPage },
] as const;

type TabId = (typeof TABS)[number]['id'];

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('products');

  // Patrón de pestañas accesible: las flechas izquierda/derecha cambian de pestaña.
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    const index = TABS.findIndex((tab) => tab.id === activeTab);
    const offset = event.key === 'ArrowRight' ? 1 : -1;
    const next = TABS[(index + offset + TABS.length) % TABS.length];
    setActiveTab(next.id);
    document.getElementById(`tab-${next.id}`)?.focus();
  };

  return (
    <>
      <header className="app-header">
        <div className="app-header__inner">
          <h1>Tienda · Gestión de productos</h1>
          <div className="tabs" role="tablist" aria-label="Secciones" onKeyDown={handleKeyDown}>
            {TABS.map((tab) => (
              <button
                key={tab.id}
                id={`tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                aria-controls={`panel-${tab.id}`}
                tabIndex={activeTab === tab.id ? 0 : -1}
                className="tab"
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="app-main">
        {TABS.map(({ id, Page }) => (
          <div
            key={id}
            id={`panel-${id}`}
            role="tabpanel"
            aria-labelledby={`tab-${id}`}
            hidden={activeTab !== id}
          >
            {activeTab === id && <Page />}
          </div>
        ))}
      </main>
    </>
  );
}
