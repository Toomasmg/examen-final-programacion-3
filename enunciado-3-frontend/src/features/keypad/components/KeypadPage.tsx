import { calculateKeyPresses, KEYPAD_LAYOUT, minimumPushesWithRemap } from '@examen/keypad';
import { useState } from 'react';
import { StatusMessage } from '../../../shared/components/StatusMessage';

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'];

/** Enunciado 1 en la interfaz: reutiliza la misma función pura del paquete `logic`. */
export function KeypadPage() {
  const [word, setWord] = useState('PERRO');

  let result: ReturnType<typeof calculateKeyPresses> | null = null;
  let errorMessage: string | null = null;
  try {
    result = calculateKeyPresses(word);
  } catch (error) {
    errorMessage = (error as Error).message;
  }

  const usedKeys = new Set(result?.steps.map((step) => step.key));

  return (
    <div className="keypad-layout">
      <section className="panel" aria-labelledby="keypad-title">
        <h2 id="keypad-title">Pulsaciones en el teclado telefónico</h2>

        <div className="field">
          <label htmlFor="keypad-word">Palabra</label>
          <input
            id="keypad-word"
            value={word}
            onChange={(event) => setWord(event.target.value)}
            autoComplete="off"
            spellCheck={false}
            aria-describedby="keypad-hint"
            aria-invalid={Boolean(errorMessage)}
          />
          <span id="keypad-hint" className="hint">
            Solo letras de la a a la z
          </span>
        </div>

        {errorMessage && <StatusMessage variant="error">{errorMessage}</StatusMessage>}

        {result && result.steps.length > 0 && (
          <>
            <ol className="steps">
              {result.steps.map((step, index) => (
                <li key={index}>
                  <strong>{step.letter.toUpperCase()}</strong> = {step.keys}
                </li>
              ))}
            </ol>
            <dl className="keypad-summary">
              <div>
                <dt>Secuencia</dt>
                <dd className="mono">{result.sequence}</dd>
              </div>
              <div>
                <dt>Total de pulsaciones</dt>
                <dd>{result.totalPresses}</dd>
              </div>
              <div>
                <dt>Mínimo reasignando teclas (variante LeetCode)</dt>
                <dd>{minimumPushesWithRemap(word)}</dd>
              </div>
            </dl>
          </>
        )}
      </section>

      <aside className="panel" aria-label="Teclado de referencia">
        <div className="keypad">
          {KEYS.map((key) => (
            <div key={key} className={`key ${usedKeys.has(key) ? 'key--used' : ''}`}>
              <span className="key__number">{key}</span>
              <span className="key__letters">{KEYPAD_LAYOUT[key] ?? ''}</span>
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
}
