import { TreeLocations } from './models';
import { treeLocator } from './tree-locator';

describe('treeLocator', () => {
  it.each<{ case: Number; map: string[]; expected: TreeLocations[] }>([
    {
      case: 0,
      map: [],
      expected: [],
    },
    {
      case: 1,
      map: ['##', '##'],
      expected: [
        { x: 0, y: 0 },
        { x: 1, y: 0 },
        { x: 0, y: 1 },
        { x: 1, y: 1 },
      ],
    },
    {
      case: 2,
      map: ['#...#', '.....', '.....', '.....', '#...#'],
      expected: [
        { x: 0, y: 0 },
        { x: 4, y: 0 },
        { x: 0, y: 4 },
        { x: 4, y: 4 },
      ],
    },
    {
      case: 3,
      map: ['.....', '.....', '.##..', '.##..', '.....'],
      expected: [
        { x: 1, y: 2 },
        { x: 2, y: 2 },
        { x: 1, y: 3 },
        { x: 2, y: 3 },
      ],
    },
    {
      case: 4,
      map: ['#.#.#', '.....', '#.#.#', '.....', '#.#.#'],
      expected: [
        { x: 0, y: 0 },
        { x: 2, y: 0 },
        { x: 4, y: 0 },
        { x: 0, y: 2 },
        { x: 2, y: 2 },
        { x: 4, y: 2 },
        { x: 0, y: 4 },
        { x: 2, y: 4 },
        { x: 4, y: 4 },
      ],
    },
    {
      case: 5,
      map: ['#####', '#####', '#####', '#####', '#####'],
      expected: [
        { x: 0, y: 0 },
        { x: 1, y: 0 },
        { x: 2, y: 0 },
        { x: 3, y: 0 },
        { x: 4, y: 0 },
        { x: 0, y: 1 },
        { x: 1, y: 1 },
        { x: 2, y: 1 },
        { x: 3, y: 1 },
        { x: 4, y: 1 },
        { x: 0, y: 2 },
        { x: 1, y: 2 },
        { x: 2, y: 2 },
        { x: 3, y: 2 },
        { x: 4, y: 2 },
        { x: 0, y: 3 },
        { x: 1, y: 3 },
        { x: 2, y: 3 },
        { x: 3, y: 3 },
        { x: 4, y: 3 },
        { x: 0, y: 4 },
        { x: 1, y: 4 },
        { x: 2, y: 4 },
        { x: 3, y: 4 },
        { x: 4, y: 4 },
      ],
    },
  ])('Case $case finds the $expected.length trees', ({ map, expected }) => {
    expect(treeLocator(map)).toEqual(expected);
  });
});
