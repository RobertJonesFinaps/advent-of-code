import { waypointDistance } from './waypoint-distance';

describe('waypointDistance', () => {
  it.each<{ input: string; expected: number }>([
    { input: 'ob', expected: 1 + 3 },
    { input: 'vb', expected: 5 + 5 },
    { input: 'vr', expected: 5 + 1 },
    { input: 'vrvrrv', expected: 5 + 1 + 5 + 1 + 6 + 5},
    { input: 'obbvb', expected: 16 },
    { input: 'roygbv', expected: 11 },
    { input: 'vbgyor', expected: 30 },
    { input: 'vvvvvv', expected: 35 },
    { input: 'vvvvvvr', expected: 36 },
    { input: 'bobbvy', expected: 4 + 3 + 3 + 6 + 1 + 3 },
    { input: 'bobbvyororry', expected: 4 + 3 + 3 + 6 + 1 + 3 + 5 + 5 + 1 + 5 + 6 + 2 },
  ])('an instruction of $input results in a movement of $expected', ({ input, expected }) => {
    expect(waypointDistance(input)).toEqual(expected);
  });
});
