import { TreeLocations } from './models';
import { findNextIndex, squareCounter } from './square-counter';

describe('squareCounter', () => {
  it.each<{ case: number; treeLocations: TreeLocations[]; expected: number }>([
    { case: 0, treeLocations: [], expected: 0 },
    {
      case: 1,
      treeLocations: [
        { x: 0, y: 0 },
        { x: 1, y: 0 },
        { x: 0, y: 1 },
        { x: 1, y: 1 },
      ],
      expected: 1,
    },
    {
      case: 2,
      treeLocations: [
        { x: 0, y: 0 },
        { x: 4, y: 0 },
        { x: 0, y: 4 },
        { x: 4, y: 4 },
      ],
      expected: 1,
    },
    {
      case: 3,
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
      expected: 5,
    },
    {
      case: 4,
      treeLocations: [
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
      expected: 30,
    },
  ])('Case $case finds $expected squares', ({ treeLocations, expected }) => {
    expect(squareCounter(treeLocations)).toEqual(expected);
  });
});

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
