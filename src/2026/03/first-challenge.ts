import { TreeLocations } from './models';
import { squareCounter } from './square-counter';
import { treeLocator } from './tree-locator';

export function firstChallenge(map: string): number {
  const trees: TreeLocations[] = treeLocator(map);

  return squareCounter(trees);
}
