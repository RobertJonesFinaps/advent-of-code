import { findNextIndex } from './find-next-index';

describe('findNextIndex', () => {
  it.each([
    {
      treeLocations: [
        { x: 0, y: 0 },
        { x: 1, y: 0 },
        { x: 0, y: 1 },
        { x: 1, y: 1 },
      ],
      currentIndex: 0,
      y: 0,
      expected: 2,
    },
    {
      treeLocations: [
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
      currentIndex: 3,
      y: 2,
      expected: 6,
    },
  ])('finds next index', ({ treeLocations, currentIndex, y, expected }) => {
    expect(findNextIndex(treeLocations, currentIndex, y)).toEqual(expected);
  });
});
