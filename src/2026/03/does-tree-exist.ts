import { TreeLocations } from './models';

export function doesTreeExist(
  treeLocations: TreeLocations[],
  currentIndex: number, // don't look before this
  target: TreeLocations,
): boolean {
  for (let i = currentIndex; i < treeLocations.length; i++) {
    const currentTree = treeLocations[i];
    if (currentTree.y > target.y) break;

    if (currentTree.x === target.x && currentTree.y === target.y) {
      return true;
    }
  }
  return false;
}
