/**
 * Mathematical defintion of modulo
 * @param n number
 * @param m modulus
 * @returns positive remainder
 */
export function mod(n: number, m: number): number {
  return ((n % m) + m) % m;
}
