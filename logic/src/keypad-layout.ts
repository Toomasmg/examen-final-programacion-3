/** Distribución de letras del teclado de referencia del examen (teclas 2 a 9). */
export const KEYPAD_LAYOUT: Readonly<Record<string, string>> = {
  '2': 'abc',
  '3': 'def',
  '4': 'ghi',
  '5': 'jkl',
  '6': 'mno',
  '7': 'pqrs',
  '8': 'tuv',
  '9': 'wxyz',
};

/** Cantidad de teclas disponibles para letras (2 a 9). */
export const AVAILABLE_KEYS = Object.keys(KEYPAD_LAYOUT).length;

export interface KeyPosition {
  key: string;
  presses: number;
}

/**
 * Índice letra -> tecla y cantidad de pulsaciones.
 * Se arma una sola vez para que cada búsqueda sea O(1).
 */
export const LETTER_POSITIONS: ReadonlyMap<string, KeyPosition> = new Map(
  Object.entries(KEYPAD_LAYOUT).flatMap(([key, letters]) =>
    [...letters].map((letter, index) => [letter, { key, presses: index + 1 }] as const),
  ),
);
