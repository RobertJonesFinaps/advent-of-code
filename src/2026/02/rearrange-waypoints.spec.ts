import { countCharacters, rearrangeWaypoints } from './rearrange-waypoints';

describe('rearrangeWaypoints', () => {
  it.each<{ input: string; output: string }>([
    { input: 'rybryb', output: 'rrbbyy' },
    { input: 'vrvbvg', output: 'rvvvbg' },
    { input: 'groovyyoyo', output: 'rvgyyyoooo' },
  ])('it turns $input into $output', ({ input, output }) => {
    expect(rearrangeWaypoints(input)).toEqual(output);
  });
});

describe('countCharacters', () => {
  it.each<{ input: string[]; output: Record<string, number> }>([
    { input: 'rybryb'.split(''), output: { r: 2, y: 2, b: 2 } },
    { input: 'vrvbvg'.split(''), output: { r: 1, v: 3, b: 1, g: 1 } },
    { input: 'groovyyoyo'.split(''), output: { r: 1, v: 1, g: 1, y: 3, o: 4 } },
  ])('it turns $input into $output', ({ input, output }) => {
    expect(countCharacters(input)).toEqual(output);
  });
});
