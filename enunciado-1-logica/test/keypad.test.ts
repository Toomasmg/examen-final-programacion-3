import { describe, expect, it } from 'vitest';
import { calculateKeyPresses, InvalidCharacterError, minimumPushesWithRemap } from '../src';

describe('calculateKeyPresses (regla del examen)', () => {
  it('resuelve el ejemplo PERRO del enunciado', () => {
    const result = calculateKeyPresses('PERRO');

    expect(result.steps.map((s) => `${s.letter.toUpperCase()} = ${s.keys}`)).toEqual([
      'P = 7',
      'E = 33',
      'R = 777',
      'R = 777',
      'O = 666',
    ]);
    expect(result.sequence).toBe('7 - 33 - 777 - 777 - 666');
    expect(result.totalPresses).toBe(12);
  });

  it('respeta los ejemplos A = 2, B = 22, C = 222', () => {
    expect(calculateKeyPresses('abc').sequence).toBe('2 - 22 - 222');
  });

  it('maneja las teclas de 4 letras (7 y 9)', () => {
    expect(calculateKeyPresses('sz').sequence).toBe('7777 - 9999');
  });

  it('cuenta cada letra repetida', () => {
    expect(calculateKeyPresses('aaa').totalPresses).toBe(3);
  });

  it('devuelve cero pulsaciones para una palabra vacía', () => {
    expect(calculateKeyPresses('').totalPresses).toBe(0);
  });

  it('rechaza caracteres que no están en el teclado', () => {
    expect(() => calculateKeyPresses('año')).toThrow(InvalidCharacterError);
    expect(() => calculateKeyPresses('a1')).toThrow(InvalidCharacterError);
  });
});

describe('minimumPushesWithRemap (variante LeetCode)', () => {
  it('cuesta 1 pulsación por letra con hasta 8 letras distintas', () => {
    expect(minimumPushesWithRemap('abcde')).toBe(5);
  });

  it('a partir de la letra 9 cuesta 2 pulsaciones', () => {
    expect(minimumPushesWithRemap('xycdefghij')).toBe(12);
  });

  it('prioriza las letras más frecuentes', () => {
    expect(minimumPushesWithRemap('aabbccddeeffgghhiiiiii')).toBe(24);
  });
});
