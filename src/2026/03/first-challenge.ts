import { TreeLocations } from './models';
import { squareCounter } from './square-counter';
import { treeLocator } from './tree-locator';

export function firstChallenge(map: string): number {
  const rows = map.split('\n');

  const trees: TreeLocations[] = treeLocator(rows);

  return squareCounter(trees);
}
