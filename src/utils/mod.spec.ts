import { mod } from './mod';

describe('mod', () => {
  it.each<{ n: number; m: number; r: number }>([
    { n: 2, m: 2, r: 0 },
    { n: 2, m: 1, r: 0 },
    { n: 0, m: 6, r: 0 },
    { n: 10, m: 3, r: 1 },
    { n: -2, m: 5, r: 3 },
  ])('n = $n; m = $m; r = $r', ({ n, m, r }) => {
    expect(mod(n, m)).toEqual(r);
  });
});
