import { AVAILABLE_KEYS, LETTER_POSITIONS } from './keypad-layout';

export class InvalidCharacterError extends Error {
  readonly character: string;

  constructor(character: string) {
    super(`El carácter "${character}" no existe en el teclado (solo letras a-z).`);
    this.name = 'InvalidCharacterError';
    this.character = character;
  }
}

export interface KeyStep {
  letter: string;
  key: string;
  presses: number;
  /** Lo que se teclea para esa letra, por ejemplo "777" para la R. */
  keys: string;
}

export interface KeypadResult {
  word: string;
  steps: KeyStep[];
  /** Secuencia lista para mostrar: "7 - 33 - 777 - 777 - 666". */
  sequence: string;
  totalPresses: number;
}

const normalize = (word: string): string => word.trim().toLowerCase();

/**
 * Regla del examen: cada letra queda en su tecla fija y se pulsa tantas veces
 * como su posición dentro del grupo. Las letras repetidas se procesan una por una.
 */
export function calculateKeyPresses(word: string): KeypadResult {
  const normalized = normalize(word);

  const steps = [...normalized].map((letter): KeyStep => {
    const position = LETTER_POSITIONS.get(letter);
    if (!position) throw new InvalidCharacterError(letter);

    return { letter, ...position, keys: position.key.repeat(position.presses) };
  });

  return {
    word: normalized,
    steps,
    sequence: steps.map((step) => step.keys).join(' - '),
    totalPresses: steps.reduce((total, step) => total + step.presses, 0),
  };
}

/**
 * Variante clásica (LeetCode 3014/3016): las letras pueden reasignarse a las
 * teclas libremente. Greedy: las letras más frecuentes ocupan la primera
 * posición de cada una de las 8 teclas, las siguientes 8 la segunda, etc.
 */
export function minimumPushesWithRemap(word: string): number {
  const normalized = normalize(word);
  const frequencies = new Map<string, number>();

  for (const letter of normalized) {
    if (!LETTER_POSITIONS.has(letter)) throw new InvalidCharacterError(letter);
    frequencies.set(letter, (frequencies.get(letter) ?? 0) + 1);
  }

  return [...frequencies.values()]
    .sort((a, b) => b - a)
    .reduce((total, count, index) => total + count * (Math.floor(index / AVAILABLE_KEYS) + 1), 0);
}
