import { TreeLocations } from './models';
import { rotatedSquareCounter } from './rotated-square-counter';
import { squareCounter } from './square-counter';
import { treeLocator } from './tree-locator';

export function secondChallenge(map: string): number {
  const rows = map.split('\n');

  const dimensions = {
    height: rows.length,
    width: rows[0].length,
  };

  const trees: TreeLocations[] = treeLocator(rows);

  return rotatedSquareCounter(trees, dimensions);
}
