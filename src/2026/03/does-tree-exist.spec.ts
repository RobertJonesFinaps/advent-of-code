import { doesTreeExist } from './does-tree-exist';

describe('doesTreeExist', () => {
  it.each([
    {
      treeLocations: [
        { x: 0, y: 0 },
        { x: 1, y: 0 },
        { x: 0, y: 1 },
        { x: 1, y: 1 },
      ],
      currentIndex: 0,
      target: { x: 1, y: 0 },
      expected: true,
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
      target: { x: 0, y: 4 },
      expected: true,
    },
  ])('finds next index', ({ treeLocations, currentIndex, target, expected }) => {
    expect(doesTreeExist(treeLocations, currentIndex, target)).toEqual(expected);
  });
});
