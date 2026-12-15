import { calculateKeyPresses, minimumPushesWithRemap } from './keypad';

const word = process.argv[2] ?? 'PERRO';

try {
  const result = calculateKeyPresses(word);

  console.log(`Palabra: ${word.toUpperCase()}\n`);
  for (const step of result.steps) {
    console.log(`  ${step.letter.toUpperCase()} = ${step.keys}`);
  }
  console.log(`\nSecuencia: ${result.sequence}`);
  console.log(`Total de pulsaciones: ${result.totalPresses}`);
  console.log(`Mínimo reasignando teclas (variante LeetCode): ${minimumPushesWithRemap(word)}`);
} catch (error) {
  console.error((error as Error).message);
  process.exitCode = 1;
}
